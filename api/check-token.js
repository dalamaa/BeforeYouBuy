const {
  PDFArray,
  PDFDocument,
  PDFName,
  PDFString,
  StandardFonts,
  rgb,
} = require("pdf-lib");
const { BLUEBERRY_ADDRESS, BLUEBERRY_INFO, BLUEBERRY_DATA } = require("./fixtures/blueberry");

const COINGECKO_BASE_URL = "https://pro-api.coingecko.com/api/v3";
const COINGECKO_INFO_DOCS = "https://docs.coingecko.com/reference/token-info-contract-address";
const COINGECKO_DATA_DOCS = "https://docs.coingecko.com/reference/token-data-contract-address";
const COINGECKO_ATTRIBUTION = "https://www.coingecko.com/";
const EDUCATIONAL_CONTEXT_NOTES = Object.freeze({
  "zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump": "Recognize the name or image? That alone does not establish who created or endorses this token. Verify whether an official token exists and confirm its exact address through trusted official sources before spending money.",
  "4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump": "Recognize the name or image? That alone does not establish who created or endorses this token. Verify whether an official token exists and confirm its exact address through trusted official sources before spending money.",
});
// These are provisional consumer-screening heuristics, not fraud predictors,
// universal liquidity standards, or safety boundaries. They are kept together
// so the policy is auditable and can be revalidated without token exceptions.
const SCREENING_RULES = Object.freeze({
  reportedReserveConcernUsd: 10_000,
  reportedReserveHeightenedUsd: 1_000,
  holderCountConcern: 100,
  holderCountHeightened: 10,
  topTenConcentrationConcernPct: 50,
  topTenConcentrationHeightenedPct: 80,
  developerHoldingConcernPct: 10,
  developerHoldingHeightenedPct: 25,
});
const REQUEST_TIMEOUT_MS = 10_000;
const CACHE_TTL_MS = 30_000;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 20;
const cache = new Map();
const requestLog = new Map();

function hasValue(value) {
  return value !== null && value !== undefined && value !== "";
}

function numberValue(value) {
  if (!hasValue(value)) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function firstValue(...values) {
  return values.find(hasValue) ?? null;
}

function cleanAddress(value) {
  return typeof value === "string" ? value.trim() : "";
}

function educationalContextForAddress(address) {
  return EDUCATIONAL_CONTEXT_NOTES[address] || null;
}

function isValidSolanaAddress(address) {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
}

function nowIso() {
  return new Date().toISOString();
}

function formatUsd(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  const absolute = Math.abs(amount);
  if (absolute >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (absolute >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`;
  if (absolute >= 1_000) return `$${(amount / 1_000).toFixed(2)}K`;
  return `$${amount.toFixed(2)}`;
}

function formatReadableUsd(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  const absolute = Math.abs(amount);
  const compactUnit = (unit, divisor) => {
    const rounded = (amount / divisor).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
    return `$${rounded} ${unit}`;
  };
  if (absolute >= 1_000_000_000_000) return compactUnit("trillion", 1_000_000_000_000);
  if (absolute >= 1_000_000_000) return compactUnit("billion", 1_000_000_000);
  if (absolute >= 1_000_000) return compactUnit("million", 1_000_000);
  if (absolute > 0 && absolute < 0.01) return formatExactUsd(amount);
  return `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(amount)}`;
}

function formatExactUsd(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return `$${new Intl.NumberFormat("en-US", { maximumSignificantDigits: 12 }).format(amount)}`;
}

function formatNumber(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(amount);
}

function formatHolderCount(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return `${formatNumber(amount)} ${amount === 1 ? "holder" : "holders"}`;
}

function formatPercent(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return `${amount.toFixed(2).replace(/\.00$/, "")}%`;
}

function formatTokenPrice(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  if (amount === 0) return "$0";
  if (Math.abs(amount) >= 1) return formatUsd(amount);
  return `$${amount.toPrecision(6)}`;
}

function formatTokenQuantity(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  if (amount !== 0 && Math.abs(amount) < 0.01) return amount.toPrecision(3);
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(amount);
}

function formatReadableTokenQuantity(value, approximate = false) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  const prefix = approximate ? "approximately " : "";
  const absolute = Math.abs(amount);
  const compactUnit = (unit, divisor) => {
    const rounded = (amount / divisor).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
    return `${prefix}${rounded} ${unit} tokens`;
  };
  if (absolute >= 1_000_000_000_000) return compactUnit("trillion", 1_000_000_000_000);
  if (absolute >= 1_000_000_000) return compactUnit("billion", 1_000_000_000);
  if (absolute >= 1_000_000) return compactUnit("million", 1_000_000);
  if (absolute >= 1_000) return `${prefix}${formatTokenQuantity(amount)} tokens`;
  return `${prefix}${formatTokenQuantity(amount)} tokens`;
}

function formatExactTokenQuantity(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 }).format(amount);
}

function formatValue(value) {
  if (!hasValue(value)) return "Not reported";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function shortAddress(address) {
  if (!address || address.length < 12) return address || "Not reported";
  return `${address.slice(0, 6)}...${address.slice(-6)}`;
}

function displayStatus(status, id, value) {
  if (status === "concern") {
    if (id === "freeze-authority") return "Tokens can be frozen";
    if (id === "mint-authority") return "More tokens can be created";
    if (id === "selling-restrictions") return "Selling may be restricted";
    if (id === "holder-concentration") return "Supply is concentrated";
    if (id === "developer-holdings") return "Large developer holding";
    if (id === "pool-reserves") return numberValue(value) < SCREENING_RULES.reportedReserveHeightenedUsd ? "Very little trading money" : "Thin trading market";
    if (id === "recent-selling") return "No recent selling activity";
    return "Concern identified";
  }
  if (status === "unknown") return "Not verified";
  if (id === "mint-authority" || id === "freeze-authority") {
    return authorityResult(value) === "No" ? "Disabled" : "Not verified";
  }
  if (id === "selling-restrictions") return "No restriction flagged";
  if (id === "developer-holdings" || id === "holder-concentration") return "Holdings reported";
  if (id === "pool-reserves") return "Reserves reported";
  if (id === "recent-selling") return "Recent activity reported";
  return status === "clear" ? "No issue found" : "Not verified";
}

function statusTone(status, label) {
  if (status === "concern") return "concern";
  if (label === "Disabled" || label === "Recent activity reported" || label === "No restriction flagged") return "clear";
  if (label === "Not verified") return "unknown";
  return "context";
}

const FINDING_PRESENTATION = {
  "freeze-authority": {
    question: "Can someone freeze my tokens?",
    technicalLabel: "Token control",
  },
  "mint-authority": {
    question: "Can someone create more tokens?",
    technicalLabel: "Token supply",
  },
  "selling-restrictions": {
    question: "Could I be blocked from selling?",
    technicalLabel: "Selling check",
  },
  "holder-concentration": {
    question: "Do a few wallets control a large share?",
    technicalLabel: "Ownership",
  },
  "developer-holdings": {
    question: "What does a linked address hold?",
    technicalLabel: "Linked address",
  },
  "pool-reserves": {
    question: "Is there money available for trading?",
    technicalLabel: "Trading money",
  },
  "recent-selling": {
    question: "Are people actually selling?",
    technicalLabel: "Recent activity",
  },
};

const FINDING_ORDER = [
  "freeze-authority",
  "mint-authority",
  "selling-restrictions",
  "holder-concentration",
  "developer-holdings",
  "pool-reserves",
  "recent-selling",
];

function authorityResult(value) {
  if (!hasValue(value)) return "Unknown";
  const normalized = String(value).toLowerCase();
  if (normalized === "yes") return "Yes";
  if (normalized === "no") return "No";
  return "Unknown";
}

function findingResult(finding) {
  const value = finding.technical && finding.technical.value;
  switch (finding.id) {
    case "freeze-authority":
    case "mint-authority":
    case "selling-restrictions":
      return authorityResult(value);
    case "holder-concentration":
      if (numberValue(value) !== null) return formatPercent(value);
      {
        const holderCount = finding.technical && Array.isArray(finding.technical.supporting)
          ? finding.technical.supporting.find((item) => item.label === "Holder count")
          : null;
        return holderCount && hasValue(holderCount.value) && holderCount.value !== "Not reported"
          ? `${formatHolderCount(holderCount.value)} reported`
          : "Unknown";
      }
    case "developer-holdings":
      return numberValue(value) === null ? "Unknown" : `${formatPercent(value)} reported`;
    case "pool-reserves":
      return numberValue(value) === null ? "Unknown" : formatReadableUsd(value);
    case "recent-selling":
      return numberValue(value) === null ? "Unknown" : `${formatNumber(value)} sells in 24h`;
    default:
      return finding.technical && finding.technical.displayValue ? finding.technical.displayValue : "Unknown";
  }
}

function sortFindings(findings) {
  const priority = { heightened: 0, concern: 1, unknown: 2, context: 3, clear: 4 };
  const rank = (finding) => priority[finding.concernLevel || finding.status] ?? 3;
  return [...findings].sort((left, right) => rank(left) - rank(right));
}

function makeTechnical({
  check,
  value,
  field,
  source,
  freshness,
  interpretation,
  limitations,
  docsUrl,
  supporting = [],
  classificationBasis = "CoinGecko-reported evidence",
}) {
  return {
    check,
    value,
    displayValue: formatValue(value),
    field,
    source,
    freshness: freshness || "Retrieved at check time; CoinGecko did not provide a field-level timestamp.",
    interpretation,
    limitations,
    supporting,
    docsUrl,
    classificationBasis,
  };
}

function makeFinding({ id, status, title, summary, technical, resultDetail, concernLevel = null, screeningBasis = null }) {
  const statusLabel = displayStatus(status, id, technical && technical.value);
  const normalizedConcernLevel = status === "concern"
    ? concernLevel === "heightened" ? "heightened" : "concern"
    : null;
  return {
    id,
    status,
    statusLabel,
    statusTone: statusTone(status, statusLabel),
    title,
    summary,
    technical,
    concernLevel: normalizedConcernLevel,
    screeningBasis,
    resultDetail: resultDetail || "",
  };
}

function unknownFinding({ id, title, summary, check, field, source, freshness, limitations, docsUrl, value = null, supporting = [] }) {
  return makeFinding({
    id,
    status: "unknown",
    title,
    summary,
    technical: makeTechnical({
      check,
      value,
      field,
      source,
      freshness,
      interpretation: "CoinGecko did not provide enough information to answer this check.",
      limitations,
      docsUrl,
      supporting,
      classificationBasis: "No screening rule applied because CoinGecko data was unavailable or incomplete",
    }),
  });
}

function sourceFor(endpoint) {
  return endpoint === "info"
    ? "CoinGecko token information endpoint"
    : "CoinGecko token data endpoint with top pools";
}

function getFreshness(attributes, fallback) {
  return firstValue(
    attributes && attributes.last_updated,
    attributes && attributes.updated_at,
    attributes && attributes.updated_at_iso,
    fallback,
  );
}

function getTopTen(holders) {
  if (!holders || typeof holders !== "object") return null;
  return firstValue(
    holders.top_10_percentage,
    holders.top_10,
    holders.distribution_percentage && holders.distribution_percentage.top_10,
    holders.distribution && holders.distribution.top_10,
  );
}

function getHolderCount(holders) {
  if (!holders || typeof holders !== "object") return null;
  return firstValue(holders.count, holders.total, holders.holder_count);
}

function getSupplyDenominator(dataAttributes, infoAttributes) {
  const normalized = numberValue(firstValue(dataAttributes.normalized_total_supply, infoAttributes.normalized_total_supply));
  if (normalized !== null && normalized >= 0) {
    return {
      value: normalized,
      field: dataAttributes.normalized_total_supply !== undefined
        ? "data.attributes.normalized_total_supply"
        : "info.attributes.normalized_total_supply",
    };
  }

  const rawSupply = numberValue(firstValue(dataAttributes.total_supply, infoAttributes.total_supply));
  const decimals = numberValue(firstValue(dataAttributes.decimals, infoAttributes.decimals));
  if (rawSupply !== null && decimals !== null && decimals >= 0) {
    return {
      value: rawSupply / (10 ** decimals),
      field: "total_supply ÷ 10^decimals",
    };
  }
  return null;
}

function deriveMarkedHolding(percentage, supplyDenominator, priceUsd) {
  const percent = numberValue(percentage);
  if (percent === null || !supplyDenominator || supplyDenominator.value === null) return null;
  const tokenQuantity = supplyDenominator.value * (percent / 100);
  const price = numberValue(priceUsd);
  return {
    tokenQuantity,
    markedValueUsd: price === null ? null : tokenQuantity * price,
  };
}

function markedHoldingDetail(marked, approximate = false) {
  if (!marked) return "Token quantity and estimated dollar value unavailable";
  const quantity = formatReadableTokenQuantity(marked.tokenQuantity, approximate);
  if (marked.markedValueUsd === null) return `${quantity} · estimated dollar value unavailable`;
  return `${quantity} · estimated at ${approximate ? "approximately " : ""}${formatReadableUsd(marked.markedValueUsd)}`;
}

function markedHoldingSentence(marked) {
  if (!marked) return null;
  if (marked.markedValueUsd === null) return `${formatReadableTokenQuantity(marked.tokenQuantity, true)}; the estimated dollar value is unavailable because the current token price was not reported`;
  return `${formatReadableTokenQuantity(marked.tokenQuantity, true)}, estimated at approximately ${formatReadableUsd(marked.markedValueUsd)} using the reported token price`;
}

function getIncludedPools(dataPayload) {
  return (dataPayload && Array.isArray(dataPayload.included) ? dataPayload.included : []).filter(
    (item) => item && item.type === "pool" && item.attributes,
  );
}

function addressFromRelationshipId(value) {
  if (typeof value !== "string") return "";
  const separator = value.indexOf("_");
  return (separator === -1 ? value : value.slice(separator + 1)).toLowerCase();
}

function getPoolTokenDirection(pool, tokenAddress) {
  const relationships = pool.relationships || {};
  const baseId = relationships.base_token && relationships.base_token.data && relationships.base_token.data.id;
  const quoteId = relationships.quote_token && relationships.quote_token.data && relationships.quote_token.data.id;
  const normalizedToken = tokenAddress.toLowerCase();
  if (addressFromRelationshipId(baseId) === normalizedToken) return "base";
  if (addressFromRelationshipId(quoteId) === normalizedToken) return "quote";
  return null;
}

function getPoolTradingSummary(pools, tokenAddress) {
  let reserve = null;
  let reservePool = null;
  let totalBuys = 0;
  let totalSells = 0;
  let totalBuyers = 0;
  let totalSellers = 0;
  let totalVolumeUsd = 0;
  let volumeAvailable = false;
  let transactionsAvailable = false;
  const poolSummaries = [];

  for (const pool of pools) {
    const attributes = pool.attributes || {};
    const transactions = attributes.transactions && attributes.transactions.h24;
    const volume = attributes.volume_usd && attributes.volume_usd.h24;
    const rawVolume = numberValue(volume);
    const direction = getPoolTokenDirection(pool, tokenAddress);
    const rawReserve = numberValue(attributes.reserve_in_usd);
    if (rawVolume !== null) {
      totalVolumeUsd += rawVolume;
      volumeAvailable = true;
    }
    if (reserve === null && rawReserve !== null) {
      reserve = rawReserve;
      reservePool = attributes.name || attributes.address || pool.id;
    }

    if (transactions && direction) {
      transactionsAvailable = true;
      const buys = numberValue(transactions.buys);
      const sells = numberValue(transactions.sells);
      const buyers = numberValue(transactions.buyers);
      const sellers = numberValue(transactions.sellers);
      const tokenBuys = direction === "base" ? buys : sells;
      const tokenSells = direction === "base" ? sells : buys;
      const tokenBuyers = direction === "base" ? buyers : sellers;
      const tokenSellers = direction === "base" ? sellers : buyers;
      if (tokenBuys !== null) totalBuys += tokenBuys;
      if (tokenSells !== null) totalSells += tokenSells;
      if (tokenBuyers !== null) totalBuyers += tokenBuyers;
      if (tokenSellers !== null) totalSellers += tokenSellers;
      poolSummaries.push({
        pool: attributes.name || attributes.address || pool.id,
        direction,
        buys: tokenBuys,
        sells: tokenSells,
        buyers: tokenBuyers,
        sellers: tokenSellers,
        volumeUsd: rawVolume,
        reserveUsd: rawReserve,
        createdAt: attributes.pool_created_at || null,
      });
    }
  }

  return {
    reserve,
    reservePool,
    sells: transactionsAvailable ? totalSells : null,
    buys: transactionsAvailable ? totalBuys : null,
    sellers: transactionsAvailable ? totalSellers : null,
    buyers: transactionsAvailable ? totalBuyers : null,
    volumeUsd: volumeAvailable ? totalVolumeUsd : null,
    poolCount: pools.length,
    poolSummaries,
  };
}

function buildReportTitle({ findings }) {
  const byId = (id) => findings.find((finding) => finding.id === id);
  const concerns = findings.filter((finding) => finding.status === "concern");
  const reserve = byId("pool-reserves");
  const holder = byId("holder-concentration");
  const developer = byId("developer-holdings");
  const mint = byId("mint-authority");
  const freeze = byId("freeze-authority");
  const restrictions = byId("selling-restrictions");
  const parts = [];

  const orderedConcerns = [...concerns].sort((left, right) => {
    const rank = (finding) => finding.concernLevel === "heightened" ? 0 : 1;
    return rank(left) - rank(right) || FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
  });
  for (const finding of orderedConcerns) {
    if (finding.id === "pool-reserves" && reserve) parts.push(`${formatReadableUsd(reserve.technical.value)} in reported reserves`);
    if (finding.id === "holder-concentration" && holder) parts.push(`a small group holds ${holder.result} of the supply`);
    if (finding.id === "developer-holdings" && developer) parts.push(`${developer.result} held by an identified developer-linked address`);
    if (finding.id === "selling-restrictions" && restrictions) parts.push("CoinGecko reports a possible selling restriction");
  }
  if (mint && mint.status === "concern" && freeze && freeze.status === "concern") parts.push("the issuer can create more tokens and freeze token accounts");
  else if (mint && mint.status === "concern") parts.push("the issuer can create more tokens");
  else if (freeze && freeze.status === "concern") parts.push("the issuer can freeze token accounts");
  if (parts.length) {
    const title = parts.slice(0, 2).join("; ");
    return `${title.charAt(0).toUpperCase()}${title.slice(1)}.`;
  }

  const unknownCount = findings.filter((finding) => finding.status === "unknown").length;
  if (unknownCount) return "No concerns identified by completed checks; important risks remain unverified.";
  if (!concerns.length) return "No concerns identified by the completed checks.";
  return "The completed checks identified a concern.";
}

function buildReportSummary({ tokenName, tokenSymbol, findings }) {
  const tokenLabel = tokenSymbol ? String(tokenSymbol).toUpperCase() : tokenName;
  const byId = (id) => findings.find((finding) => finding.id === id);
  const sentences = [];
  const concerns = findings.filter((finding) => finding.status === "concern");
  const activity = byId("recent-selling");
  const concentration = byId("holder-concentration");
  const reserves = byId("pool-reserves");
  const mint = byId("mint-authority");
  const freeze = byId("freeze-authority");
  const restrictions = byId("selling-restrictions");

  [...concerns].sort((left, right) => {
    const rank = (finding) => finding.concernLevel === "heightened" ? 0 : 1;
    return rank(left) - rank(right) || FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
  }).forEach((finding) => {
    if (finding.id === "freeze-authority") sentences.push("An active freeze authority could stop you from moving or selling these tokens.");
    else if (finding.id === "mint-authority") sentences.push("An active mint authority could create more tokens and reduce each token's share.");
    else if (finding.id === "selling-restrictions") sentences.push("CoinGecko flagged a possible selling restriction. A sale could fail.");
    else if (finding.id === "pool-reserves") sentences.push(finding.summary);
    else if (finding.id === "holder-concentration") sentences.push(finding.summary);
    else if (finding.id === "developer-holdings") sentences.push(finding.summary);
  });

  if (activity && numberValue(activity.technical && activity.technical.value) !== null) {
    sentences.push(`${tokenLabel} recorded ${formatNumber(activity.technical.value)} sales in the past 24 hours.`);
  }
  if (concentration && concentration.status !== "concern" && numberValue(concentration.technical && concentration.technical.value) !== null) {
    sentences.push(`Its 10 largest wallet groups hold ${formatPercent(concentration.technical.value)} of its supply.`);
  }
  const authorities = [];
  if (mint && mint.result === "No") authorities.push("mint");
  if (freeze && freeze.result === "No") authorities.push("freeze");
  if (authorities.length === 2) sentences.push("Mint and freeze authorities are disabled.");
  else if (authorities.length === 1) sentences.push(`${authorities[0][0].toUpperCase()}${authorities[0].slice(1)} authority is disabled.`);
  if (restrictions && restrictions.status !== "concern" && restrictions.statusTone === "unknown") sentences.push("Selling restrictions remain unverified.");
  if (!sentences.length && reserves && numberValue(reserves.technical && reserves.technical.value) !== null) {
    sentences.push(`Trading reserves total ${formatReadableUsd(reserves.technical.value)}.`);
  }
  if (!sentences.length) return `${tokenLabel} has usable findings from the available CoinGecko data.`;
  return sentences.slice(0, 4).join(" ");
}

function buildReportInterpretation({ findings }) {
  const byId = (id) => findings.find((finding) => finding.id === id);
  const statements = [];
  const riskFindings = findings
    .filter((finding) => finding.status === "concern")
    .sort((left, right) => {
      const rank = (finding) => finding.concernLevel === "heightened" ? 0 : 1;
      return rank(left) - rank(right) || FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
    });
  riskFindings.forEach((finding) => statements.push(finding.summary));

  const concentration = byId("holder-concentration");
  if (concentration && concentration.status !== "concern" && numberValue(concentration.technical && concentration.technical.value) !== null) {
    statements.push(`The 10 largest wallet groups hold ${formatPercent(concentration.technical.value)} of the supply. The wallets may belong to exchanges, trading pools or private owners, so this percentage alone cannot tell us who would sell.`);
  }

  const restrictions = byId("selling-restrictions");
  if (restrictions && restrictions.status === "unknown") {
    statements.push("Selling restrictions are not verified.");
  }

  const reserves = byId("pool-reserves");
  if (!statements.length && reserves && numberValue(reserves.technical && reserves.technical.value) !== null) {
    statements.push(`Reported trading reserves are ${formatReadableUsd(reserves.technical.value)}. This is a changing market snapshot, not a promise that your sale will execute.`);
  }

  const unknownCount = findings.filter((finding) => finding.status === "unknown").length;
  if (unknownCount > 0 && !statements.some((statement) => statement.includes("not verified"))) {
    statements.push(`${unknownCount} check${unknownCount === 1 ? " remains" : "s remain"} unverified. Missing information does not establish safety.`);
  }

  if (!statements.length) {
    statements.push("The available checks returned factual findings, but they do not establish that this token is safe or sellable.");
  }
  return statements.slice(0, 3).join(" ");
}

function buildNextSteps({ findings }) {
  const byId = (id) => findings.find((finding) => finding.id === id);
  const steps = [];
  const add = (step) => {
    if (!steps.includes(step)) steps.push(step);
  };
  const freeze = byId("freeze-authority");
  const mint = byId("mint-authority");
  const restrictions = byId("selling-restrictions");
  const concentration = byId("holder-concentration");
  const developer = byId("developer-holdings");
  const reserves = byId("pool-reserves");

  if (freeze && freeze.status === "concern") add("Find out who controls the freeze authority and why they can stop token transfers.");
  if (mint && mint.status === "concern") add("Find out who can create additional tokens and whether new issuance is controlled.");
  if (concentration && numberValue(concentration.technical && concentration.technical.value) !== null) {
    add("Find out whether the biggest wallet groups are exchanges, trading pools or private owners. If a few owners sell, the price could fall quickly.");
  }
  if (developer && developer.status === "concern") {
    add("Find out whether the identified developer-linked address is connected to other wallets; this report cannot identify every wallet a team may control.");
  }
  if (restrictions && restrictions.status === "concern") {
    add("Stop and find out why selling was flagged before committing money.");
  } else if (restrictions && restrictions.status === "unknown") {
    add("Selling restrictions were not verified. Do not assume you can sell just because other trades were recorded.");
  }
  if (reserves && numberValue(reserves.technical && reserves.technical.value) !== null) {
    add(`The report shows ${formatReadableUsd(reserves.technical.value)} in reported trading reserves. This is a changing market snapshot, not the amount you are guaranteed to receive.`);
  } else if (reserves && reserves.status === "unknown") {
    add("No trading-reserve figure was reported, so the available trading money is unknown.");
  }

  add("Confirm the token address from an official source, and pause if anyone is pressuring you to buy quickly.");
  return steps.slice(0, 3);
}

function supportingFindingValue(finding, label) {
  const supporting = finding && finding.technical && finding.technical.supporting;
  if (!Array.isArray(supporting)) return null;
  const item = supporting.find((entry) => entry && entry.label === label);
  return item && hasValue(item.value) ? item.value : null;
}

function conciseConsumerReason(finding, poolSummary) {
  if (!finding) return "";
  const technicalValue = finding.technical && finding.technical.value;
  switch (finding.id) {
    case "selling-restrictions":
      return "The selling check flagged a possible restriction.";
    case "recent-selling": {
      const sells = numberValue(technicalValue);
      const buys = poolSummary && numberValue(poolSummary.buys);
      const volume = poolSummary && numberValue(poolSummary.volumeUsd);
      if (sells === 0 && buys === 0 && volume === 0) {
        return "No purchases, sales or trading volume were recorded in the last 24 hours.";
      }
      if (sells === 0) return "No token sales were recorded in the last 24 hours.";
      return sells === null ? "Recent selling activity was not verified." : `${formatNumber(sells)} token sales were recorded in the last 24 hours.`;
    }
    case "pool-reserves": {
      const reserve = numberValue(technicalValue);
      if (reserve === null) return "Reported trading reserves were not available.";
      if (reserve < 1) return `This token has just ${formatReadableUsd(reserve)} in reported trading reserves.`;
      return `This token has ${formatReadableUsd(reserve)} in reported trading reserves.`;
    }
    case "holder-concentration": {
      const holderCount = numberValue(supportingFindingValue(finding, "Holder count"));
      if (holderCount !== null && holderCount < SCREENING_RULES.holderCountConcern) {
        return holderCount === 1 ? "Only 1 holder is reported." : `Only ${formatNumber(holderCount)} holders are reported.`;
      }
      const topTen = numberValue(technicalValue);
      if (topTen !== null) return `The 10 largest wallet groups hold ${formatPercent(topTen)} of the supply.`;
      return "Ownership concentration could not be fully checked.";
    }
    case "developer-holdings": {
      const holding = numberValue(technicalValue);
      return holding === null
        ? "A developer-linked holding could not be verified."
        : `An address linked to the developer holds ${formatPercent(holding)} of the supply.`;
    }
    case "freeze-authority":
      return "Someone with control over the token can stop transfers.";
    case "mint-authority":
      return "Someone with control over the token can create more tokens, reducing your share of the supply.";
    default:
      return "A concern was identified in the available data.";
  }
}

function combineConsumerReasons(left, right) {
  if (!left) return right;
  if (!right) return left;
  const holderMatch = right.match(/^Only (.+) holder(s?) (is|are) reported\.$/);
  if (holderMatch) return `${left.replace(/[.]$/, "")} and only ${holderMatch[1]} reported holder${holderMatch[2]}.`;
  return `${left.replace(/[.]$/, "")} and ${right.charAt(0).toLowerCase()}${right.slice(1)}`;
}

function buildConsumerAssessment({ findings, reportedReserve, poolSummary, activityVolume, endpointStatus }) {
  const byId = (id) => findings.find((finding) => finding.id === id);
  const activity = byId("recent-selling");
  const restrictions = byId("selling-restrictions");
  const reserves = byId("pool-reserves");
  const concentration = byId("holder-concentration");
  const developer = byId("developer-holdings");
  const mint = byId("mint-authority");
  const freeze = byId("freeze-authority");
  const unknowns = findings.filter((finding) => finding.status === "unknown");
  const sells = poolSummary && poolSummary.sells;
  const buys = poolSummary && poolSummary.buys;
  const volume = poolSummary && poolSummary.volumeUsd !== null ? poolSummary.volumeUsd : activityVolume;
  const noRecentActivity = sells === 0 && buys === 0 && volume === 0;
  const noRecordedSales = sells === 0;
  const activeMarket = [sells, buys, volume].some((value) => value !== null && value > 0);
  const extremelyLowReserve = reportedReserve !== null && reportedReserve < SCREENING_RULES.reportedReserveHeightenedUsd;
  const lowReserve = reportedReserve !== null && reportedReserve < SCREENING_RULES.reportedReserveConcernUsd;
  const severeConcentration = concentration && concentration.status === "concern" && concentration.concernLevel === "heightened";
  const concentrationWithWeakMarket = severeConcentration && (lowReserve || !activeMarket);
  const materialUnknowns = unknowns.length >= 3 || (unknowns.length >= 2 && !activeMarket && reportedReserve === null);
  const severeRestriction = restrictions && restrictions.status === "concern";
  const activeAuthority = (mint && mint.status === "concern") || (freeze && freeze.status === "concern");
  const otherConcern = (concentration && concentration.status === "concern")
    || (developer && developer.status === "concern")
    || lowReserve
    || noRecordedSales;

  let verdict;
  let tone;
  let bottomLine;
  if (severeRestriction || noRecentActivity || extremelyLowReserve && severeConcentration || concentrationWithWeakMarket) {
    verdict = "Avoid this token for now";
    tone = "avoid";
    bottomLine = "Do not risk money on this token while these exit and market conditions remain.";
  } else if (materialUnknowns && !activeMarket && reportedReserve === null) {
    verdict = "Not enough information — avoid for now";
    tone = "unknown";
    bottomLine = "Avoid risking money until the missing information is available and the token shows a functioning market.";
  } else if (activeAuthority && otherConcern) {
    verdict = "High risk — proceed with caution";
    tone = "caution";
    bottomLine = "If you proceed, treat this as money you could lose: the token has both control or ownership concerns and a weaker market signal.";
  } else if (activeAuthority) {
    verdict = "Important control risks identified";
    tone = "control";
    bottomLine = "The market may be active, but an authority can change how the token behaves. Treat that control as a material risk.";
  } else if (otherConcern) {
    verdict = "High risk — proceed with caution";
    tone = "caution";
    bottomLine = "Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.";
  } else {
    verdict = "No major concerns found";
    tone = "clear";
    bottomLine = "No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.";
  }

  const why = [];
  const addWhy = (text) => {
    if (text && !why.includes(text)) why.push(text);
  };
  const reserveReason = extremelyLowReserve || lowReserve ? conciseConsumerReason(reserves, poolSummary) : "";
  const concentrationReason = concentration && concentration.status === "concern"
    ? conciseConsumerReason(concentration, poolSummary)
    : "";
  if (severeRestriction) addWhy(conciseConsumerReason(restrictions, poolSummary));
  if (noRecentActivity) addWhy(conciseConsumerReason(activity, poolSummary));
  else if (noRecordedSales) addWhy(conciseConsumerReason(activity, poolSummary));
  if (reserveReason && concentrationReason) addWhy(combineConsumerReasons(reserveReason, concentrationReason));
  else if (reserveReason) addWhy(reserveReason);
  else if (concentrationReason) addWhy(concentrationReason);
  if (developer && developer.status === "concern") addWhy(conciseConsumerReason(developer, poolSummary));
  if (freeze && freeze.status === "concern") addWhy(conciseConsumerReason(freeze, poolSummary));
  if (mint && mint.status === "concern") addWhy(conciseConsumerReason(mint, poolSummary));
  if (materialUnknowns && !why.length) addWhy("Important checks were not verified, including whether this token can be sold freely.");
  if (!why.length) addWhy(activeMarket ? conciseConsumerReason(activity, poolSummary) : "No major concern was identified in the available checks.");

  let moneyConsequence = "No major obstacle to buying or selling was found in the available checks.";
  if (severeRestriction) moneyConsequence = "Selling could be blocked entirely, leaving your money trapped.";
  else if (noRecentActivity) moneyConsequence = "With no recent market activity, you may not find a buyer when you need to sell.";
  else if (extremelyLowReserve) moneyConsequence = "Even a small investment could be difficult to sell. You may struggle to get your money back.";
  else if (lowReserve) moneyConsequence = "A sale could move the price against you. Getting your initial money back could be difficult.";
  else if (concentration && concentration.status === "concern") moneyConsequence = "A sudden fall could leave you unable to recover what you put in.";
  else if (freeze && freeze.status === "concern") moneyConsequence = "Someone with control over the token could freeze your tokens, preventing you from transferring or selling.";
  else if (mint && mint.status === "concern") moneyConsequence = "More tokens can be created, which could reduce your share of the supply and put pressure on its value.";
  else if (developer && developer.status === "concern") moneyConsequence = "If that address sells a large amount, the price could fall quickly.";
  else if (noRecordedSales) moneyConsequence = "With no recent sales, you may struggle to find a buyer when you need to exit.";
  else if (activeMarket) moneyConsequence = "Recent buying and selling activity shows a working market at the time checked.";

  const reassurance = [];
  if (activeMarket && sells > 0) reassurance.push(`${formatNumber(sells)} token sales were recorded in the last 24 hours.`);
  if (reportedReserve !== null && reportedReserve >= SCREENING_RULES.reportedReserveConcernUsd) reassurance.push(`${formatReadableUsd(reportedReserve)} in trading reserves was reported.`);
  if (mint && mint.status === "clear" && freeze && freeze.status === "clear") reassurance.push("Minting and transfer-freezing authorities are disabled.");
  if (concentration && concentration.status === "context") reassurance.push(concentration.summary);

  const unanswered = unknowns.map((finding) => finding.summary);
  if (endpointStatus && (endpointStatus.info !== "ok" || endpointStatus.data !== "ok")) {
    unanswered.unshift("Some token data was unavailable when this report was generated.");
  }
  return {
    verdict,
    tone,
    status: tone === "clear" ? "context" : tone === "unknown" ? "unknown" : "concern",
    why: why.slice(0, 2),
    moneyConsequence,
    reassurance: reassurance.slice(0, 3),
    unanswered: [...new Set(unanswered)].slice(0, 4),
    bottomLine,
  };
}

function makeReport({ address, info, data, checkedAt, checkAgainUrl, isFictional = false }) {
  const infoData = info && info.payload && info.payload.data;
  const dataData = data && data.payload && data.payload.data;
  const infoAttributes = (infoData && infoData.attributes) || {};
  const dataAttributes = (dataData && dataData.attributes) || {};
  const infoFreshness = getFreshness(infoAttributes, checkedAt);
  const dataFreshness = getFreshness(dataAttributes, checkedAt);
  const holders = infoAttributes.holders;
  const topTen = getTopTen(holders);
  const holderCount = getHolderCount(holders);
  const pools = getIncludedPools(data && data.payload);
  const poolSummary = getPoolTradingSummary(pools, address);
  const tokenReserve = numberValue(firstValue(dataAttributes.total_reserve_in_usd, dataAttributes.reserve_in_usd));
  const reportedReserve = tokenReserve !== null ? tokenReserve : poolSummary.reserve;
  const reserveLabel = tokenReserve !== null ? "CoinGecko total token reserve" : "Largest returned pool reserve";
  const reserveField = tokenReserve !== null ? "data.attributes.total_reserve_in_usd" : "included[].attributes.reserve_in_usd";
  const tokenName = firstValue(infoAttributes.name, dataAttributes.name, "Unknown token");
  const tokenSymbol = firstValue(infoAttributes.symbol, dataAttributes.symbol, "");
  const tokenImageCandidate = firstValue(infoAttributes.image, infoAttributes.image_url, infoAttributes.logo, dataAttributes.image, dataAttributes.image_url, dataAttributes.logo);
  const tokenImage = typeof tokenImageCandidate === "string" && /^https?:\/\//i.test(tokenImageCandidate) ? tokenImageCandidate : null;
  const tokenPrice = numberValue(firstValue(dataAttributes.price_usd, infoAttributes.price_usd));
  const supplyDenominator = getSupplyDenominator(dataAttributes, infoAttributes);
  const holderMarked = deriveMarkedHolding(topTen, supplyDenominator, tokenPrice);
  const mintAuthority = infoAttributes.mint_authority;
  const freezeAuthority = infoAttributes.freeze_authority;
  const developerHolding = infoAttributes.developer_holding_percentage;
  const developerAddress = infoAttributes.developer_address;
  const developerMarked = deriveMarkedHolding(developerHolding, supplyDenominator, tokenPrice);
  const honeypot = infoAttributes.is_honeypot;
  const commonLimitations = "This is evidence reported by CoinGecko, not a guarantee about what a token creator or market will do next.";
  const sourceInfo = sourceFor("info");
  const sourceData = sourceFor("data");

  const mintFinding = !hasValue(mintAuthority)
    ? unknownFinding({
        id: "mint-authority",
        title: "We could not confirm whether more tokens can be created.",
        summary: "CoinGecko did not report whether more tokens can be created.",
        check: "Active mint authority",
        field: "data.attributes.mint_authority",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: commonLimitations,
        docsUrl: COINGECKO_INFO_DOCS,
      })
    : String(mintAuthority).toLowerCase() === "yes"
      ? makeFinding({
          id: "mint-authority",
          status: "concern",
          title: "Someone may be able to create more tokens.",
          summary: "An active mint authority could create more tokens and reduce each token's share.",
          technical: makeTechnical({
            check: "Active mint authority",
            value: mintAuthority,
            field: "data.attributes.mint_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that a mint authority is active.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
            classificationBasis: "CoinGecko-reported security indicator; active authority is surfaced as a concern",
          }),
        })
      : makeFinding({
          id: "mint-authority",
          status: "clear",
          title: "CoinGecko reports no active control to create more tokens.",
          summary: "The mint authority is disabled.",
          technical: makeTechnical({
            check: "Active mint authority",
            value: mintAuthority,
            field: "data.attributes.mint_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that the mint authority is disabled.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
            classificationBasis: "CoinGecko-reported security indicator",
          }),
        });

  const freezeFinding = !hasValue(freezeAuthority)
    ? unknownFinding({
        id: "freeze-authority",
        title: "We could not confirm whether transfers can be frozen.",
        summary: "CoinGecko did not report whether transfers can be frozen.",
        check: "Active freeze authority",
        field: "data.attributes.freeze_authority",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: commonLimitations,
        docsUrl: COINGECKO_INFO_DOCS,
      })
    : String(freezeAuthority).toLowerCase() === "yes"
      ? makeFinding({
          id: "freeze-authority",
          status: "concern",
          title: "Someone may be able to freeze token transfers.",
          summary: "An active freeze authority could stop you from moving or selling these tokens.",
          technical: makeTechnical({
            check: "Active freeze authority",
            value: freezeAuthority,
            field: "data.attributes.freeze_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that a freeze authority is active.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
            classificationBasis: "CoinGecko-reported security indicator; active authority is surfaced as a concern",
          }),
        })
      : makeFinding({
          id: "freeze-authority",
          status: "clear",
          title: "CoinGecko reports no active transfer-freezing control.",
          summary: "The freeze authority is disabled.",
          technical: makeTechnical({
            check: "Active freeze authority",
            value: freezeAuthority,
            field: "data.attributes.freeze_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that the freeze authority is disabled.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
            classificationBasis: "CoinGecko-reported security indicator",
          }),
        });

  const topTenNumber = numberValue(topTen);
  const holderCountNumber = numberValue(holderCount);
  const concentrationConcern = topTenNumber !== null && topTenNumber > SCREENING_RULES.topTenConcentrationConcernPct;
  const concentrationHeightened = topTenNumber !== null && topTenNumber > SCREENING_RULES.topTenConcentrationHeightenedPct;
  const holderBaseConcern = holderCountNumber !== null && holderCountNumber < SCREENING_RULES.holderCountConcern;
  const holderBaseHeightened = holderCountNumber !== null && holderCountNumber < SCREENING_RULES.holderCountHeightened;
  const concentrationDataAvailable = topTenNumber !== null || holderCountNumber !== null;
  const activeMarketEvidence = [poolSummary.sells, poolSummary.buys, poolSummary.volumeUsd]
    .concat(numberValue(dataAttributes.volume_usd && dataAttributes.volume_usd.h24))
    .some((value) => value !== null && value > 0);
  const concentrationHasContext = topTenNumber !== null
    && topTenNumber > SCREENING_RULES.topTenConcentrationConcernPct
    && topTenNumber <= SCREENING_RULES.topTenConcentrationHeightenedPct
    && holderCountNumber !== null
    && holderCountNumber >= SCREENING_RULES.holderCountConcern
    && reportedReserve !== null
    && reportedReserve >= SCREENING_RULES.reportedReserveConcernUsd
    && activeMarketEvidence;
  const concentrationFinding = !concentrationDataAvailable
    ? unknownFinding({
        id: "holder-concentration",
        title: "We could not see how much of the supply is held by the top 10 wallets.",
        summary: "CoinGecko did not report the top-10 wallet share.",
        check: "Top-10 holder concentration",
        field: "data.attributes.holders.distribution_percentage.top_10",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: "The top-10 figure can include exchanges, liquidity pools, burn addresses, or other grouped wallets. It shows concentration, not intent.",
        docsUrl: COINGECKO_INFO_DOCS,
        supporting: [{ label: "Holder count", value: formatNumber(holderCount) }],
      })
    : makeFinding({
        id: "holder-concentration",
        status: concentrationHasContext ? "context" : concentrationConcern || holderBaseConcern ? "concern" : topTenNumber === null ? "unknown" : "context",
        title: holderBaseConcern && concentrationConcern
          ? `Only ${formatNumber(holderCount)} holders are reported, and the top 10 hold ${formatPercent(topTen)} of the supply.`
          : holderBaseConcern
            ? `Only ${formatNumber(holderCount)} holders are reported${topTenNumber === null ? "; top-10 concentration was not reported." : "."}`
            : topTenNumber === null
              ? `${formatNumber(holderCount)} holders are reported; top-10 concentration was not reported.`
            : `The top 10 wallets hold about ${formatPercent(topTen)} of the supply.`,
        summary: holderBaseConcern && concentrationConcern
          ? `CoinGecko reports only ${formatHolderCount(holderCount)}, with the 10 largest wallet groups holding ${formatPercent(topTen)} of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.`
          : holderBaseConcern
            ? `CoinGecko reports only ${formatHolderCount(holderCount)}. That is limited evidence of broad ownership; the count does not identify separate people or common control.`
            : topTenNumber === null
              ? `CoinGecko reports ${formatNumber(holderCount)} holders, but did not report the top-10 share. The available holder count is not enough to identify concentration or common control.`
            : holderMarked
              ? `The 10 largest wallet groups hold ${markedHoldingSentence(holderMarked)}. If one of these large owners sells, the price could fall quickly.`
              : "CoinGecko did not report enough supply or price data to estimate the top-10 group's token quantity and estimated dollar value.",
        technical: makeTechnical({
          check: "Top-10 holder concentration",
          value: topTen,
          field: "data.attributes.holders.distribution_percentage.top_10",
          source: sourceInfo,
          freshness: infoFreshness,
          interpretation: `CoinGecko reports the percentage of supply held by the ten largest wallet groups it counted. BeforeYouBuy reviews above ${SCREENING_RULES.topTenConcentrationConcernPct}% as a concentration signal and treats above ${SCREENING_RULES.topTenConcentrationHeightenedPct}% as heightened; a 50–80% signal can remain context when the reported holder base is broad, reported reserves are substantial, and recent market activity is present. It also flags below ${SCREENING_RULES.holderCountConcern} reported holders as a concern and below ${SCREENING_RULES.holderCountHeightened} as heightened. These are screening heuristics, not proof of common control or fraud.`,
          limitations: "The top-10 figure can include exchanges, liquidity pools, burn addresses, or other grouped wallets. It shows concentration, not intent. A small reported holder count also does not prove that the wallets belong to separate people.",
          docsUrl: COINGECKO_INFO_DOCS,
          supporting: [
            { label: "Holder count", value: formatNumber(holderCount) },
            { label: "Supply denominator", value: supplyDenominator ? `${formatExactTokenQuantity(supplyDenominator.value)} tokens (${supplyDenominator.field})` : "Not reported" },
            { label: "Current token price", value: formatExactUsd(tokenPrice) },
            { label: "Estimated top-10 token quantity", value: holderMarked ? formatExactTokenQuantity(holderMarked.tokenQuantity) : "Not available" },
            { label: "Estimated top-10 dollar value", value: holderMarked && holderMarked.markedValueUsd !== null ? formatExactUsd(holderMarked.markedValueUsd) : "Not available" },
            { label: "Returned token reserve", value: reportedReserve === null ? "Not reported" : formatExactUsd(reportedReserve) },
          ],
          classificationBasis: "BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict",
        }),
        concernLevel: concentrationHeightened || holderBaseHeightened ? "heightened" : null,
        resultDetail: markedHoldingDetail(holderMarked, true),
      });

  const developerNumber = numberValue(developerHolding);
  const developerFinding = developerNumber === null || !hasValue(developerAddress)
    ? unknownFinding({
        id: "developer-holdings",
        title: "We could not confirm how much is held by a known developer address.",
        summary: "CoinGecko did not report a usable percentage for its identified developer address.",
        check: "Developer-linked holdings",
        field: "data.attributes.developer_holding_percentage",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: "This is only about the developer address CoinGecko identifies. It cannot identify every wallet controlled by a team or connected person.",
        docsUrl: COINGECKO_INFO_DOCS,
        value: hasValue(developerHolding) ? developerHolding : null,
        supporting: [{ label: "Developer address", value: developerAddress ? shortAddress(developerAddress) : "Not reported" }],
      })
    : makeFinding({
          id: "developer-holdings",
          status: developerNumber >= SCREENING_RULES.developerHoldingConcernPct
            ? "concern"
            : developerNumber > 0
              ? "context"
              : "clear",
          concernLevel: developerNumber >= SCREENING_RULES.developerHoldingHeightenedPct ? "heightened" : null,
          title: developerNumber >= SCREENING_RULES.developerHoldingConcernPct
            ? `A known developer-linked address holds about ${formatPercent(developerNumber)} of the supply.`
            : developerNumber > 0
              ? `CoinGecko reports ${formatPercent(developerNumber)} held by its known developer-linked address.`
              : "No balance was found for the identified developer-linked address.",
          summary: developerNumber >= SCREENING_RULES.developerHoldingConcernPct
            ? developerMarked
              ? `The identified address holds ${markedHoldingSentence(developerMarked)}. If that address sells, the price could fall quickly.`
              : "CoinGecko reported a percentage for the identified developer-linked address, but not enough supply or price data to estimate its quantity and estimated dollar value."
            : developerNumber > 0
              ? developerMarked
                ? `The identified address holds ${markedHoldingSentence(developerMarked)}. This is below the ${SCREENING_RULES.developerHoldingConcernPct}% screening level, but other wallets or developer connections may not be included.`
                : `CoinGecko reported ${formatPercent(developerNumber)} for the identified developer-linked address, but not enough supply or price data to estimate its quantity and dollar value.`
              : developerMarked
                ? `The identified address holds ${markedHoldingSentence(developerMarked)}. Other wallets or developer connections may not be included.`
                : "No balance was found for the identified developer-linked address. Other wallets or developer connections may not be included.",
          technical: makeTechnical({
            check: "Developer-linked holdings",
            value: developerHolding,
            field: "data.attributes.developer_holding_percentage",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: `CoinGecko reports the percentage held by the developer-linked address it identified. BeforeYouBuy flags ${SCREENING_RULES.developerHoldingConcernPct}% or more as a concern and ${SCREENING_RULES.developerHoldingHeightenedPct}% or more as heightened; these are screening heuristics, not proof of intent or fraud.`,
            limitations: "This is only about the developer address CoinGecko identifies. It cannot identify every wallet controlled by a team or connected person.",
            docsUrl: COINGECKO_INFO_DOCS,
            supporting: [
              { label: "Developer address", value: developerAddress ? shortAddress(developerAddress) : "Not reported" },
              { label: "Supply denominator", value: supplyDenominator ? `${formatExactTokenQuantity(supplyDenominator.value)} tokens (${supplyDenominator.field})` : "Not reported" },
              { label: "Current token price", value: formatExactUsd(tokenPrice) },
              { label: "Estimated token quantity", value: developerMarked ? formatExactTokenQuantity(developerMarked.tokenQuantity) : "Not available" },
              { label: "Estimated dollar value", value: developerMarked && developerMarked.markedValueUsd !== null ? formatExactUsd(developerMarked.markedValueUsd) : "Not available" },
            ],
            classificationBasis: "BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified",
          }),
          resultDetail: markedHoldingDetail(developerMarked),
        });

  const reserveConcern = reportedReserve !== null && reportedReserve < SCREENING_RULES.reportedReserveConcernUsd;
  const reserveHeightened = reportedReserve !== null && reportedReserve < SCREENING_RULES.reportedReserveHeightenedUsd;
  const reserveFinding = reportedReserve === null
    ? unknownFinding({
        id: "pool-reserves",
        title: "We could not see a reported dollar value for the available trading reserves.",
        summary: "CoinGecko did not report trading reserves.",
        check: "Reported trading pool reserves",
        field: "data.attributes.total_reserve_in_usd / included[].attributes.reserve_in_usd",
        source: sourceData,
        freshness: dataFreshness,
        limitations: "A reserve value is a snapshot, not a promise that you can sell at that price. It may describe only the largest pool returned.",
        docsUrl: COINGECKO_DATA_DOCS,
        supporting: [{ label: "Returned pools", value: formatNumber(poolSummary.poolCount) }],
      })
    : makeFinding({
        id: "pool-reserves",
        status: reserveConcern ? "concern" : "context",
        concernLevel: reserveHeightened ? "heightened" : null,
        title: reserveConcern
          ? `Only ${formatReadableUsd(reportedReserve)} in reported trading reserves.`
          : `${reserveLabel}: ${formatUsd(reportedReserve)}.`,
        summary: reserveConcern
          ? reserveHeightened && reportedReserve < 1
            ? `Less than $1 in reported trading reserves. You could struggle to sell even a small investment and get your money back.`
            : `Only ${formatReadableUsd(reportedReserve)} in reported trading reserves across ${formatNumber(poolSummary.poolCount)} returned pool${poolSummary.poolCount === 1 ? "" : "s"}. You could struggle to sell even a small investment and get your money back.`
          : `Trading reserves total ${formatReadableUsd(reportedReserve)} across ${formatNumber(poolSummary.poolCount)} returned pool${poolSummary.poolCount === 1 ? "" : "s"}. The displayed price may not be available for a sale.`,
        technical: makeTechnical({
          check: "Reported trading pool reserves",
          value: reportedReserve,
          field: reserveField,
          source: sourceData,
          freshness: dataFreshness,
          interpretation: `CoinGecko reports ${formatUsd(reportedReserve)} in ${tokenReserve !== null ? "total token-side reserves" : "the largest returned pool"}. BeforeYouBuy flags below ${formatExactUsd(SCREENING_RULES.reportedReserveConcernUsd)} as a concern and below ${formatExactUsd(SCREENING_RULES.reportedReserveHeightenedUsd)} as heightened; these are screening heuristics, not a universal liquidity, fraud or sellability standard.`,
          limitations: "A reserve value is a snapshot, not a promise that you can sell at that price. It may describe only the largest pool returned and is not cash available for withdrawal or guaranteed sale proceeds.",
          docsUrl: COINGECKO_DATA_DOCS,
          supporting: [
            { label: "Returned pools", value: formatNumber(poolSummary.poolCount) },
            { label: "Pool used", value: poolSummary.reservePool || "Not reported" },
            { label: "Top-10 estimated dollar value", value: holderMarked && holderMarked.markedValueUsd !== null ? formatExactUsd(holderMarked.markedValueUsd) : "Not available" },
            { label: "Reserve comparison", value: holderMarked && holderMarked.markedValueUsd !== null && reportedReserve > 0 ? `Top-10 estimated dollar value is ${(holderMarked.markedValueUsd / reportedReserve).toFixed(1)}x the token reserve` : "Not available" },
          ],
          classificationBasis: "BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount",
        }),
        resultDetail: `${formatNumber(poolSummary.poolCount)} returned pool${poolSummary.poolCount === 1 ? "" : "s"} · token-side reserve`,
      });

  const activityVolume = poolSummary.volumeUsd !== null
    ? poolSummary.volumeUsd
    : numberValue(dataAttributes.volume_usd && dataAttributes.volume_usd.h24);
  const sellFinding = poolSummary.sells === null
    ? unknownFinding({
        id: "recent-selling",
        title: "We could not confirm recent recorded selling activity.",
        summary: "CoinGecko did not provide enough pool activity to confirm recent sales.",
        check: "Recent recorded selling activity",
        field: "included[].attributes.transactions.h24.sells",
        source: sourceData,
        freshness: dataFreshness,
        limitations: "These are recorded trades in the returned pools, not a guarantee that your sale will execute or receive a fair price.",
        docsUrl: COINGECKO_DATA_DOCS,
        supporting: [{ label: "Returned pools", value: formatNumber(poolSummary.poolCount) }],
      })
    : makeFinding({
        id: "recent-selling",
        status: poolSummary.sells === 0 ? "concern" : "context",
        concernLevel: poolSummary.sells === 0 && poolSummary.buys === 0 && activityVolume === 0 ? "heightened" : null,
        title: poolSummary.sells === 0
          ? poolSummary.buys === 0 && activityVolume === 0
            ? "No purchases, sales or trading volume were recorded in the last 24 hours."
            : "No token sales were recorded in the last 24 hours."
          : `${formatNumber(poolSummary.sells)} token sales were recorded in the last 24 hours.`,
        summary: poolSummary.sells === 0
          ? poolSummary.buys === 0 && activityVolume === 0
            ? "There is no recent market activity showing that buyers and sellers can exchange this token. You may struggle to sell and get your money back."
            : `CoinGecko recorded ${formatNumber(poolSummary.buys)} buys but no token sales in the returned pools over 24 hours. That may make selling difficult.`
          : `CoinGecko recorded ${formatNumber(poolSummary.sells)} sales, ${formatNumber(poolSummary.buys)} buys and ${formatReadableUsd(activityVolume)} in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.`,
        technical: makeTechnical({
          check: "Recent recorded selling activity",
          value: poolSummary.sells,
          field: "included[].attributes.transactions.h24.sells",
          source: sourceData,
          freshness: dataFreshness,
          interpretation: "The counts are oriented to the token being checked and summed across the returned top pools. Volume is the sum of the returned pool-level 24-hour volume fields when available.",
          limitations: "Seller counts are pool-level counts and may include the same wallet in more than one pool. These are recorded trades, not a guarantee that your sale will execute or receive a fair price.",
          docsUrl: COINGECKO_DATA_DOCS,
          classificationBasis: "CoinGecko-reported market activity; recorded sales are not proof of future sellability",
          supporting: [
            { label: "Recorded token buys", value: formatNumber(poolSummary.buys) },
            { label: "Sellers reported across pools", value: formatNumber(poolSummary.sellers) },
            { label: "24h volume across returned pools", value: formatExactUsd(activityVolume) },
            { label: "CoinGecko token-wide 24h volume", value: formatExactUsd(dataAttributes.volume_usd && dataAttributes.volume_usd.h24) },
          ],
        }),
        resultDetail: `${formatNumber(poolSummary.buys)} buys · ${formatNumber(poolSummary.sellers)} sellers reported · ${formatReadableUsd(activityVolume)} volume`,
      });

  const restrictionValue = hasValue(honeypot) ? String(honeypot).toLowerCase() : null;
  const restrictionsFinding = !restrictionValue || restrictionValue === "unknown"
    ? unknownFinding({
        id: "selling-restrictions",
        title: "We could not confirm whether the token has selling restrictions.",
        summary: "CoinGecko did not verify whether selling is restricted.",
        check: "Possible selling restrictions",
        field: "data.attributes.is_honeypot",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: "CoinGecko's value is an automated indicator, not a guarantee of sellability. This MVP does not claim to prove a honeypot or a successful future sale.",
        docsUrl: COINGECKO_INFO_DOCS,
        value: hasValue(honeypot) ? honeypot : null,
      })
    : restrictionValue === "yes"
      ? makeFinding({
          id: "selling-restrictions",
          status: "concern",
          title: "CoinGecko reports a possible restriction on selling.",
          summary: "CoinGecko flagged a possible selling restriction. A sale could fail.",
          technical: makeTechnical({
            check: "Possible selling restrictions",
            value: honeypot,
            field: "data.attributes.is_honeypot",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports a positive automated honeypot indicator.",
            limitations: "CoinGecko's value is an automated indicator, not a guarantee of sellability. This MVP does not claim to prove a honeypot or a successful future sale.",
            docsUrl: COINGECKO_INFO_DOCS,
            classificationBasis: "CoinGecko-reported security indicator; positive indicator is surfaced as a heightened concern",
          }),
          concernLevel: "heightened",
        })
      : makeFinding({
          id: "selling-restrictions",
          status: "clear",
          title: "CoinGecko did not report a selling restriction in this check.",
          summary: "CoinGecko did not flag a selling restriction in this check.",
          technical: makeTechnical({
            check: "Possible selling restrictions",
            value: honeypot,
            field: "data.attributes.is_honeypot",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports a negative automated honeypot indicator.",
            limitations: "CoinGecko's value is an automated indicator, not a guarantee of sellability. This MVP does not claim to prove a honeypot or a successful future sale.",
            docsUrl: COINGECKO_INFO_DOCS,
            classificationBasis: "CoinGecko-reported security indicator",
          }),
        });

  const sections = [
    {
      id: "getting-money-back",
      title: "Could I struggle to get my money back?",
      intro: "Selling depends on other people trading with you, the amount available in the pool, and whether the token lets transfers happen.",
      findings: sortFindings([reserveFinding, sellFinding, restrictionsFinding]),
    },
    {
      id: "sudden-price-loss",
      title: "Could my money lose value suddenly?",
      intro: "A token can fall quickly when supply is concentrated or when a large holder sells. These findings show exposure, not intent.",
      findings: sortFindings([concentrationFinding, developerFinding, mintFinding]),
    },
    {
      id: "control-over-tokens",
      title: "Could someone control my tokens?",
      intro: "Some token settings can let an authority stop transfers. We show when CoinGecko confirms, does not confirm, or does not report that control.",
      findings: sortFindings([freezeFinding]),
    },
  ];

  const allFindings = sections.flatMap((section) => section.findings);
  allFindings.forEach((finding) => {
    const presentation = FINDING_PRESENTATION[finding.id] || {};
    finding.question = presentation.question || finding.title;
    finding.technicalLabel = presentation.technicalLabel || finding.technical && finding.technical.check || "Technical check";
    finding.result = findingResult(finding);
  });
  const concerns = allFindings.filter((finding) => finding.status === "concern");
  const unknowns = allFindings.filter((finding) => finding.status === "unknown");
  const counts = allFindings.reduce((summary, finding) => {
    summary[finding.status] = (summary[finding.status] || 0) + 1;
    return summary;
  }, { concern: 0, clear: 0, context: 0, unknown: 0 });
  const endpointStatus = {
    info: info ? info.status : "unknown",
    data: data ? data.status : "unknown",
  };
  const assessment = buildConsumerAssessment({ findings: allFindings, reportedReserve, poolSummary, activityVolume, endpointStatus });
  const lead = {
    status: assessment.status,
    tone: assessment.tone,
    label: "Bottom line",
    title: assessment.verdict,
    summary: assessment.why.join(" "),
    interpretation: assessment.moneyConsequence,
    why: assessment.why,
    moneyConsequence: assessment.moneyConsequence,
    reassurance: assessment.reassurance,
    unanswered: assessment.unanswered,
    bottomLine: assessment.bottomLine,
  };

  return {
    schemaVersion: 1,
    isFictional,
    token: {
      address,
      name: tokenName,
      symbol: tokenSymbol,
      ...(tokenImage ? { imageUrl: tokenImage } : {}),
    },
    educationalNote: educationalContextForAddress(address),
    checkedAt,
    checkAgainUrl,
    source: {
      name: "CoinGecko",
      attributionUrl: COINGECKO_ATTRIBUTION,
      infoDocsUrl: COINGECKO_INFO_DOCS,
      dataDocsUrl: COINGECKO_DATA_DOCS,
    },
    endpointStatus,
    partial: endpointStatus.info !== "ok" || endpointStatus.data !== "ok",
    assessment,
    lead,
    counts,
    sections,
    nextSteps: [assessment.bottomLine],
    limitations: [],
    disclaimer: "This report reflects available data at the time checked. It does not guarantee safety, future value or that you can sell.",
  };
}

function replaceFictionalLanguage(value) {
  if (typeof value !== "string") return value;
  return value
    .replaceAll("CoinGecko-reported", "reported")
    .replaceAll("CoinGecko did not", "The example data did not")
    .replaceAll("CoinGecko flagged", "The example data flagged")
    .replaceAll("CoinGecko reports", "The example data reports")
    .replaceAll("CoinGecko reported", "The example data reported")
    .replaceAll("CoinGecko recorded", "The example data recorded")
    .replaceAll("CoinGecko's", "The example data's")
    .replaceAll("CoinGecko data", "example data")
    .replaceAll("CoinGecko returned", "The example data returned")
    .replaceAll("CoinGecko", "the example data")
    .replaceAll("not a the example data verdict", "not a provider verdict");
}

function fictionalizeReport(report) {
  const fictionalReport = JSON.parse(JSON.stringify(report));
  const transformFinding = (finding) => {
    finding.title = replaceFictionalLanguage(finding.title);
    finding.summary = replaceFictionalLanguage(finding.summary);
    const technical = finding.technical || {};
    technical.source = "Simulated example data";
    technical.interpretation = replaceFictionalLanguage(technical.interpretation);
    technical.limitations = replaceFictionalLanguage(technical.limitations);
    technical.classificationBasis = replaceFictionalLanguage(technical.classificationBasis);
    finding.technical = technical;
  };
  fictionalReport.lead.summary = replaceFictionalLanguage(fictionalReport.lead.summary);
  fictionalReport.lead.interpretation = replaceFictionalLanguage(fictionalReport.lead.interpretation);
  fictionalReport.lead.why = (fictionalReport.lead.why || []).map(replaceFictionalLanguage);
  fictionalReport.lead.moneyConsequence = replaceFictionalLanguage(fictionalReport.lead.moneyConsequence);
  fictionalReport.lead.reassurance = (fictionalReport.lead.reassurance || []).map(replaceFictionalLanguage);
  fictionalReport.lead.unanswered = (fictionalReport.lead.unanswered || []).map(replaceFictionalLanguage);
  fictionalReport.lead.bottomLine = replaceFictionalLanguage(fictionalReport.lead.bottomLine);
  fictionalReport.assessment = {
    ...fictionalReport.assessment,
    why: (fictionalReport.assessment && fictionalReport.assessment.why || []).map(replaceFictionalLanguage),
    moneyConsequence: replaceFictionalLanguage(fictionalReport.assessment && fictionalReport.assessment.moneyConsequence),
    reassurance: (fictionalReport.assessment && fictionalReport.assessment.reassurance || []).map(replaceFictionalLanguage),
    unanswered: (fictionalReport.assessment && fictionalReport.assessment.unanswered || []).map(replaceFictionalLanguage),
    bottomLine: replaceFictionalLanguage(fictionalReport.assessment && fictionalReport.assessment.bottomLine),
  };
  fictionalReport.sections.forEach((section) => section.findings.forEach(transformFinding));
  fictionalReport.nextSteps = [fictionalReport.lead.bottomLine];
  fictionalReport.limitations = [];
  fictionalReport.source = {
    ...fictionalReport.source,
    name: "Simulated example data",
  };
  return fictionalReport;
}

function makeBlueberrySampleReport(checkedAt = nowIso()) {
  return fictionalizeReport(makeReport({
    address: BLUEBERRY_ADDRESS,
    info: BLUEBERRY_INFO,
    data: BLUEBERRY_DATA,
    checkedAt,
    checkAgainUrl: "/sample-report.html",
    isFictional: true,
  }));
}

async function fetchCoinGecko(path, apiKey) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`${COINGECKO_BASE_URL}${path}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-cg-pro-api-key": apiKey,
      },
      signal: controller.signal,
    });
    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
    if (response.ok) {
      return { status: payload && payload.data ? "ok" : "empty", payload };
    }
    if (response.status === 404) return { status: "not_found", httpStatus: 404 };
    if (response.status === 429) return { status: "rate_limit", httpStatus: 429 };
    if (response.status === 401 || response.status === 403) return { status: "auth_error", httpStatus: response.status };
    return { status: "temporary", httpStatus: response.status };
  } catch (error) {
    return { status: error && error.name === "AbortError" ? "timeout" : "temporary" };
  } finally {
    clearTimeout(timer);
  }
}

function getClientIp(req) {
  const forwarded = req.headers && (req.headers["x-forwarded-for"] || req.headers["X-Forwarded-For"]);
  return String(forwarded || req.socket && req.socket.remoteAddress || "unknown").split(",")[0].trim();
}

function consumeRateLimit(req) {
  const now = Date.now();
  const ip = getClientIp(req);
  const previous = requestLog.get(ip) || [];
  const recent = previous.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    requestLog.set(ip, recent);
    return false;
  }
  recent.push(now);
  requestLog.set(ip, recent);
  if (requestLog.size > 5000) requestLog.clear();
  return true;
}

function cachedReport(address) {
  const item = cache.get(address);
  if (!item || Date.now() - item.createdAt > CACHE_TTL_MS) {
    cache.delete(address);
    return null;
  }
  return item.report;
}

function getQuery(req) {
  if (req.query) return req.query;
  try {
    const url = new URL(req.url || "/", "http://localhost");
    return Object.fromEntries(url.searchParams.entries());
  } catch {
    return {};
  }
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (!req.body || typeof req.body !== "string") return {};
  try {
    return JSON.parse(req.body);
  } catch {
    return {};
  }
}

function getPublicUrl(req, address) {
  const headers = req.headers || {};
  const host = headers.host || headers.Host || "localhost:3000";
  const protocol = headers["x-forwarded-proto"] || "https";
  return `${protocol}://${host}/?address=${encodeURIComponent(address)}`;
}

function sendJson(res, status, body, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  Object.entries(headers).forEach(([key, value]) => res.setHeader(key, value));
  res.end(JSON.stringify(body));
}

function errorMessage(code) {
  return {
    empty: "Paste the token address first so we know what to check.",
    invalid: "That doesn't look like a Solana token address. Ask the person recommending the token to send you its address again.",
    not_found: "I couldn't find enough information about this token to check its risks. That doesn't mean it's safe.",
    server_config: "The checker is not connected to CoinGecko yet. Please try again later.",
    rate_limit: "Too many checks are happening right now. Please try again in a moment.",
    temporary: "I couldn't complete the check right now. Please try again.",
  }[code] || "We could not complete this check. Please try again in a moment.";
}

function reportError(res, status, code, extra = {}) {
  sendJson(res, status, { error: { code, message: errorMessage(code), ...extra } }, { "Cache-Control": "no-store" });
}

function statusFromSettled(result) {
  if (result.status === "fulfilled") return result.value;
  return { status: "temporary" };
}

function trimPdfText(value, max = 180) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}...` : text;
}

function wrapText(text, maxChars) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function addPdfLink(page, document, text, x, y, width, height, url) {
  if (!url) return;
  const annotation = document.context.register(
    document.context.obj({
      Type: "Annot",
      Subtype: "Link",
      Rect: [x, y, x + width, y + height],
      Border: [0, 0, 0],
      A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
    }),
  );
  let annotations = page.node.lookupMaybe(PDFName.of("Annots"), PDFArray);
  if (!annotations) {
    annotations = PDFArray.withContext(document.context);
    page.node.set(PDFName.of("Annots"), annotations);
  }
  annotations.push(annotation);
}

function flattenReportFindings(report) {
  const priority = { heightened: 0, concern: 1, unknown: 2, context: 3, clear: 4 };
  return (report.sections || [])
    .flatMap((section) => section.findings || [])
    .sort((left, right) => {
      const leftRank = left.concernLevel || left.status;
      const rightRank = right.concernLevel || right.status;
      const statusDifference = (priority[leftRank] ?? 3) - (priority[rightRank] ?? 3);
      if (statusDifference) return statusDifference;
      return FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
    });
}

function reportHeadlineForFindings(report, findings) {
  const completed = findings.filter((finding) => finding.status !== "unknown").length;
  const summary = report.lead && report.lead.summary ? report.lead.summary : "CoinGecko returned the available findings for this token.";
  return {
    title: report.lead && report.lead.title ? report.lead.title : `${completed} of ${findings.length} checks complete.`,
    why: Array.isArray(report.lead && report.lead.why) && report.lead.why.length ? report.lead.why.slice(0, 2) : [summary],
    moneyConsequence: report.lead && (report.lead.moneyConsequence || report.lead.interpretation)
      ? report.lead.moneyConsequence || report.lead.interpretation
      : "The available checks do not establish that this token is safe or sellable.",
  };
}

async function createPdf(report) {
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const serif = await document.embedFont(StandardFonts.TimesRoman);
  const serifBold = await document.embedFont(StandardFonts.TimesRomanBold);
  const pages = [];
  const width = 612;
  const height = 792;
  const margin = 48;
  const bottom = 52;
  const contentWidth = width - margin * 2;
  const colors = {
    ink: rgb(0.078, 0.141, 0.227),
    soft: rgb(0.325, 0.384, 0.463),
    green: rgb(0.114, 0.463, 0.376),
    amber: rgb(0.55, 0.39, 0.0),
    signal: rgb(0.949, 0.784, 0.294),
    line: rgb(0.847, 0.871, 0.859),
    paper: rgb(0.984, 0.969, 0.933),
    cream: rgb(0.996, 0.973, 0.914),
    rust: rgb(0.710, 0.353, 0.251),
    rustSoft: rgb(0.98, 0.90, 0.86),
    greenSoft: rgb(0.875, 0.949, 0.914),
    amberSoft: rgb(1, 0.969, 0.85),
    unknownSoft: rgb(0.93, 0.941, 0.945),
    blueSoft: rgb(0.91, 0.949, 0.961),
  };
  let page;
  let y;

  const statusColor = (status) => status === "concern" ? colors.rust : status === "clear" ? colors.green : colors.soft;
  const statusFill = (status) => status === "concern" ? colors.rustSoft : status === "clear" ? colors.greenSoft : status === "context" ? colors.paper : colors.unknownSoft;
  const topicFill = {
    "selling-restrictions": rgb(1, 0.941, 0.91),
    "holder-concentration": rgb(1, 0.969, 0.85),
    "pool-reserves": rgb(0.918, 0.953, 0.937),
    "recent-selling": rgb(0.914, 0.941, 0.961),
    "freeze-authority": rgb(0.91, 0.949, 0.957),
    "mint-authority": rgb(1, 0.961, 0.82),
    "developer-holdings": rgb(0.961, 0.933, 0.894),
  };

  const createPage = () => {
    page = document.addPage([width, height]);
    pages.push(page);
    page.drawRectangle({ x: 0, y: 0, width, height, color: colors.cream });
    page.drawLine({ start: { x: margin, y: 35 }, end: { x: width - margin, y: 35 }, thickness: 0.6, color: colors.line });
    page.drawText("BeforeYouBuy - CoinGecko-powered Solana report", { font: regular, size: 7, color: colors.soft, x: margin, y: 22 });
    page.drawText(String(pages.length), { font: regular, size: 7, color: colors.soft, x: width - margin - 8, y: 22 });
    y = height - 48;
  };
  const ensureSpace = (needed) => {
    if (!page || y - needed < bottom) createPage();
  };
  const wrapMeasured = (value, font, size, maxWidth) => {
    const words = String(value || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    const lines = [];
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && font.widthOfTextAtSize(candidate, size) > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
    return lines.length ? lines : [""];
  };
  const drawLines = (lines, options = {}) => {
    const font = options.font || regular;
    const size = options.size || 10;
    const lineHeight = options.lineHeight || size * 1.4;
    for (const line of lines) {
      page.drawText(trimPdfText(line, 240), { font, size, color: options.color || colors.ink, x: options.x ?? margin, y });
      y -= lineHeight;
    }
  };
  const drawText = (value, options = {}) => {
    const font = options.font || regular;
    const size = options.size || 10;
    const lineHeight = options.lineHeight || size * 1.4;
    ensureSpace(lineHeight + (options.after || 0));
    page.drawText(trimPdfText(value, options.maxLength || 240), { font, size, color: options.color || colors.ink, x: options.x ?? margin, y });
    y -= lineHeight + (options.after || 0);
  };
  const drawWrapped = (value, options = {}) => {
    const font = options.font || regular;
    const size = options.size || 10;
    const lineHeight = options.lineHeight || size * 1.4;
    const lines = wrapMeasured(trimPdfText(value, options.maxLength || 720), font, size, options.maxWidth || contentWidth);
    ensureSpace(lines.length * lineHeight + (options.after || 0));
    drawLines(lines, { ...options, font, size, lineHeight });
    y -= options.after || 0;
    return lines.length;
  };
  const sectionLabel = (label) => {
    page.drawText(label, { font: bold, size: 7.5, color: colors.green, x: margin, y });
    y -= 20;
  };
  const rule = () => {
    page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 0.7, color: colors.line });
    y -= 16;
  };
  const line = (x1, y1, x2, y2, color = colors.ink, thickness = 1.4) => {
    page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, color, thickness });
  };
  const drawTopicIcon = (id, x, iconY, size) => {
    const fill = topicFill[id] || colors.paper;
    page.drawRectangle({ x, y: iconY, width: size, height: size, color: fill, borderColor: colors.line, borderWidth: 0.6 });
    const sx = size / 48;
    const px = (value) => x + value * sx;
    const py = (value) => iconY + value * sx;
    const navy = colors.ink;
    if (id === "selling-restrictions") {
      page.drawRectangle({ x: px(11), y: py(8), width: 26 * sx, height: 28 * sx, borderColor: navy, borderWidth: 1.3 });
      page.drawCircle({ x: px(32), y: py(22), size: 5 * sx, color: colors.signal, borderColor: navy, borderWidth: 1.1 });
      line(px(32), py(17), px(32), py(13), navy, 1.1);
    } else if (id === "holder-concentration") {
      page.drawCircle({ x: px(24), y: py(24), size: 15 * sx, borderColor: navy, borderWidth: 1.3 });
      page.drawCircle({ x: px(29), y: py(18), size: 8 * sx, color: colors.signal });
      line(px(24), py(24), px(24), py(9), navy, 1.2);
      line(px(24), py(24), px(38), py(28), navy, 1.2);
    } else if (id === "pool-reserves") {
      page.drawRectangle({ x: px(10), y: py(10), width: 28 * sx, height: 25 * sx, borderColor: navy, borderWidth: 1.3 });
      line(px(11), py(23), px(17), py(21), colors.signal, 2.1);
      line(px(17), py(21), px(23), py(24), colors.signal, 2.1);
      line(px(23), py(24), px(30), py(21), colors.signal, 2.1);
      line(px(30), py(21), px(37), py(23), colors.signal, 2.1);
    } else if (id === "recent-selling") {
      line(px(8), py(17), px(37), py(17), navy, 1.5);
      line(px(31), py(11), px(37), py(17), colors.signal, 1.8);
      line(px(37), py(17), px(31), py(23), colors.signal, 1.8);
      line(px(40), py(31), px(11), py(31), navy, 1.5);
      line(px(17), py(25), px(11), py(31), colors.signal, 1.8);
      line(px(11), py(31), px(17), py(37), colors.signal, 1.8);
    } else if (id === "freeze-authority") {
      page.drawCircle({ x: px(24), y: py(24), size: 15 * sx, color: colors.blueSoft, borderColor: navy, borderWidth: 1.2 });
      line(px(24), py(12), px(24), py(36), navy, 1.1);
      line(px(16), py(18), px(32), py(30), navy, 1.1);
      line(px(32), py(18), px(16), py(30), navy, 1.1);
    } else if (id === "mint-authority") {
      page.drawRectangle({ x: px(15), y: py(12), width: 18 * sx, height: 15 * sx, borderColor: navy, borderWidth: 1.3 });
      page.drawRectangle({ x: px(12), y: py(9), width: 24 * sx, height: 3 * sx, borderColor: navy, borderWidth: 1.1 });
      page.drawCircle({ x: px(24), y: py(35), size: 6 * sx, color: colors.signal, borderColor: navy, borderWidth: 1.1 });
    } else if (id === "developer-holdings") {
      page.drawCircle({ x: px(18), y: py(34), size: 5 * sx, color: colors.paper, borderColor: navy, borderWidth: 1.1 });
      page.drawRectangle({ x: px(10), y: py(10), width: 17 * sx, height: 13 * sx, color: colors.blueSoft, borderColor: navy, borderWidth: 1.1 });
      page.drawCircle({ x: px(34), y: py(19), size: 7 * sx, color: colors.signal, borderColor: navy, borderWidth: 1.1 });
    }
  };
  const measureFindingCard = (finding, cardWidth) => {
    const result = finding.result || findingResult(finding);
    const summary = finding.summary || "No plain-English explanation was reported.";
    const detail = finding.resultDetail || "";
    const summaryLines = wrapMeasured(summary, regular, 7.4, cardWidth - 24);
    const resultWidth = bold.widthOfTextAtSize(result, 9.4);
    const detailWidth = Math.max(72, cardWidth - resultWidth - 28);
    const detailLines = detail ? wrapMeasured(detail, regular, 6.2, detailWidth) : [];
    const detailExtra = Math.max(0, detailLines.length - 1) * 7;
    return {
      summaryLines,
      detailLines,
      cardHeight: Math.max(84, 58 + summaryLines.length * 8.7 + 18 + detailExtra),
    };
  };
  const drawFindingCard = (finding, cardX, cardTop, cardWidth) => {
    const technical = finding.technical || {};
    const result = finding.result || findingResult(finding);
    const question = finding.question || finding.title || "This check is unavailable.";
    const summary = finding.summary || "No plain-English explanation was reported.";
    const detail = finding.resultDetail || "";
    const leftX = cardX + 60;
    const leftWidth = cardWidth - 74;
    const questionLines = wrapMeasured(question, bold, 9.2, leftWidth);
    const measured = measureFindingCard(finding, cardWidth);
    const { summaryLines, detailLines, cardHeight } = measured;
    const cardBottom = cardTop - cardHeight;
    const tone = finding.statusTone || statusTone(finding.status, finding.statusLabel || "");
    page.drawRectangle({ x: cardX, y: cardBottom, width: cardWidth, height: cardHeight, color: statusFill(tone), borderColor: tone === "concern" ? colors.rust : colors.line, borderWidth: 0.7 });
    if (tone === "concern") page.drawRectangle({ x: cardX, y: cardBottom, width: 3, height: cardHeight, color: colors.rust });
    drawTopicIcon(finding.id, cardX + 12, cardTop - 58, 48);
    page.drawText(finding.technicalLabel || technical.check || "Technical check", { font: regular, size: 6.8, color: colors.soft, x: leftX, y: cardTop - 14 });
    const status = finding.statusLabel || displayStatus(finding.status);
    const statusWidth = bold.widthOfTextAtSize(status, 6.8);
    page.drawText(status, { font: bold, size: 6.8, color: statusColor(tone), x: cardX + cardWidth - statusWidth - 12, y: cardTop - 14 });
    let contentY = cardTop - 26;
    for (const questionLine of questionLines) {
      page.drawText(questionLine, { font: bold, size: 9.2, color: colors.ink, x: leftX, y: contentY });
      contentY -= 11.5;
    }
    contentY = cardTop - 57;
    for (const summaryLine of summaryLines) {
      page.drawText(summaryLine, { font: regular, size: 7.4, color: colors.soft, x: cardX + 12, y: contentY });
      contentY -= 8.7;
    }
    const resultY = cardBottom + 10 + Math.max(0, detailLines.length - 1) * 7;
    page.drawText(result, { font: bold, size: 9.4, color: statusColor(tone), x: cardX + 12, y: resultY });
    let detailY = resultY;
    const resultWidth = bold.widthOfTextAtSize(result, 9.4);
    for (const detailLine of detailLines) {
      const detailWidth = regular.widthOfTextAtSize(detailLine, 6.2);
      page.drawText(detailLine, { font: regular, size: 6.2, color: colors.soft, x: cardX + cardWidth - Math.min(detailWidth, cardWidth - resultWidth - 28) - 12, y: detailY });
      detailY -= 7;
    }
    return cardHeight;
  };

  createPage();
  page.drawRectangle({ x: margin, y: y - 11, width: 13, height: 13, color: colors.signal });
  page.drawText("BeforeYouBuy", { font: bold, size: 15, color: colors.ink, x: margin + 20, y: y - 9 });
  y -= 40;
  sectionLabel("TOKEN INSPECTION REPORT");
  page.drawText(report.token.name || "Unknown token", { font: serifBold, size: 25, color: colors.ink, x: margin, y });
  y -= 29;
  drawText(report.token.symbol ? report.token.symbol.toUpperCase() : "Solana token", { font: regular, size: 10, color: colors.soft, lineHeight: 15 });
  drawWrapped(`Address: ${report.token.address}`, { size: 8.2, color: colors.soft, maxWidth: contentWidth, lineHeight: 11 });
  drawText(`Checked: ${new Date(report.checkedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC`, { size: 8.2, color: colors.soft, lineHeight: 11 });
  y -= 12;

  const findings = flattenReportFindings(report);
  // Derive this from the address again when producing a PDF. Shared report
  // payloads are client-provided, so the exact-address check must remain the
  // source of truth for this educational context.
  const educationalNote = educationalContextForAddress(report.token && report.token.address);
  const headline = reportHeadlineForFindings(report, findings);
  const headlineLines = wrapMeasured(headline.title, serifBold, 14, contentWidth - 54);
  const headlineWhyLines = wrapMeasured(headline.why.join(" "), regular, 8.5, contentWidth - 54);
  const headlineMoneyLines = wrapMeasured(headline.moneyConsequence, regular, 8.5, contentWidth - 54);
  const headlineParagraphLineHeight = 13.5;
  const headlineHeight = Math.max(143, 34 + headlineLines.length * 16 + 12 + 7 + 10 + headlineWhyLines.length * headlineParagraphLineHeight + 12 + 7 + 10 + headlineMoneyLines.length * headlineParagraphLineHeight + 8);
  ensureSpace(headlineHeight + 25);
  const headlineTop = y;
  const headlineBottom = y - headlineHeight;
  page.drawRectangle({ x: margin, y: headlineBottom, width: contentWidth, height: headlineHeight, color: colors.paper, borderColor: colors.line, borderWidth: 0.8 });
  page.drawRectangle({ x: margin, y: headlineBottom, width: 4, height: headlineHeight, color: colors.signal });
  page.drawText("BOTTOM LINE", { font: bold, size: 7.2, color: colors.green, x: margin + 18, y: headlineTop - 17 });
  let headlineY = headlineTop - 34;
  for (const headlineLine of headlineLines) {
    page.drawText(headlineLine, { font: serifBold, size: 14, color: colors.ink, x: margin + 18, y: headlineY });
    headlineY -= 16;
  }
  headlineY -= 12;
  page.drawText("WHY?", { font: bold, size: 7.1, color: colors.green, x: margin + 18, y: headlineY });
  headlineY -= 10;
  for (const summaryLine of headlineWhyLines) {
    page.drawText(summaryLine, { font: regular, size: 8.5, color: colors.soft, x: margin + 18, y: headlineY });
    headlineY -= headlineParagraphLineHeight;
  }
  headlineY -= 12;
  page.drawText("WHAT THIS MEANS FOR YOUR MONEY", { font: bold, size: 7.1, color: colors.green, x: margin + 18, y: headlineY });
  headlineY -= 10;
  for (const moneyLine of headlineMoneyLines) {
    page.drawText(moneyLine, { font: regular, size: 8.5, color: colors.ink, x: margin + 18, y: headlineY });
    headlineY -= headlineParagraphLineHeight;
  }
  page.drawCircle({ x: width - margin - 25, y: headlineTop - 31, size: 13, color: colors.blueSoft, borderColor: colors.ink, borderWidth: 1 });
  line(width - margin - 15, headlineTop - 41, width - margin - 7, headlineTop - 49, colors.signal, 2.4);
  y = headlineBottom - 16;
  if (educationalNote) {
    const noteLines = wrapMeasured(educationalNote, regular, 7.7, contentWidth - 50);
    const noteHeight = 25 + noteLines.length * 9;
    ensureSpace(noteHeight + 12);
    const noteTop = y;
    const noteBottom = y - noteHeight;
    page.drawRectangle({ x: margin, y: noteBottom, width: contentWidth, height: noteHeight, color: colors.amberSoft, borderColor: colors.line, borderWidth: 0.8 });
    page.drawText("CONTEXT FOR THIS TOKEN", { font: bold, size: 7.1, color: colors.green, x: margin + 15, y: noteTop - 13 });
    let noteY = noteTop - 25;
    for (const noteLine of noteLines) {
      page.drawText(noteLine, { font: regular, size: 7.7, color: colors.ink, x: margin + 15, y: noteY });
      noteY -= 9;
    }
    y = noteBottom - 12;
  }
  sectionLabel("SEVEN CHECKS");
  const cardGap = 12;
  const cardWidth = (contentWidth - cardGap) / 2;
  for (let index = 0; index < findings.length; index += 2) {
    const row = findings.slice(index, index + 2);
    const rowHeights = row.map((finding) => measureFindingCard(finding, cardWidth).cardHeight);
    const rowHeight = Math.max(...rowHeights);
    ensureSpace(rowHeight + 10);
    const rowTop = y;
    row.forEach((finding, column) => drawFindingCard(finding, margin + column * (cardWidth + cardGap), rowTop, cardWidth));
    y = rowTop - rowHeight - 10;
  }

  ensureSpace(100);
  rule();
  sectionLabel("BOTTOM LINE");
  drawWrapped((report.lead && report.lead.bottomLine) || (report.nextSteps || [])[0] || "Use the warnings above to decide whether this is a risk you are willing to take.", { size: 8, color: colors.soft, maxWidth: contentWidth, lineHeight: 10.5, after: 2 });

  ensureSpace(80);
  rule();
  sectionLabel("EVIDENCE BEHIND THE CHECKS");
  drawWrapped(report.isFictional
    ? "These simulated values show the evidence behind the plain-English report. Estimated holding values use the example token price. Missing values remain unknown."
    : "These values are the CoinGecko evidence behind the plain-English report. Estimated holding values use the captured token price; they are not promised sale proceeds. Missing values remain unknown.", { size: 7.8, color: colors.soft, maxWidth: contentWidth, lineHeight: 9.2, after: 5 });
  for (const finding of findings) {
    const tech = finding.technical || {};
    ensureSpace(64);
    page.drawText(`${finding.technicalLabel || tech.check || finding.title}: ${tech.displayValue || "Not reported"}`, { font: bold, size: 8.6, color: colors.ink, x: margin, y });
    y -= 10;
    drawWrapped(`Technical check: ${tech.check || "Not reported"} | API field: ${tech.field || "Not reported"}`, { size: 6.6, color: colors.soft, maxWidth: contentWidth, lineHeight: 7.2 });
    drawWrapped(`Source: ${tech.source || (report.isFictional ? "Simulated example data" : "CoinGecko")} | Freshness: ${tech.freshness || "Not reported"}`, { size: 6.6, color: colors.soft, maxWidth: contentWidth, lineHeight: 7.2 });
    drawWrapped(`Classification basis: ${tech.classificationBasis || "CoinGecko-reported evidence"}`, { size: 6.6, color: colors.soft, maxWidth: contentWidth, lineHeight: 7.2 });
    if (finding.concernLevel) drawWrapped(`Screening result: ${finding.concernLevel === "heightened" ? "Heightened concern" : "Concern"}`, { size: 6.6, color: colors.soft, maxWidth: contentWidth, lineHeight: 7.2 });
    if (tech.supporting && tech.supporting.length) drawWrapped(`Supporting data: ${tech.supporting.map((item) => `${item.label}: ${item.value}`).join("; ")}`, { size: 6.6, color: colors.soft, maxWidth: contentWidth, lineHeight: 7.2 });
    drawWrapped(`Interpretation: ${tech.interpretation || "Not reported"}`, { size: 6.8, maxWidth: contentWidth, lineHeight: 7.8 });
    drawWrapped(`Limitation: ${tech.limitations || "Not reported"}`, { size: 6.8, color: colors.soft, maxWidth: contentWidth, lineHeight: 7.8, after: 1 });
  }

  ensureSpace(118);
  rule();
  sectionLabel("REPORT NOTE");
  drawWrapped(report.disclaimer || "This report reflects available data at the time checked. It does not guarantee safety, future value or that you can sell.", { font: bold, size: 8.2, maxWidth: contentWidth, lineHeight: 11, after: 7 });
  const link = report.checkAgainUrl || "";
  const linkText = "Check this token again";
  const linkY = y;
  page.drawText(linkText, { font: bold, size: 8.2, color: colors.green, x: margin, y });
  addPdfLink(page, document, linkText, margin, linkY - 2, bold.widthOfTextAtSize(linkText, 8.2), 12, link);
  y -= 15;
  const attribution = report.isFictional ? "Data source: Simulated example data" : "Data source: CoinGecko";
  page.drawText(attribution, { font: regular, size: 8, color: colors.soft, x: margin, y });
  addPdfLink(page, document, attribution, margin, y - 2, regular.widthOfTextAtSize(attribution, 8), 12, report.isFictional ? "" : COINGECKO_ATTRIBUTION);

  return document.save();
}

async function createEditorialPdf(report) {
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const serifBold = await document.embedFont(StandardFonts.TimesRomanBold);
  const width = 612;
  const height = 792;
  const margin = 40;
  const bottom = 50;
  const contentWidth = width - margin * 2;
  const colors = {
    ink: rgb(0.078, 0.141, 0.227),
    soft: rgb(0.325, 0.384, 0.463),
    green: rgb(0.114, 0.463, 0.376),
    signal: rgb(0.949, 0.784, 0.294),
    line: rgb(0.847, 0.871, 0.859),
    cream: rgb(0.996, 0.973, 0.914),
    rust: rgb(0.710, 0.353, 0.251),
    blueSoft: rgb(0.91, 0.949, 0.961),
    greenSoft: rgb(0.875, 0.949, 0.914),
    rustSoft: rgb(0.98, 0.90, 0.86),
  };
  const pages = [];
  let page;
  let y;

  const statusColor = (status) => status === "concern" ? colors.rust : status === "clear" ? colors.green : status === "context" ? colors.green : colors.soft;
  const statusFill = (status) => status === "concern" ? colors.rustSoft : status === "clear" ? colors.greenSoft : status === "context" ? colors.blueSoft : colors.cream;
  const wrapMeasured = (value, font, size, maxWidth) => {
    const words = String(value || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (current && font.widthOfTextAtSize(candidate, size) > maxWidth) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [""];
  };
  const createPage = () => {
    page = document.addPage([width, height]);
    pages.push(page);
    page.drawRectangle({ x: 0, y: 0, width, height, color: colors.cream });
    page.drawLine({ start: { x: margin, y: 34 }, end: { x: width - margin, y: 34 }, thickness: 0.6, color: colors.line });
    page.drawText("BeforeYouBuy · CoinGecko-powered Solana report", { font: regular, size: 7, color: colors.soft, x: margin, y: 21 });
    page.drawText(String(pages.length), { font: regular, size: 7, color: colors.soft, x: width - margin - 6, y: 21 });
    y = height - 42;
  };
  const ensureSpace = (needed) => {
    if (!page || y - needed < bottom) createPage();
  };
  const drawLines = (lines, options = {}) => {
    const font = options.font || regular;
    const size = options.size || 9;
    const lineHeight = options.lineHeight || size * 1.35;
    for (const value of lines) {
      page.drawText(trimPdfText(value, options.maxLength || 240), { font, size, color: options.color || colors.ink, x: options.x ?? margin, y });
      y -= lineHeight;
    }
  };
  const paragraph = (value, options = {}) => {
    const font = options.font || regular;
    const size = options.size || 9;
    const lineHeight = options.lineHeight || size * 1.35;
    const lines = wrapMeasured(trimPdfText(value, options.maxLength || 900), font, size, options.maxWidth || contentWidth);
    ensureSpace(lines.length * lineHeight + (options.after || 0));
    drawLines(lines, { ...options, font, size, lineHeight });
    y -= options.after || 0;
    return lines;
  };
  const sectionLabel = (label) => {
    ensureSpace(28);
    page.drawText(label, { font: bold, size: 7.4, color: colors.green, x: margin, y });
    y -= 13;
    page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 0.55, color: colors.line });
    y -= 13;
  };
  const drawEditorialFinding = (finding) => {
    const status = finding.status || "unknown";
    const technical = finding.technical || {};
    const question = finding.question || finding.title || "This check is unavailable.";
    const summary = finding.summary || "No plain-English explanation was reported.";
    const label = finding.technicalLabel || technical.check || "Technical check";
    const result = finding.result || findingResult(finding);
    const questionLines = wrapMeasured(question, bold, 10.1, contentWidth - 36);
    const summaryLines = wrapMeasured(summary, regular, 8.7, contentWidth - 36);
    const resultLines = wrapMeasured(result, bold, 8.1, contentWidth - 36);
    const findingHeight = 17 + questionLines.length * 13.2 + 5 + summaryLines.length * 11.8 + 5 + resultLines.length * 10.8 + 12;
    ensureSpace(findingHeight);
    const top = y;
    page.drawRectangle({ x: margin, y: top - findingHeight + 7, width: 3.5, height: findingHeight - 7, color: statusColor(status) });
    page.drawCircle({ x: margin + 17, y: top - 7, size: 5, color: statusColor(status) });
    page.drawText(label.toUpperCase(), { font: bold, size: 6.8, color: colors.soft, x: margin + 31, y: top - 10 });
    page.drawText((finding.statusLabel || (status === "concern" ? "Concern" : status === "unknown" ? "Unknown" : "Context")), { font: bold, size: 7.4, color: statusColor(status), x: width - margin - 58, y: top - 10 });
    y = top - 27;
    drawLines(questionLines, { font: bold, size: 10.1, lineHeight: 13.2, x: margin + 14 });
    y -= 5;
    drawLines(summaryLines, { font: regular, size: 8.7, lineHeight: 11.8, color: colors.soft, x: margin + 14 });
    y -= 5;
    drawLines(resultLines, { font: bold, size: 8.1, lineHeight: 10.8, color: colors.ink, x: margin + 14 });
    y = top - findingHeight;
    page.drawLine({ start: { x: margin + 14, y }, end: { x: width - margin, y }, thickness: 0.45, color: colors.line });
    y -= 12;
  };
  const drawFindingGroup = (title, intro, findings) => {
    if (!findings.length) return;
    sectionLabel(title);
    paragraph(intro, { size: 8.2, color: colors.soft, lineHeight: 10.5, after: 9 });
    findings.forEach(drawEditorialFinding);
  };
  const drawTechnicalFinding = (finding) => {
    const technical = finding.technical || {};
    const lines = [
      `${finding.technicalLabel || technical.check || finding.title}: ${technical.displayValue || "Not reported"}`,
      `Technical check: ${technical.check || "Not reported"} · API field: ${technical.field || "Not reported"}`,
      `Source: ${technical.source || (report.isFictional ? "Simulated example data" : "CoinGecko")} · Freshness: ${technical.freshness || "Not reported"}`,
      `Classification basis: ${technical.classificationBasis || "CoinGecko-reported evidence"}`,
      technical.supporting && technical.supporting.length ? `Supporting data: ${technical.supporting.map((item) => `${item.label}: ${item.value}`).join("; ")}` : "",
      `Interpretation: ${technical.interpretation || "Not reported"}`,
      `Limitation: ${technical.limitations || "Not reported"}`,
    ].filter(Boolean);
    const measured = lines.map((value, index) => wrapMeasured(value, index === 0 ? bold : regular, index === 0 ? 8.5 : 7.3, contentWidth));
    const blockHeight = measured.reduce((total, group, index) => total + group.length * (index === 0 ? 11.5 : 9.5), 0) + 13;
    ensureSpace(blockHeight);
    measured.forEach((group, index) => {
      drawLines(group, { font: index === 0 ? bold : regular, size: index === 0 ? 8.5 : 7.3, lineHeight: index === 0 ? 11.5 : 9.5, color: index === 0 ? colors.ink : colors.soft });
    });
    y -= 13;
  };

  const findings = flattenReportFindings(report);
  const concerns = findings.filter((finding) => finding.status === "concern");
  const reassuring = findings.filter((finding) => finding.status === "clear" || finding.status === "context");
  const unanswered = findings.filter((finding) => finding.status === "unknown");
  createPage();
  page.drawRectangle({ x: margin, y: y - 1, width: 13, height: 13, color: colors.signal });
  page.drawText("BeforeYouBuy", { font: bold, size: 15, color: colors.ink, x: margin + 20, y: y + 1 });
  y -= 28;
  page.drawText("TOKEN INSPECTION REPORT", { font: bold, size: 7.4, color: colors.green, x: margin, y });
  y -= 18;
  page.drawText(trimPdfText(report.token.name || "Unknown token", 80), { font: serifBold, size: 25, color: colors.ink, x: margin, y });
  y -= 25;
  page.drawText(report.token.symbol ? report.token.symbol.toUpperCase() : "SOLANA TOKEN", { font: bold, size: 8.5, color: colors.soft, x: margin, y });
  y -= 13;
  paragraph(`Address: ${report.isFictional ? "Simulated values · no live address" : report.token.address}`, { size: 7.4, color: colors.soft, lineHeight: 9.2 });
  paragraph(`Checked: ${new Date(report.checkedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC`, { size: 7.4, color: colors.soft, lineHeight: 9.2, after: 12 });

  const headlineTitle = report.lead?.title || "Review the findings before buying.";
  const headlineWhy = Array.isArray(report.lead?.why) && report.lead.why.length ? report.lead.why.slice(0, 2).join(" ") : report.lead?.summary || "The available data returned the findings shown below.";
  const headlineMoney = report.lead?.moneyConsequence || report.lead?.interpretation || "Review the findings before risking money on this token.";
  const titleLines = wrapMeasured(headlineTitle, serifBold, 14, contentWidth - 30);
  const whyLines = wrapMeasured(headlineWhy, regular, 8.4, contentWidth - 30);
  const moneyLines = wrapMeasured(headlineMoney, regular, 8.4, contentWidth - 30);
  const headlineHeight = 32 + titleLines.length * 16 + 22 + whyLines.length * 11.5 + 22 + moneyLines.length * 11.5 + 13;
  ensureSpace(headlineHeight + 15);
  const headlineTop = y;
  const headlineBottom = y - headlineHeight;
  page.drawRectangle({ x: margin, y: headlineBottom, width: contentWidth, height: headlineHeight, color: colors.cream, borderColor: colors.line, borderWidth: 0.8 });
  page.drawRectangle({ x: margin, y: headlineBottom, width: 4, height: headlineHeight, color: colors.signal });
  page.drawText("BOTTOM LINE", { font: bold, size: 7.2, color: colors.green, x: margin + 16, y: headlineTop - 17 });
  let headlineY = headlineTop - 34;
  titleLines.forEach((value) => { page.drawText(value, { font: serifBold, size: 14, color: colors.ink, x: margin + 16, y: headlineY }); headlineY -= 16; });
  headlineY -= 6;
  page.drawText("WHY?", { font: bold, size: 7.1, color: colors.green, x: margin + 16, y: headlineY });
  headlineY -= 10;
  whyLines.forEach((value) => { page.drawText(value, { font: regular, size: 8.4, color: colors.soft, x: margin + 16, y: headlineY }); headlineY -= 11.5; });
  headlineY -= 8;
  page.drawText("WHAT THIS MEANS FOR YOUR MONEY", { font: bold, size: 7.1, color: colors.green, x: margin + 16, y: headlineY });
  headlineY -= 10;
  moneyLines.forEach((value) => { page.drawText(value, { font: regular, size: 8.4, color: colors.ink, x: margin + 16, y: headlineY }); headlineY -= 11.5; });
  y = headlineBottom - 15;

  const keyFigures = ["pool-reserves", "holder-concentration", "recent-selling"].map((id) => findings.find((finding) => finding.id === id)).filter(Boolean).slice(0, 3);
  if (keyFigures.length) {
    ensureSpace(78);
    const figureWidth = (contentWidth - (keyFigures.length - 1) * 12) / keyFigures.length;
    keyFigures.forEach((finding, index) => {
      const x = margin + index * (figureWidth + 12);
      page.drawLine({ start: { x, y }, end: { x: x + figureWidth, y }, thickness: 0.8, color: colors.line });
      page.drawText(trimPdfText(finding.technicalLabel || finding.technical?.check || finding.id, 32), { font: bold, size: 6.8, color: colors.soft, x, y: y - 14 });
      const valueLines = wrapMeasured(finding.result || findingResult(finding), bold, 8.8, figureWidth);
      valueLines.slice(0, 2).forEach((value, lineIndex) => page.drawText(value, { font: bold, size: 8.8, color: colors.ink, x, y: y - 29 - lineIndex * 10 }));
    });
    y -= 69;
  }

  drawFindingGroup("WARNINGS", "Findings that can directly affect your ability to sell or the value of what you buy.", concerns);
  if (!concerns.length) drawFindingGroup("REASSURING FINDINGS AND CONTEXT", "Signals that provide useful context for this token.", reassuring);

  if (reassuring.length && concerns.length) {
    ensureSpace(40);
    if (y - 40 < bottom) createPage();
    drawFindingGroup("REASSURING FINDINGS AND CONTEXT", "These findings provide useful context, but they do not cancel a warning above.", reassuring);
  }
  drawFindingGroup("UNANSWERED QUESTIONS", "Missing information stays unanswered instead of being treated as safe.", unanswered);

  createPage();
  sectionLabel("TECHNICAL EVIDENCE");
  paragraph(report.isFictional
    ? "These simulated values show the evidence behind the plain-English report. Missing values remain unknown."
    : "These values are the CoinGecko evidence behind the plain-English report. Missing values remain unknown.", { size: 8, color: colors.soft, lineHeight: 10.5, after: 10 });
  findings.forEach(drawTechnicalFinding);
  ensureSpace(90);
  sectionLabel("REPORT NOTE");
  paragraph(report.disclaimer || "This report reflects available data at the time checked. It does not guarantee safety, future value or that you can sell.", { font: bold, size: 8.2, lineHeight: 11, after: 9 });
  const linkText = "Check this token again";
  page.drawText(linkText, { font: bold, size: 8.2, color: colors.green, x: margin, y });
  addPdfLink(page, document, linkText, margin, y - 2, bold.widthOfTextAtSize(linkText, 8.2), 12, report.checkAgainUrl || "");
  y -= 16;
  const attribution = report.isFictional ? "Data source: Simulated example data" : "Data source: CoinGecko";
  page.drawText(attribution, { font: regular, size: 8, color: colors.soft, x: margin, y });
  addPdfLink(page, document, attribution, margin, y - 2, regular.widthOfTextAtSize(attribution, 8), 12, report.isFictional ? "" : COINGECKO_ATTRIBUTION);
  return document.save();
}

async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return reportError(res, 405, "temporary");
  }
  if (!consumeRateLimit(req)) return reportError(res, 429, "rate_limit");

  const query = getQuery(req);
  const body = req.method === "POST" ? await readBody(req) : {};
  const format = query.format || body.format || "json";
  if (format === "pdf") {
    const report = body.report;
    if (!report || !report.token || !report.token.address || !report.checkedAt) {
      return reportError(res, 400, "temporary");
    }
    try {
      const pdf = await createEditorialPdf(report);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="${String(report.token.symbol || report.token.name || "token").replace(/[^a-z0-9_-]+/gi, "-").toLowerCase()}-beforeyoubuy-report.pdf"`);
      res.setHeader("Cache-Control", "no-store");
      return res.end(Buffer.from(pdf));
    } catch {
      return reportError(res, 500, "temporary");
    }
  }

  if (req.method === "GET" && query.sample === "blueberry") {
    const report = makeBlueberrySampleReport();
    return sendJson(res, 200, { report }, { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" });
  }

  const requestedAddress = cleanAddress(query.address || query.token || body.address);
  if (!requestedAddress) return reportError(res, 400, "empty");
  if (!isValidSolanaAddress(requestedAddress)) return reportError(res, 400, "invalid");
  const address = requestedAddress;
  const apiKey = String(process.env.COINGECKO_API_KEY || "").trim();
  if (!apiKey) return reportError(res, 503, "server_config");

  const existing = cachedReport(address);
  if (existing) {
    return sendJson(res, 200, { report: { ...existing, checkAgainUrl: getPublicUrl(req, address) } }, { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" });
  }

  const checkedAt = nowIso();
  const infoPath = `/onchain/networks/solana/tokens/${encodeURIComponent(address)}/info`;
  const dataPath = `/onchain/networks/solana/tokens/${encodeURIComponent(address)}?include=top_pools`;
  const settled = await Promise.allSettled([fetchCoinGecko(infoPath, apiKey), fetchCoinGecko(dataPath, apiKey)]);
  const info = statusFromSettled(settled[0]);
  const data = statusFromSettled(settled[1]);

  if (info.status === "auth_error" || data.status === "auth_error") return reportError(res, 503, "server_config");
  if (info.status === "rate_limit" || data.status === "rate_limit") return reportError(res, 429, "rate_limit");
  if (info.status === "not_found" && data.status === "not_found") return reportError(res, 404, "not_found");
  if (![info.status, data.status].some((status) => status === "ok")) {
    return reportError(res, 502, "temporary");
  }

  const report = makeReport({ address, info, data, checkedAt, checkAgainUrl: getPublicUrl(req, address) });
  cache.set(address, { createdAt: Date.now(), report });
  return sendJson(res, 200, { report }, { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" });
}

module.exports = handler;
module.exports._test = {
  makeReport,
  makeBlueberrySampleReport,
  createPdf: createEditorialPdf,
  isValidSolanaAddress,
  getPoolTradingSummary,
  formatReadableUsd,
  formatReadableTokenQuantity,
  SCREENING_RULES,
  BLUEBERRY_ADDRESS,
};
