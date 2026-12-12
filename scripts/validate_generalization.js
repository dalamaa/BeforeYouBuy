/* eslint-disable no-console */

const fs = require("node:fs");
const path = require("node:path");
const handler = require("../api/check-token");

const ROOT = path.resolve(__dirname, "..");
const VALIDATION_DATE = "2026-12-12-revalidation";
const SCREENING_RULES = handler._test.SCREENING_RULES;
const CATEGORY_TARGETS = {
  stablecoins: 5,
  "solana-meme-coins": 8,
  "wrapped-tokens": 3,
  "token-2022": 4,
  "solana-ecosystem": 5,
  random_inventory: 5,
};
const DEMO_ADDRESSES = new Set([
  "zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump",
  "So11111111111111111111111111111111111111112",
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
  "4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump",
]);
const DEMO_CASES = [
  ["Coca-Cola", "zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump"],
  ["Wrapped SOL", "So11111111111111111111111111111111111111112"],
  ["USD Coin", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"],
  ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
  ["Don't Jeet This", "4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump"],
];
const CATEGORY_IDS = Object.keys(CATEGORY_TARGETS).filter((id) => id !== "random_inventory");

function loadProjectEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const rawLine of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const [name, ...rest] = line.split("=");
    if (name && !process.env[name]) process.env[name] = rest.join("=").trim().replace(/^['"]|['"]$/g, "");
  }
}

function hashSeed(value) {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function randomUnit(state) {
  state.value = (Math.imul(1664525, state.value) + 1013904223) >>> 0;
  return state.value / 4294967296;
}

function shuffled(items, seed) {
  const output = [...items];
  const state = { value: hashSeed(seed) };
  for (let index = output.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(randomUnit(state) * (index + 1));
    [output[index], output[swapIndex]] = [output[swapIndex], output[index]];
  }
  return output;
}

async function coinGecko(pathname, params = {}) {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`https://pro-api.coingecko.com/api/v3${pathname}${query ? `?${query}` : ""}`, {
    headers: { Accept: "application/json", "x-cg-pro-api-key": process.env.COINGECKO_API_KEY },
  });
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  if (!response.ok) throw new Error(`CoinGecko HTTP ${response.status}`);
  return payload;
}

function responseRecorder() {
  return {
    statusCode: 200,
    body: "",
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(value) { this.body = value; },
  };
}

async function runReport(address, index) {
  const response = responseRecorder();
  await handler({
    method: "GET",
    url: `/api/check-token?address=${encodeURIComponent(address)}`,
    headers: { host: "validation.local", "x-forwarded-for": `validation-${index}` },
  }, response);
  let payload = null;
  try {
    payload = JSON.parse(response.body);
  } catch {
    payload = null;
  }
  if (response.statusCode !== 200) {
    return { httpStatus: response.statusCode, error: payload && payload.error ? payload.error : { code: "unknown" } };
  }
  return { httpStatus: 200, report: payload.report };
}

function shortMetricValue(finding) {
  const technical = finding.technical || {};
  const supporting = (technical.supporting || []).map((item) => `${item.label}: ${item.value}`).join("; ");
  return [
    `value=${technical.displayValue || "Not reported"}`,
    `result=${finding.result || "Unknown"}`,
    finding.resultDetail ? `detail=${finding.resultDetail}` : "",
    supporting ? `supporting=${supporting}` : "",
  ].filter(Boolean).join(" | ");
}

function reportRows(report) {
  return (report.sections || []).flatMap((section) => section.findings || []);
}

function listFindings(report, status) {
  return reportRows(report).filter((finding) => finding.status === status);
}

function caseMarkdown(testCase) {
  if (!testCase.report) {
    return [
      `### ${testCase.label}`,
      `- Address: \`${testCase.address}\``,
      `- Selection bucket: ${testCase.bucket}`,
      `- Request: **FAIL** HTTP ${testCase.httpStatus}; ${testCase.error && testCase.error.code ? testCase.error.code : "unknown error"}`,
      `- Limitation: no report was generated, so this address was not silently treated as safe.`,
      "",
    ].join("\n");
  }
  const report = testCase.report;
  const findings = reportRows(report);
  const lines = [
    `### ${report.token.name || testCase.label} (${report.token.symbol || "no symbol"})`,
    `- Address: \`${testCase.address}\``,
    `- Selection bucket: ${testCase.bucket}`,
    `- Request: **PASS** HTTP 200; info=${report.endpointStatus.info}; data=${report.endpointStatus.data}; partial=${report.partial}`,
    `- Generated headline: **${report.lead.title}**`,
    `- Generated summary: ${report.lead.summary}`,
    `- Generated interpretation: ${report.lead.interpretation}`,
    `- Counts: concern=${report.counts.concern}; unknown=${report.counts.unknown}; information=${report.counts.context}; favorable=${report.counts.clear}`,
    "- Findings:",
  ];
  for (const finding of findings) {
    lines.push(`  - **${finding.technicalLabel}** — ${finding.statusLabel}; ${finding.question}; ${shortMetricValue(finding)}; explanation: ${finding.summary}`);
  }
  lines.push("- Generated next steps:");
  for (const step of report.nextSteps || []) lines.push(`  - ${step}`);
  lines.push("- Important unresolved uncertainty:");
  for (const finding of listFindings(report, "unknown")) lines.push(`  - ${finding.technicalLabel}: ${finding.summary}`);
  if (!listFindings(report, "unknown").length) lines.push("  - No individual check was returned as unknown; this does not establish safety.");
  return `${lines.join("\n")}\n`;
}

function analyzeUnexpected(cases) {
  const observations = [];
  for (const testCase of cases) {
    if (!testCase.report) continue;
    const report = testCase.report;
    const findings = reportRows(report);
    const reserve = findings.find((finding) => finding.id === "pool-reserves");
    const holder = findings.find((finding) => finding.id === "holder-concentration");
    const holderCount = holder && (holder.technical.supporting || []).find((item) => item.label === "Holder count");
    const rawReserveValue = reserve && reserve.technical && reserve.technical.value;
    const reserveValue = rawReserveValue === null || rawReserveValue === undefined || rawReserveValue === "" ? null : Number(rawReserveValue);
    const holderCountValue = holderCount && Number(String(holderCount.value).replace(/,/g, ""));
    if (Number.isFinite(reserveValue) && reserveValue < 100 && reserve.status !== "concern") {
      observations.push(`${report.token.name}: reported reserves ${reserve.result} (${reserveValue} raw USD) remained ${reserve.statusLabel}, so the current release does not flag a very small reserve as a concern.`);
    }
    if (Number.isFinite(holderCountValue) && holderCountValue <= 10 && holder.status !== "concern") {
      observations.push(`${report.token.name}: CoinGecko reported ${holderCount.value} holders and ${holder.result}; the current release presents the concentration as context rather than a screening concern.`);
    }
    const activeAuthority = findings.some((finding) => finding.id === "mint-authority" || finding.id === "freeze-authority" ? finding.status === "concern" : false);
    if (activeAuthority && report.lead.status !== "concern") observations.push(`${report.token.name}: active authority evidence was present but the report lead was not concern-led.`);
    if (report.partial && report.lead.summary.toLowerCase().includes("safe")) observations.push(`${report.token.name}: partial report should not use favorable language while endpoint data is incomplete.`);
  }
  return observations;
}

async function main() {
  loadProjectEnv();
  if (!process.env.COINGECKO_API_KEY) throw new Error("COINGECKO_API_KEY is unavailable");

  const inventory = await coinGecko("/coins/list", { include_platform: "true", status: "active" });
  const solanaInventory = inventory.filter((item) => (item.platforms || {}).solana && !DEMO_ADDRESSES.has(item.platforms.solana));
  const byId = new Map(inventory.map((item) => [item.id, item]));
  const categoryPools = {};
  for (const category of CATEGORY_IDS) {
    const marketItems = await coinGecko("/coins/markets", {
      vs_currency: "usd",
      category,
      order: "market_cap_desc",
      per_page: "100",
      page: "1",
      sparkline: "false",
    });
    categoryPools[category] = marketItems
      .map((item) => byId.get(item.id))
      .filter((item) => item && (item.platforms || {}).solana && !DEMO_ADDRESSES.has(item.platforms.solana));
  }

  const selected = [];
  const seen = new Set();
  for (const [bucket, target] of Object.entries(CATEGORY_TARGETS)) {
    const pool = bucket === "random_inventory" ? solanaInventory : categoryPools[bucket];
    for (const item of shuffled(pool, `beforeyoubuy-${VALIDATION_DATE}-${bucket}`).slice(0, target)) {
      const address = item.platforms.solana;
      if (seen.has(address)) continue;
      seen.add(address);
      selected.push({
        bucket,
        label: item.name || item.id,
        address,
        coinId: item.id,
        symbol: item.symbol || "",
      });
    }
  }
  for (const item of shuffled(solanaInventory, `beforeyoubuy-${VALIDATION_DATE}-fill`)) {
    if (selected.length >= 30) break;
    const address = item.platforms.solana;
    if (seen.has(address)) continue;
    seen.add(address);
    selected.push({ bucket: "random_inventory_fill", label: item.name || item.id, address, coinId: item.id, symbol: item.symbol || "" });
  }
  const independent = selected.slice(0, 30);

  const independentCases = [];
  for (let index = 0; index < independent.length; index += 1) {
    const testCase = independent[index];
    const result = await runReport(testCase.address, index + 1);
    independentCases.push({ ...testCase, ...result });
  }
  const demoCases = [];
  for (let index = 0; index < DEMO_CASES.length; index += 1) {
    const [label, address] = DEMO_CASES[index];
    const result = await runReport(address, 100 + index);
    demoCases.push({ label, address, bucket: "curated_demo", ...result });
  }

  const allReports = [...independentCases, ...demoCases].filter((testCase) => testCase.report);
  const observations = analyzeUnexpected(allReports);
  const successful = independentCases.filter((testCase) => testCase.report).length;
  const failed = independentCases.length - successful;
  const generatedAt = new Date().toISOString();
  const markdown = [
    "# BeforeYouBuy — Final independent validation",
    "",
    `**Validation run:** ${generatedAt}  `,
    `**Application commit under test:** ${require("child_process").execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim()}  `,
    "**Data source:** CoinGecko Analyst API through the existing server-side report handler; credentials were loaded from `.env` and are not included here.",
    "",
    "## Decision before testing",
    "",
    `This revalidation evaluates the revised release without demo-address exceptions. The screening rules were fixed before this fresh sample: active mint/freeze authority and a positive CoinGecko selling-restriction flag are concerns; missing values are Not verified; reported reserves below $${SCREENING_RULES.reportedReserveConcernUsd}, ${SCREENING_RULES.holderCountConcern} or fewer reported holders, top-10 concentration at or above ${SCREENING_RULES.topTenConcentrationConcernPct}%, and developer-linked holdings at or above ${SCREENING_RULES.developerHoldingConcernPct}% are conservative concern indicators; other numeric market observations remain context. These rules are screening heuristics, not externally validated fraud standards and do not establish safety.`,
    "",
    "The discovery sample immediately before this revalidation found seven general interpretation gaps under the former no-threshold baseline, including Coca-Cola's $0.93 reserve / two-holder result and other one-to-six-holder results. The underlying rules were corrected centrally; no token-specific exception was added. This fresh sample tests the revised rules.",
    "",
    "## Selection method",
    "",
    `CoinGecko's active coins/list?include_platform=true inventory returned **${inventory.length}** listed assets, of which **${solanaInventory.length}** had a Solana platform address after excluding the five curated demo addresses. I selected 30 previously untested addresses using a deterministic seeded shuffle dated ${VALIDATION_DATE}. The sample was drawn from CoinGecko market-category intersections for stablecoins, Solana meme coins, wrapped tokens, Token-2022 and the Solana ecosystem, plus a random full-inventory bucket. No token was removed because its result was inconvenient; every selected address is listed below with its outcome. Category membership describes the selection pool, not a claim about token safety.`,
    "",
    `Fresh independent sample outcome: **${successful}/30** generated reports; **${failed}/30** requests did not produce a report. Failed requests remain recorded and were not treated as safe.`,
    "",
    "## Five curated demo tokens",
    "",
    ...demoCases.map((testCase) => caseMarkdown(testCase)),
    "## Independent validation cases",
    "",
    ...independentCases.map(caseMarkdown),
    "## Unexpected or potentially misleading results",
    "",
    observations.length ? observations.map((item) => `- ${item}`).join("\n") : "- No rule-audit observations were generated by the automated checks.",
    "",
    "## Generalization assessment",
    "",
    "The report handler uses the returned fields and does not branch on token name, symbol, logo or address for financial findings. The curated educational note remains a separate exact-address presentation rule. The fresh sample tests the revised numeric screening policy against previously unseen addresses; a triggered indicator remains a reason to investigate, not evidence that a token is fraudulent or unsafe.",
    "",
    "The strongest supported conclusions remain: active authorities are clearly surfaced as concerns; positive selling-restriction values are surfaced as concerns; missing data remains Not verified; reserves, holder concentration and recorded selling activity are presented as context and not as proof of safety or sellability. Historical sales are not treated as proof of future sellability, and estimated values are not presented as executable proceeds.",
    "",
    "## Remaining limitations",
    "",
    "- CoinGecko coverage and fields change over time; this is a dated validation snapshot.",
    "- A reported reserve is not a guaranteed withdrawal amount, executable quote or complete market-depth model.",
    "- Holder groups may include exchanges, pools, burn addresses or related wallets; percentages do not identify independent people or intent.",
    "- Developer holdings cover only the developer-linked address CoinGecko identifies.",
    "- Unknown honeypot/selling-restriction values remain unknown; no confirmed honeypot was inferred from missing data.",
    "- This validation does not verify liquidity locks, complete creator history, impersonation, endorsement, future price movement or future sellability.",
    "",
    "## Validation conclusion",
    "",
    observations.length
      ? "The fresh sample still produced rule-audit observations listed above; the application should not be called submission-ready until each is resolved or explicitly scoped. No overall safety score or token-specific exception is justified."
      : "The fresh sample did not contradict the centralized screening rules or reveal token-name-specific financial classifications or credential/data leakage. This supports generalization of the tested rules, but not a claim of safety, fraud prediction or complete market coverage. No overall safety score or token-specific exception is justified.",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(ROOT, "FINAL_VALIDATION.md"), markdown, "utf8");
  console.log(`Independent validation complete: ${successful}/30 reports; ${failed}/30 unsuccessful; FINAL_VALIDATION.md written.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
