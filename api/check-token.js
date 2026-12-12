const {
  PDFArray,
  PDFDocument,
  PDFName,
  PDFString,
  StandardFonts,
  rgb,
} = require("pdf-lib");

const COINGECKO_BASE_URL = "https://pro-api.coingecko.com/api/v3";
const COINGECKO_INFO_DOCS = "https://docs.coingecko.com/reference/token-info-contract-address";
const COINGECKO_DATA_DOCS = "https://docs.coingecko.com/reference/token-data-contract-address";
const COINGECKO_ATTRIBUTION = "https://www.coingecko.com/";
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

function formatNumber(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(amount);
}

function formatPercent(value) {
  const amount = numberValue(value);
  if (amount === null) return "Not reported";
  return `${amount.toFixed(2).replace(/\.00$/, "")}%`;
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

function displayStatus(status) {
  return {
    concern: "Risk detected",
    clear: "No issue found",
    unknown: "Unknown",
    context: "Market information",
  }[status] || "Unknown";
}

const FINDING_PRESENTATION = {
  "freeze-authority": {
    question: "Can someone freeze my tokens?",
    technicalLabel: "Freeze authority",
  },
  "mint-authority": {
    question: "Can someone create more tokens?",
    technicalLabel: "Mint authority",
  },
  "selling-restrictions": {
    question: "Could I be blocked from selling?",
    technicalLabel: "Honeypot check",
  },
  "holder-concentration": {
    question: "Do a few wallets control a large share?",
    technicalLabel: "Holder concentration",
  },
  "developer-holdings": {
    question: "How much does the developer hold?",
    technicalLabel: "Developer holdings",
  },
  "pool-reserves": {
    question: "Is there money available for trading?",
    technicalLabel: "Liquidity / reserves",
  },
  "recent-selling": {
    question: "Are people actually selling?",
    technicalLabel: "Selling activity",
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
      return numberValue(value) === null ? "Unknown" : formatPercent(value);
    case "developer-holdings":
      return numberValue(value) === null ? "Unknown" : `${formatPercent(value)} reported`;
    case "pool-reserves":
      return numberValue(value) === null ? "Unknown" : formatUsd(value);
    case "recent-selling":
      return numberValue(value) === null ? "Unknown" : `${formatNumber(value)} sells in 24h`;
    default:
      return finding.technical && finding.technical.displayValue ? finding.technical.displayValue : "Unknown";
  }
}

function sortFindings(findings) {
  const priority = { concern: 0, context: 1, unknown: 2, clear: 3 };
  return [...findings].sort((left, right) => (priority[left.status] ?? 2) - (priority[right.status] ?? 2));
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
  };
}

function makeFinding({ id, status, title, summary, technical }) {
  return {
    id,
    status,
    statusLabel: displayStatus(status),
    title,
    summary,
    technical,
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
  let transactionsAvailable = false;
  const poolSummaries = [];

  for (const pool of pools) {
    const attributes = pool.attributes || {};
    const transactions = attributes.transactions && attributes.transactions.h24;
    const volume = attributes.volume_usd && attributes.volume_usd.h24;
    const direction = getPoolTokenDirection(pool, tokenAddress);
    const rawReserve = numberValue(attributes.reserve_in_usd);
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
        volumeUsd: numberValue(volume),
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
    poolCount: pools.length,
    poolSummaries,
  };
}

function makeReport({ address, info, data, checkedAt, checkAgainUrl }) {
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
  const mintAuthority = infoAttributes.mint_authority;
  const freezeAuthority = infoAttributes.freeze_authority;
  const developerHolding = infoAttributes.developer_holding_percentage;
  const honeypot = infoAttributes.is_honeypot;
  const commonLimitations = "This is evidence reported by CoinGecko, not a guarantee about what a token creator or market will do next.";
  const sourceInfo = sourceFor("info");
  const sourceData = sourceFor("data");

  const mintFinding = !hasValue(mintAuthority)
    ? unknownFinding({
        id: "mint-authority",
        title: "We could not confirm whether more tokens can be created.",
        summary: "CoinGecko did not report whether more tokens can be created. Missing information is not proof that this risk is absent.",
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
          summary: "If more tokens are added, each token could become worth less because your share becomes smaller.",
          technical: makeTechnical({
            check: "Active mint authority",
            value: mintAuthority,
            field: "data.attributes.mint_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that a mint authority is active.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
          }),
        })
      : makeFinding({
          id: "mint-authority",
          status: "clear",
          title: "CoinGecko reports no active control to create more tokens.",
          summary: "CoinGecko reports that the mint authority is disabled.",
          technical: makeTechnical({
            check: "Active mint authority",
            value: mintAuthority,
            field: "data.attributes.mint_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that the mint authority is disabled.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
          }),
        });

  const freezeFinding = !hasValue(freezeAuthority)
    ? unknownFinding({
        id: "freeze-authority",
        title: "We could not confirm whether transfers can be frozen.",
        summary: "CoinGecko did not report whether transfers can be frozen. Missing information is not proof that this risk is absent.",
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
          summary: "An active freeze authority could stop you from moving or selling the tokens.",
          technical: makeTechnical({
            check: "Active freeze authority",
            value: freezeAuthority,
            field: "data.attributes.freeze_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that a freeze authority is active.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
          }),
        })
      : makeFinding({
          id: "freeze-authority",
          status: "clear",
          title: "CoinGecko reports no active transfer-freezing control.",
          summary: "CoinGecko reports that the freeze authority is disabled.",
          technical: makeTechnical({
            check: "Active freeze authority",
            value: freezeAuthority,
            field: "data.attributes.freeze_authority",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports that the freeze authority is disabled.",
            limitations: commonLimitations,
            docsUrl: COINGECKO_INFO_DOCS,
          }),
        });

  const concentrationFinding = numberValue(topTen) === null
    ? unknownFinding({
        id: "holder-concentration",
        title: "We could not see how much of the supply is held by the top 10 wallets.",
        summary: "CoinGecko did not report the top-10 wallet share. Missing information is not proof that the risk is absent.",
        check: "Top-10 holder concentration",
        field: "data.attributes.holders.distribution_percentage.top_10",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: "The top-10 figure can include exchanges, liquidity pools, burn addresses, or other grouped wallets. It shows concentration, not intent.",
        docsUrl: COINGECKO_INFO_DOCS,
        supporting: [{ label: "Holder count", value: formatValue(holderCount) }],
      })
    : makeFinding({
        id: "holder-concentration",
        status: "context",
        title: `The top 10 wallets hold about ${formatPercent(topTen)} of the supply.`,
        summary: "A large share in a few wallets could let one sale push the price down quickly. This shows concentration, not intent.",
        technical: makeTechnical({
          check: "Top-10 holder concentration",
          value: topTen,
          field: "data.attributes.holders.distribution_percentage.top_10",
          source: sourceInfo,
          freshness: infoFreshness,
          interpretation: "CoinGecko reports the percentage of supply held by the ten largest wallet groups it counted.",
          limitations: "The top-10 figure can include exchanges, liquidity pools, burn addresses, or other grouped wallets. It shows concentration, not intent.",
          docsUrl: COINGECKO_INFO_DOCS,
          supporting: [{ label: "Holder count", value: formatValue(holderCount) }],
        }),
      });

  const developerNumber = numberValue(developerHolding);
  const developerFinding = developerNumber === null
    ? unknownFinding({
        id: "developer-holdings",
        title: "We could not confirm how much is held by a known developer address.",
        summary: "CoinGecko did not report a usable percentage for its identified developer address. This does not cover every wallet a team may control.",
        check: "Developer-linked holdings",
        field: "data.attributes.developer_holding_percentage",
        source: sourceInfo,
        freshness: infoFreshness,
        limitations: "This is only about the developer address CoinGecko identifies. It cannot identify every wallet controlled by a team or connected person.",
        docsUrl: COINGECKO_INFO_DOCS,
        supporting: [{ label: "Developer address", value: infoAttributes.developer_address ? shortAddress(infoAttributes.developer_address) : "Not reported" }],
      })
    : developerNumber > 0
      ? makeFinding({
          id: "developer-holdings",
          status: "concern",
          title: `A known developer-linked address holds about ${formatPercent(developerNumber)} of the supply.`,
          summary: "If that known developer-linked address sells a large amount, the price could fall quickly. This is not proof a sale is planned.",
          technical: makeTechnical({
            check: "Developer-linked holdings",
            value: developerHolding,
            field: "data.attributes.developer_holding_percentage",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports the percentage held by the developer-linked address it identified.",
            limitations: "This is only about the developer address CoinGecko identifies. It cannot identify every wallet controlled by a team or connected person.",
            docsUrl: COINGECKO_INFO_DOCS,
            supporting: [{ label: "Developer address", value: infoAttributes.developer_address ? shortAddress(infoAttributes.developer_address) : "Not reported" }],
          }),
        })
      : makeFinding({
          id: "developer-holdings",
          status: "clear",
          title: "CoinGecko reports 0% held by its known developer-linked address.",
          summary: "CoinGecko reports 0% for its known developer-linked address. Other wallets or developer connections may not be included.",
          technical: makeTechnical({
            check: "Developer-linked holdings",
            value: developerHolding,
            field: "data.attributes.developer_holding_percentage",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports no holdings for the developer-linked address it identified.",
            limitations: "This is only about the developer address CoinGecko identifies. It cannot identify every wallet controlled by a team or connected person.",
            docsUrl: COINGECKO_INFO_DOCS,
            supporting: [{ label: "Developer address", value: infoAttributes.developer_address ? shortAddress(infoAttributes.developer_address) : "Not reported" }],
          }),
        });

  const reserveFinding = reportedReserve === null
    ? unknownFinding({
        id: "pool-reserves",
        title: "We could not see a reported dollar value for the available trading reserves.",
        summary: "CoinGecko did not report trading reserves, so this report cannot show how much trading depth is available.",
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
        status: "context",
        title: `${reserveLabel}: ${formatUsd(reportedReserve)}.`,
        summary: "Smaller reserves can make a sale move the price more. This is a snapshot, not a promise of sellability.",
        technical: makeTechnical({
          check: "Reported trading pool reserves",
          value: reportedReserve,
          field: reserveField,
          source: sourceData,
          freshness: dataFreshness,
          interpretation: `CoinGecko reports ${formatUsd(reportedReserve)} in ${tokenReserve !== null ? "total token reserves" : "the largest returned pool"}.`,
          limitations: "A reserve value is a snapshot, not a promise that you can sell at that price. It may describe only the largest pool returned.",
          docsUrl: COINGECKO_DATA_DOCS,
          supporting: [
            { label: "Returned pools", value: formatNumber(poolSummary.poolCount) },
            { label: "Pool used", value: poolSummary.reservePool || "Not reported" },
          ],
        }),
      });

  const sellFinding = poolSummary.sells === null
    ? unknownFinding({
        id: "recent-selling",
        title: "We could not confirm recent recorded selling activity.",
        summary: "CoinGecko did not provide enough pool activity to confirm recent sales. That does not prove selling is impossible.",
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
        status: "context",
        title: `${formatNumber(poolSummary.sells)} recorded token sells in the last 24 hours.`,
        summary: "Recorded sales show that others sold recently; they do not guarantee your sale will work or hold its price.",
        technical: makeTechnical({
          check: "Recent recorded selling activity",
          value: poolSummary.sells,
          field: "included[].attributes.transactions.h24.sells",
          source: sourceData,
          freshness: dataFreshness,
          interpretation: "The number is oriented to the token being checked and summed across the returned top pools.",
          limitations: "These are recorded trades in the returned pools, not a guarantee that your sale will execute or receive a fair price.",
          docsUrl: COINGECKO_DATA_DOCS,
          supporting: [
            { label: "Recorded token buys", value: formatNumber(poolSummary.buys) },
            { label: "Distinct sellers", value: formatNumber(poolSummary.sellers) },
            { label: "24h token volume", value: formatUsd(dataAttributes.volume_usd && dataAttributes.volume_usd.h24) },
          ],
        }),
      });

  const restrictionValue = hasValue(honeypot) ? String(honeypot).toLowerCase() : null;
  const restrictionsFinding = !restrictionValue || restrictionValue === "unknown"
    ? unknownFinding({
        id: "selling-restrictions",
        title: "We could not confirm whether the token has selling restrictions.",
        summary: "CoinGecko did not provide a conclusive selling-restriction result. This does not prove you can sell.",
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
          summary: "A possible selling restriction could make a sale fail or prevent normal selling. This automated signal is not proof.",
          technical: makeTechnical({
            check: "Possible selling restrictions",
            value: honeypot,
            field: "data.attributes.is_honeypot",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports a positive automated honeypot indicator.",
            limitations: "CoinGecko's value is an automated indicator, not a guarantee of sellability. This MVP does not claim to prove a honeypot or a successful future sale.",
            docsUrl: COINGECKO_INFO_DOCS,
          }),
        })
      : makeFinding({
          id: "selling-restrictions",
          status: "clear",
          title: "CoinGecko did not report a selling restriction in this check.",
          summary: "CoinGecko did not report a selling restriction in this check. That is not a guarantee your sale will succeed.",
          technical: makeTechnical({
            check: "Possible selling restrictions",
            value: honeypot,
            field: "data.attributes.is_honeypot",
            source: sourceInfo,
            freshness: infoFreshness,
            interpretation: "CoinGecko reports a negative automated honeypot indicator.",
            limitations: "CoinGecko's value is an automated indicator, not a guarantee of sellability. This MVP does not claim to prove a honeypot or a successful future sale.",
            docsUrl: COINGECKO_INFO_DOCS,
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
  let lead;
  if (concerns.length) {
    lead = {
      status: "concern",
      label: "Potential concern",
      title: concerns[0].title,
      summary: concerns[0].summary,
    };
  } else if (unknowns.length) {
    lead = {
      status: "unknown",
      label: "Important information is missing",
      title: "This report cannot rule out every risk.",
      summary: "Some CoinGecko fields were unavailable for this token. We keep missing information unknown instead of calling it safe.",
    };
  } else {
    lead = {
      status: "context",
      label: "What CoinGecko reports",
      title: "Here is the evidence to consider before buying.",
      summary: "This report shows what CoinGecko found and what it could not prove. It does not issue an overall safety score.",
    };
  }

  const endpointStatus = {
    info: info ? info.status : "unknown",
    data: data ? data.status : "unknown",
  };
  const limitations = [
    "CoinGecko data can be delayed, incomplete, or change after this report is generated.",
    "A top-wallet percentage can include exchanges, pools, burn addresses, or grouped wallets; it does not identify intent.",
    "Pool reserves and recorded sells describe recent market data, not a guarantee that your future sale will execute at a fair price.",
    "This report does not verify liquidity locking, creator wallet history, or token impersonation.",
  ];
  if (endpointStatus.info !== "ok" || endpointStatus.data !== "ok") {
    limitations.unshift("One CoinGecko endpoint was unavailable, so some findings are partial or unknown.");
  }

  return {
    schemaVersion: 1,
    token: {
      address,
      name: tokenName,
      symbol: tokenSymbol,
    },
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
    lead,
    counts,
    sections,
    limitations,
  };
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
  const priority = { concern: 0, unknown: 1, context: 2, clear: 3 };
  return (report.sections || [])
    .flatMap((section) => section.findings || [])
    .sort((left, right) => {
      const statusDifference = (priority[left.status] ?? 2) - (priority[right.status] ?? 2);
      if (statusDifference) return statusDifference;
      return FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
    });
}

function reportHeadlineForFindings(findings) {
  const concern = findings.find((finding) => finding.status === "concern");
  if (concern) {
    const messages = {
      "freeze-authority": ["You may not be able to move or sell these tokens.", "CoinGecko reports an active freeze authority. That capability could stop transfers when you need to move or sell."],
      "mint-authority": ["The token supply may be able to grow.", "CoinGecko reports an active mint authority. Creating more tokens could make each existing token represent a smaller share."],
      "selling-restrictions": ["Selling may be restricted.", "CoinGecko reports a selling-restriction indicator. Review the evidence before risking money."],
      "developer-holdings": ["A known developer-linked address could affect the price.", concern.summary || "CoinGecko reports holdings for an identified developer-linked address; this does not prove a sale is planned."],
    };
    return messages[concern.id] || ["One capability needs your attention.", concern.summary || "CoinGecko reported a finding that may affect your money."];
  }
  const unknown = findings.find((finding) => finding.status === "unknown");
  if (unknown) {
    return ["Some information is still missing.", `${unknown.technicalLabel || "One risk check"} is unknown because CoinGecko did not provide enough information. Missing information is not proof that the risk is absent.`];
  }
  return ["Review the evidence before you risk your money.", "No capability-level risk was reported by these checks. Market conditions can change, and this report does not guarantee a safe, profitable or sellable token."];
}

async function createPdf(report) {
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const pages = [];
  const colors = {
    ink: rgb(0.078, 0.141, 0.227),
    soft: rgb(0.325, 0.384, 0.463),
    green: rgb(0.114, 0.463, 0.376),
    amber: rgb(0.55, 0.39, 0.0),
    signal: rgb(0.949, 0.784, 0.294),
    line: rgb(0.847, 0.871, 0.859),
    paper: rgb(0.961, 0.965, 0.949),
    rust: rgb(0.710, 0.353, 0.251),
  };
  let page;
  let y;
  const margin = 48;
  const width = 612;
  const bottom = 46;
  const createPage = () => {
    page = document.addPage([width, 792]);
    pages.push(page);
    page.drawRectangle({ x: 0, y: 0, width, height: 792, color: rgb(1, 1, 1) });
    y = 746;
  };
  const ensureSpace = (height) => {
    if (!page || y - height < bottom) createPage();
  };
  const drawText = (text, options = {}) => {
    const value = trimPdfText(text, 250);
    page.drawText(value, { font: options.font || regular, size: options.size || 10, color: options.color || colors.ink, x: options.x || margin, y, lineHeight: options.lineHeight || 14 });
    y -= options.lineHeight || 14;
  };
  const drawWrapped = (text, options = {}) => {
    const size = options.size || 10;
    const lineHeight = options.lineHeight || size * 1.45;
    const maxChars = options.maxChars || Math.max(45, Math.floor(89 - (size - 9) * 3));
    const lines = wrapText(trimPdfText(text, 700), maxChars);
    ensureSpace(lines.length * lineHeight + 3);
    for (const line of lines) {
      page.drawText(line, { font: options.font || regular, size, color: options.color || colors.ink, x: options.x || margin, y });
      y -= lineHeight;
    }
    y -= options.after || 0;
  };
  const rule = () => {
    page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 0.7, color: colors.line });
    y -= 18;
  };

  createPage();
  page.drawRectangle({ x: margin, y: y - 12, width: 13, height: 13, color: colors.signal });
  page.drawText("BeforeYouBuy", { font: bold, size: 15, color: colors.ink, x: margin + 20, y: y - 10 });
  y -= 43;
  drawText("TOKEN CHECK REPORT", { font: bold, size: 8, color: colors.green, lineHeight: 11 });
  drawText(report.token.name || "Unknown token", { font: bold, size: 24, lineHeight: 29 });
  drawText(report.token.symbol ? report.token.symbol.toUpperCase() : "Solana token", { size: 11, color: colors.soft, lineHeight: 17 });
  drawWrapped(`Address: ${report.token.address}`, { size: 8.5, color: colors.soft, maxChars: 100, lineHeight: 12 });
  drawText(`Checked: ${new Date(report.checkedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC`, { size: 8.5, color: colors.soft, lineHeight: 12 });
  y -= 13;
  const findings = flattenReportFindings(report);
  const [headline, headlineSummary] = reportHeadlineForFindings(findings);
  drawText("REPORT HEADLINE", { font: bold, size: 8, color: colors.green, lineHeight: 12 });
  drawWrapped(headline, { font: bold, size: 13, maxChars: 76, lineHeight: 17, after: 2 });
  drawWrapped(headlineSummary, { size: 8.5, color: colors.soft, maxChars: 96, lineHeight: 12, after: 10 });
  drawText("PLAIN-ENGLISH FINDINGS", { font: bold, size: 8, color: colors.green, lineHeight: 12 });

  for (const finding of findings) {
    const lineColor = finding.status === "concern" ? colors.rust : finding.status === "clear" ? colors.green : finding.status === "context" ? colors.amber : colors.soft;
    const technical = finding.technical || {};
    const result = finding.result || findingResult(finding);
    ensureSpace(72);
    page.drawCircle({ x: margin + 4, y: y + 3, size: 3.5, color: lineColor });
    page.drawText(finding.statusLabel || displayStatus(finding.status), { font: bold, size: 7.5, color: lineColor, x: margin + 16, y });
    const resultWidth = bold.widthOfTextAtSize(result, 9);
    page.drawText(result, { font: bold, size: 9, color: lineColor, x: width - margin - resultWidth, y });
    y -= 13;
    drawText(finding.technicalLabel || technical.check || "Technical check", { font: bold, size: 7.5, color: colors.soft, lineHeight: 11 });
    drawWrapped(finding.question || finding.title, { font: bold, size: 10.5, maxChars: 92, lineHeight: 14 });
    drawWrapped(finding.summary, { size: 8.5, color: colors.soft, maxChars: 96, lineHeight: 12, after: 7 });
  }

  ensureSpace(90);
  rule();
  drawText("TECHNICAL EVIDENCE", { font: bold, size: 8, color: colors.green, lineHeight: 12 });
  drawWrapped("The section below preserves the evidence behind the plain-English explanations. Values are shown as reported by CoinGecko; missing values remain unknown.", { size: 8.5, color: colors.soft, maxChars: 96, lineHeight: 12, after: 9 });
  for (const finding of findings) {
    const tech = finding.technical || {};
    ensureSpace(77);
    drawText(`${finding.technicalLabel || tech.check || finding.title}: ${tech.displayValue || "Not reported"}`, { font: bold, size: 8.7, lineHeight: 12 });
    drawWrapped(`Technical check: ${tech.check || "Not reported"} | API field: ${tech.field || "Not reported"}`, { size: 7.6, color: colors.soft, maxChars: 115, lineHeight: 10 });
    drawWrapped(`Source: ${tech.source || "CoinGecko"} | Freshness: ${tech.freshness || "Not reported"}`, { size: 7.6, color: colors.soft, maxChars: 115, lineHeight: 10 });
    if (tech.supporting && tech.supporting.length) {
      drawWrapped(`Supporting data: ${tech.supporting.map((item) => `${item.label}: ${item.value}`).join("; ")}`, { size: 7.6, color: colors.soft, maxChars: 115, lineHeight: 10 });
    }
    drawWrapped(`Interpretation: ${tech.interpretation || "Not reported"}`, { size: 8, maxChars: 108, lineHeight: 11 });
    drawWrapped(`Limitation: ${tech.limitations || "Not reported"}`, { size: 8, color: colors.soft, maxChars: 108, lineHeight: 11, after: 5 });
  }

  ensureSpace(130);
  rule();
  drawText("LIMITATIONS", { font: bold, size: 8, color: colors.green, lineHeight: 12 });
  for (const limitation of report.limitations || []) {
    drawWrapped(`- ${limitation}`, { size: 8.2, color: colors.soft, maxChars: 104, lineHeight: 11, after: 2 });
  }
  ensureSpace(68);
  drawWrapped("These checks identify specific risks. They do not guarantee that a token is safe, profitable or sellable.", { font: bold, size: 8.3, maxChars: 102, lineHeight: 12, after: 7 });
  const link = report.checkAgainUrl || "";
  const linkText = "Check this token again: " + link;
  const linkY = y;
  page.drawText(trimPdfText(linkText, 100), { font: regular, size: 8.2, color: colors.green, x: margin, y });
  addPdfLink(page, document, linkText, margin, linkY - 2, regular.widthOfTextAtSize(trimPdfText(linkText, 100), 8.2), 12, link);
  y -= 15;
  page.drawText("Data source: CoinGecko", { font: regular, size: 8, color: colors.soft, x: margin, y });
  addPdfLink(page, document, "Data source: CoinGecko", margin, y - 2, regular.widthOfTextAtSize("Data source: CoinGecko", 8), 12, COINGECKO_ATTRIBUTION);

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
      const pdf = await createPdf(report);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="${String(report.token.symbol || report.token.name || "token").replace(/[^a-z0-9_-]+/gi, "-").toLowerCase()}-beforeyoubuy-report.pdf"`);
      res.setHeader("Cache-Control", "no-store");
      return res.end(Buffer.from(pdf));
    } catch {
      return reportError(res, 500, "temporary");
    }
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
  createPdf,
  isValidSolanaAddress,
  getPoolTradingSummary,
};
