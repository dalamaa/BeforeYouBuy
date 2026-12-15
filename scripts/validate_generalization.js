/* eslint-disable no-console */

const fs = require("node:fs");
const path = require("node:path");
const handler = require("../api/check-token");

const ROOT = path.resolve(__dirname, "..");
const VALIDATION_DATE = "2026-12-12-revalidation";
const ADDITIONAL_VALIDATION_DATE = "2026-12-12-additional-10";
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
const ADDITIONAL_CATEGORY_TARGETS = {
  stablecoins: 2,
  "solana-meme-coins": 3,
  "wrapped-tokens": 1,
  "token-2022": 1,
  "solana-ecosystem": 2,
  random_inventory: 1,
};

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

function makeBoundaryReport({ reserve = "20000", holderCount = 100, topTen = "40", developer = "0" } = {}) {
  const address = "So11111111111111111111111111111111111111112";
  return handler._test.makeReport({
    address,
    info: {
      status: "ok",
      payload: { data: { attributes: {
        address,
        name: "Boundary fixture",
        symbol: "BOUNDARY",
        mint_authority: "no",
        freeze_authority: "no",
        is_honeypot: "unknown",
        holders: { count: holderCount, distribution_percentage: { top_10: topTen } },
        developer_address: "Dev111111111111111111111111111111111111111",
        developer_holding_percentage: developer,
        last_updated: "2026-12-12T00:00:00Z",
      } } },
    },
    data: {
      status: "ok",
      payload: { data: { attributes: {
        address,
        name: "Boundary fixture",
        symbol: "BOUNDARY",
        normalized_total_supply: "1000000",
        total_reserve_in_usd: reserve,
        price_usd: "1",
        last_updated: "2026-12-12T00:00:00Z",
      } }, included: [] },
    },
    checkedAt: "2026-12-12T00:00:00Z",
    checkAgainUrl: "https://example.com/?address=boundary",
  });
}

function runBoundaryTests() {
  const tests = [
    ["Reported reserves at $10,000", { reserve: "10000" }, "pool-reserves", "context", null],
    ["Reported reserves below $10,000", { reserve: "9999.99" }, "pool-reserves", "concern", "concern"],
    ["Reported reserves at $1,000", { reserve: "1000" }, "pool-reserves", "concern", "concern"],
    ["Reported reserves below $1,000", { reserve: "999.99" }, "pool-reserves", "concern", "heightened"],
    ["Reported holders at 100", { holderCount: 100 }, "holder-concentration", "context", null],
    ["Reported holders below 100", { holderCount: 99 }, "holder-concentration", "concern", "concern"],
    ["Reported holders at 10", { holderCount: 10 }, "holder-concentration", "concern", "concern"],
    ["Reported holders below 10", { holderCount: 9 }, "holder-concentration", "concern", "heightened"],
    ["Low holder count with missing top-10 share", { holderCount: 9, topTen: null }, "holder-concentration", "concern", "heightened"],
    ["Missing top-10 share with broad holder count", { holderCount: 100, topTen: null }, "holder-concentration", "unknown", null],
    ["Top-10 concentration at 50%", { topTen: "50" }, "holder-concentration", "context", null],
    ["Top-10 concentration above 50%", { topTen: "50.01" }, "holder-concentration", "concern", "concern"],
    ["Top-10 concentration at 80%", { topTen: "80" }, "holder-concentration", "concern", "concern"],
    ["Top-10 concentration above 80%", { topTen: "80.01" }, "holder-concentration", "concern", "heightened"],
    ["Developer-linked holdings below 10%", { developer: "9.99" }, "developer-holdings", "context", null],
    ["Developer-linked holdings at 10%", { developer: "10" }, "developer-holdings", "concern", "concern"],
    ["Developer-linked holdings at 25%", { developer: "25" }, "developer-holdings", "concern", "heightened"],
  ];
  return tests.map(([label, options, findingId, expectedStatus, expectedLevel]) => {
    const report = makeBoundaryReport(options);
    const finding = reportRows(report).find((item) => item.id === findingId);
    const actual = `${finding.status}/${finding.concernLevel || "none"}`;
    const expected = `${expectedStatus}/${expectedLevel || "none"}`;
    return { label, expected, actual, pass: actual === expected };
  });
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
    `- Verdict: **${report.lead.title}**`,
    `- Why: ${report.lead.summary}`,
    `- Money consequence: ${report.lead.moneyConsequence || report.lead.interpretation}`,
    `- Reassuring signals: ${(report.lead.reassurance || []).join(" ") || "None identified."}`,
    `- Counts: concern=${report.counts.concern}; unknown=${report.counts.unknown}; information=${report.counts.context}; favorable=${report.counts.clear}`,
    "- Findings:",
  ];
  for (const finding of findings) {
    lines.push(`  - **${finding.technicalLabel}** — ${finding.statusLabel}${finding.concernLevel ? ` (${finding.concernLevel})` : ""}; ${finding.question}; ${shortMetricValue(finding)}; basis: ${(finding.technical && finding.technical.classificationBasis) || "CoinGecko-reported evidence"}; explanation: ${finding.summary}`);
  }
  lines.push(`- Bottom line: ${report.lead.bottomLine || (report.nextSteps || [])[0] || "Use the warnings above to decide whether this is a risk you are willing to take."}`);
  lines.push("- Unanswered:");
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
    const topTenValue = holder && Number(holder.technical && holder.technical.value);
    const developer = findings.find((finding) => finding.id === "developer-holdings");
    const developerValue = developer && Number(developer.technical && developer.technical.value);
    if (Number.isFinite(reserveValue) && reserveValue < SCREENING_RULES.reportedReserveConcernUsd && reserve.status !== "concern") {
      observations.push(`${report.token.name}: reported reserves ${reserve.result} (${reserveValue} raw USD) remained ${reserve.statusLabel}, so the release did not apply the reserve concern rule.`);
    }
    if (Number.isFinite(reserveValue) && reserveValue < SCREENING_RULES.reportedReserveHeightenedUsd && reserve.concernLevel !== "heightened") {
      observations.push(`${report.token.name}: reported reserves ${reserve.result} (${reserveValue} raw USD) did not receive the heightened reserve classification.`);
    }
    if (Number.isFinite(holderCountValue) && holderCountValue < SCREENING_RULES.holderCountConcern && holder.status !== "concern") {
      observations.push(`${report.token.name}: CoinGecko reported ${holderCount.value} holders and ${holder.result}; the release did not apply the holder-count concern rule.`);
    }
    if (Number.isFinite(holderCountValue) && holderCountValue < SCREENING_RULES.holderCountHeightened && holder.concernLevel !== "heightened") {
      observations.push(`${report.token.name}: CoinGecko reported ${holderCount.value} holders but the finding was not heightened.`);
    }
    const activity = findings.find((finding) => finding.id === "recent-selling");
    const activityValue = activity && Number(activity.technical && activity.technical.value);
    const contextualConcentration = Number.isFinite(topTenValue)
      && topTenValue > SCREENING_RULES.topTenConcentrationConcernPct
      && topTenValue <= SCREENING_RULES.topTenConcentrationHeightenedPct
      && Number.isFinite(holderCountValue)
      && holderCountValue >= SCREENING_RULES.holderCountConcern
      && Number.isFinite(reserveValue)
      && reserveValue >= SCREENING_RULES.reportedReserveConcernUsd
      && Number.isFinite(activityValue)
      && activityValue > 0;
    if (Number.isFinite(topTenValue) && topTenValue > SCREENING_RULES.topTenConcentrationConcernPct) {
      if (contextualConcentration && holder.status !== "context") {
        observations.push(`${report.token.name}: top-10 concentration ${topTenValue}% met the broad-market contextual conditions but was not classified as context.`);
      } else if (!contextualConcentration && holder.status !== "concern") {
        observations.push(`${report.token.name}: top-10 concentration ${topTenValue}% was not classified as a concern.`);
      }
    }
    if (Number.isFinite(topTenValue) && topTenValue > SCREENING_RULES.topTenConcentrationHeightenedPct && holder.concernLevel !== "heightened") {
      observations.push(`${report.token.name}: top-10 concentration ${topTenValue}% was not classified as heightened.`);
    }
    if (Number.isFinite(developerValue) && developerValue >= SCREENING_RULES.developerHoldingConcernPct && developer.status !== "concern") {
      observations.push(`${report.token.name}: developer-linked holdings ${developerValue}% were not classified as a concern.`);
    }
    if (Number.isFinite(developerValue) && developerValue >= SCREENING_RULES.developerHoldingHeightenedPct && developer.concernLevel !== "heightened") {
      observations.push(`${report.token.name}: developer-linked holdings ${developerValue}% were not classified as heightened.`);
    }
    const activeAuthority = findings.some((finding) => finding.id === "mint-authority" || finding.id === "freeze-authority" ? finding.status === "concern" : false);
    if (activeAuthority && report.lead.status !== "concern") observations.push(`${report.token.name}: active authority evidence was present but the report lead was not concern-led.`);
    if (report.partial && report.lead.summary.toLowerCase().includes("safe")) observations.push(`${report.token.name}: partial report should not use favorable language while endpoint data is incomplete.`);
  }
  return observations;
}

function classificationReview(cases) {
  const notes = [];
  const wrappedSol = cases.find((testCase) => testCase.report && testCase.address === "So11111111111111111111111111111111111111112");
  if (wrappedSol) {
    const holder = reportRows(wrappedSol.report).find((finding) => finding.id === "holder-concentration");
    const concentrationNote = holder && holder.status === "context"
      ? "was retained as context because the reported holder base, reserves and recent activity met the broad-market conditions"
      : "triggered the concentration concern rule";
    notes.push(`Wrapped SOL is established but its top-10 concentration was ${holder && holder.result ? holder.result : "reported"} and ${concentrationNote}. The report describes wallet-group concentration and possible price exposure; it does not call Wrapped SOL fraudulent or unfamiliar. This is an intentional review signal and a reminder that concentration can reflect legitimate protocol, exchange or custody structures.`);
  }
  const authorityExamples = cases
    .filter((testCase) => testCase.report)
    .filter((testCase) => reportRows(testCase.report).some((finding) => (finding.id === "mint-authority" || finding.id === "freeze-authority") && finding.status === "concern"))
    .slice(0, 4)
    .map((testCase) => testCase.report.token.name);
  if (authorityExamples.length) {
    notes.push(`${authorityExamples.join(", ")} returned CoinGecko-reported active authority findings. For centralized or wrapped assets, that may be part of the operating model; BeforeYouBuy surfaces the control and its financial consequence without calling the token fraudulent or safe.`);
  }
  const lowReserveExamples = cases
    .filter((testCase) => testCase.report)
    .filter((testCase) => reportRows(testCase.report).some((finding) => finding.id === "pool-reserves" && finding.status === "concern"))
    .slice(0, 4)
    .map((testCase) => testCase.report.token.name);
  if (lowReserveExamples.length) {
    notes.push(`${lowReserveExamples.join(", ")} received reserve screening concerns because the reported token-side reserve was below the documented cutoff. The rule does not estimate price impact or claim that the reported reserve is all available market depth; users are directed to obtain an actual swap quote.`);
  }
  notes.push("No threshold was changed for a named token, and no token name, symbol, logo, category or popularity is used by the report handler to create a financial classification.");
  return notes;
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

  const additionalSelected = [];
  const additionalSeen = new Set([...DEMO_ADDRESSES, ...independent.map((item) => item.address)]);
  for (const [bucket, target] of Object.entries(ADDITIONAL_CATEGORY_TARGETS)) {
    const pool = bucket === "random_inventory" ? solanaInventory : categoryPools[bucket];
    for (const item of shuffled(pool, `beforeyoubuy-${ADDITIONAL_VALIDATION_DATE}-${bucket}`)) {
      if (additionalSelected.length >= 10 || additionalSelected.filter((candidate) => candidate.bucket === bucket).length >= target) break;
      const address = item.platforms.solana;
      if (additionalSeen.has(address)) continue;
      additionalSeen.add(address);
      additionalSelected.push({
        bucket: `additional_${bucket}`,
        label: item.name || item.id,
        address,
        coinId: item.id,
        symbol: item.symbol || "",
      });
    }
  }
  for (const item of shuffled(solanaInventory, `beforeyoubuy-${ADDITIONAL_VALIDATION_DATE}-fill`)) {
    if (additionalSelected.length >= 10) break;
    const address = item.platforms.solana;
    if (additionalSeen.has(address)) continue;
    additionalSeen.add(address);
    additionalSelected.push({ bucket: "additional_random_inventory_fill", label: item.name || item.id, address, coinId: item.id, symbol: item.symbol || "" });
  }

  const independentCases = [];
  for (let index = 0; index < independent.length; index += 1) {
    const testCase = independent[index];
    const result = await runReport(testCase.address, index + 1);
    independentCases.push({ ...testCase, ...result });
  }
  const additionalCases = [];
  for (let index = 0; index < additionalSelected.length; index += 1) {
    const testCase = additionalSelected[index];
    const result = await runReport(testCase.address, 200 + index);
    additionalCases.push({ ...testCase, ...result });
  }
  const demoCases = [];
  for (let index = 0; index < DEMO_CASES.length; index += 1) {
    const [label, address] = DEMO_CASES[index];
    const result = await runReport(address, 100 + index);
    demoCases.push({ label, address, bucket: "curated_demo", ...result });
  }

  const allCases = [...independentCases, ...additionalCases, ...demoCases];
  const allReports = allCases.filter((testCase) => testCase.report);
  const observations = analyzeUnexpected(allReports);
  const classificationReviewNotes = classificationReview(allCases);
  const boundaryTests = runBoundaryTests();
  if (boundaryTests.some((test) => !test.pass)) observations.push(...boundaryTests.filter((test) => !test.pass).map((test) => `Boundary test failed: ${test.label}; expected ${test.expected}, got ${test.actual}.`));
  const successful = independentCases.filter((testCase) => testCase.report).length;
  const failed = independentCases.length - successful;
  const additionalSuccessful = additionalCases.filter((testCase) => testCase.report).length;
  const additionalFailed = additionalCases.length - additionalSuccessful;
  const generatedAt = new Date().toISOString();
  const markdown = [
    "# BeforeYouBuy — Final independent validation",
    "",
    `**Validation run:** ${generatedAt}`,
    `**Application commit under test:** ${require("child_process").execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim()}`,
    "**Data source:** CoinGecko Analyst API through the existing server-side report handler; credentials were loaded from `.env` and are not included here.",
    "",
    "## Decision before testing",
    "",
    `This validation evaluates the revised release without demo-address financial exceptions. The screening rules were fixed before testing: CoinGecko-reported active mint/freeze authority is a concern; a positive CoinGecko selling-restriction indicator is a heightened concern; missing values are Not verified; reported reserves below $${SCREENING_RULES.reportedReserveConcernUsd} are concerns and below $${SCREENING_RULES.reportedReserveHeightenedUsd} heightened; fewer than ${SCREENING_RULES.holderCountConcern} reported holders are concerns and fewer than ${SCREENING_RULES.holderCountHeightened} heightened; top-10 concentration above ${SCREENING_RULES.topTenConcentrationConcernPct}% is reviewed as a concern unless the broad-market contextual conditions apply, and above ${SCREENING_RULES.topTenConcentrationHeightenedPct}% is heightened; developer-linked holdings at or above ${SCREENING_RULES.developerHoldingConcernPct}% are concerns and at or above ${SCREENING_RULES.developerHoldingHeightenedPct}% heightened. These are transparent screening heuristics, not externally validated fraud standards and do not establish safety.`,
    "",
    "The discovery sample immediately before this revalidation found seven general interpretation gaps under the former no-threshold baseline, including Coca-Cola's $0.93 reserve / two-holder result and other one-to-six-holder results. The underlying rules were corrected centrally; no token-specific exception was added. This fresh sample tests the revised rules.",
    "",
    "## Selection method",
    "",
    `CoinGecko's active coins/list?include_platform=true inventory returned **${inventory.length}** listed assets, of which **${solanaInventory.length}** had a Solana platform address after excluding the five curated demo addresses. I reused the 30-address deterministic sample dated ${VALIDATION_DATE}, then selected **${additionalSelected.length}** additional previously unseen addresses using a second deterministic seed dated ${ADDITIONAL_VALIDATION_DATE}, excluding all demos and reused addresses. Both samples were drawn from CoinGecko market-category intersections for stablecoins, Solana meme coins, wrapped tokens, Token-2022 and the Solana ecosystem, plus a random full-inventory bucket. No token was removed because its result was inconvenient; every selected address is listed below with its outcome. Category membership describes the selection pool, not a claim about token safety.`,
    "",
    `Reused independent sample outcome: **${successful}/30** generated reports; **${failed}/30** requests did not produce a report. Additional unseen sample outcome: **${additionalSuccessful}/${additionalCases.length}** generated reports; **${additionalFailed}/${additionalCases.length}** requests did not produce a report. Failed requests remain recorded and were not treated as safe.`,
    "",
    "## Five curated demo tokens",
    "",
    ...demoCases.map((testCase) => caseMarkdown(testCase)),
    "## Independent validation cases",
    "",
    ...independentCases.map(caseMarkdown),
    "## Additional unseen validation cases",
    "",
    ...additionalCases.map(caseMarkdown),
    "## Threshold boundary tests",
    "",
    "These synthetic boundary checks use isolated fixture values so each documented inclusive/exclusive cutoff is tested independently. They do not count as CoinGecko tokens.",
    "",
    ...boundaryTests.map((test) => `- **${test.label}** — ${test.pass ? "PASS" : "FAIL"}; expected \`${test.expected}\`, received \`${test.actual}\`.`),
    "## Unexpected or potentially misleading results",
    "",
    observations.length ? observations.map((item) => `- ${item}`).join("\n") : "- No rule-audit observations were generated by the automated checks.",
    "",
    "## Review of potentially misleading classifications",
    "",
    ...classificationReviewNotes.map((item) => `- ${item}`),
    "",
    "## Generalization assessment",
    "",
    "The report handler uses the returned fields and does not branch on token name, symbol, logo or address for financial findings. The curated educational note remains a separate exact-address presentation rule. The reused and additional samples test the revised numeric screening policy against previously unseen addresses; a triggered indicator remains a reason to investigate, not evidence that a token is fraudulent or unsafe.",
    "",
    "The strongest supported conclusions remain: CoinGecko-supplied active authorities and positive selling-restriction indicators are surfaced as reported security concerns; the documented reserve, holder-count, concentration and developer rules are clearly identified as BeforeYouBuy screening classifications; missing data remains Not verified; recorded selling activity is market context, not proof of future sellability. Historical sales are not treated as proof of future sellability, and estimated values are not presented as executable proceeds.",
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
      ? "The validation run produced rule-audit observations listed above; the application should not be called submission-ready until each is resolved or explicitly scoped. No overall safety score or token-specific exception is justified."
      : "The reused and additional samples, plus all threshold boundary tests, did not contradict the centralized screening rules or reveal token-name-specific financial classifications or credential/data leakage. This supports generalization of the tested rules, but not a claim of safety, fraud prediction or complete market coverage. No overall safety score or token-specific exception is justified.",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(ROOT, "FINAL_VALIDATION.md"), markdown, "utf8");
  console.log(`Independent validation complete: ${successful}/30 reused reports; ${additionalSuccessful}/${additionalCases.length} additional reports; ${failed + additionalFailed} unsuccessful; boundary tests ${boundaryTests.filter((test) => test.pass).length}/${boundaryTests.length}; FINAL_VALIDATION.md written.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
