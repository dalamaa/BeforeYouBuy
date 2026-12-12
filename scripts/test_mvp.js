/* eslint-disable no-console */

const assert = require("node:assert/strict");
const handler = require("../api/check-token");
const { PDFArray, PDFDocument, PDFName } = require("pdf-lib");

const ADDRESS = "So11111111111111111111111111111111111111112";
const OTHER_ADDRESS = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
const COCA_ADDRESS = "zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump";
const DJT_ADDRESS = "4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump";
const EDUCATIONAL_NOTE = "Recognize the name or image? That alone does not establish who created or endorses this token. Verify whether an official token exists and confirm its exact address through trusted official sources before spending money.";

function responseRecorder() {
  const headers = {};
  return {
    headers,
    statusCode: 200,
    body: null,
    setHeader(name, value) {
      headers[name] = value;
    },
    end(value) {
      this.body = value;
    },
  };
}

function makeInfo(address, overrides = {}) {
  return {
    data: {
      type: "token",
      id: `solana_${address}`,
      attributes: {
        address,
        name: "Fixture Token",
        symbol: "FIX",
        mint_authority: "yes",
        freeze_authority: "no",
        is_honeypot: "unknown",
        holders: {
          count: 100,
          distribution_percentage: { top_10: "61.5" },
        },
        developer_address: "Dev111111111111111111111111111111111111111",
        developer_holding_percentage: "12.5",
        last_updated: "2026-12-12T00:00:00Z",
        ...overrides,
      },
    },
  };
}

function makeData(address, overrides = {}) {
  return {
    data: {
      type: "token",
      id: `solana_${address}`,
      attributes: {
        name: "Fixture Token",
        symbol: "FIX",
        decimals: 6,
        total_reserve_in_usd: "1000",
        normalized_total_supply: "1000000",
        price_usd: "0.5",
        volume_usd: { h24: "1234" },
        last_updated: "2026-12-12T00:00:00Z",
        ...overrides,
      },
    },
    included: [
      {
        type: "pool",
        id: "solana_pool_fixture",
        attributes: {
          name: "FIX / SOL",
          address: "Pool111111111111111111111111111111111111111",
          reserve_in_usd: "250",
          pool_created_at: "2026-12-11T00:00:00Z",
          transactions: { h24: { buys: 8, sells: 6, buyers: 4, sellers: 3 } },
          volume_usd: { h24: "777" },
        },
        relationships: {
          base_token: { data: { id: `solana_${address}` } },
          quote_token: { data: { id: "solana_So11111111111111111111111111111111111111112" } },
        },
      },
    ],
  };
}

async function call(request) {
  const res = responseRecorder();
  await handler(request, res);
  return res;
}

function jsonBody(res) {
  return JSON.parse(Buffer.isBuffer(res.body) ? res.body.toString("utf8") : res.body);
}

function finding(report, sectionId, findingId) {
  return report.sections.find((section) => section.id === sectionId).findings.find((item) => item.id === findingId);
}

function screeningReport({ reserve = "20000", holderCount = 100, topTen = "40", developer = "0" } = {}) {
  return handler._test.makeReport({
    address: ADDRESS,
    info: { status: "ok", payload: makeInfo(ADDRESS, {
      mint_authority: "no",
      freeze_authority: "no",
      holders: { count: holderCount, distribution_percentage: { top_10: topTen } },
      developer_holding_percentage: developer,
    }) },
    data: { status: "ok", payload: makeData(ADDRESS, { total_reserve_in_usd: reserve }) },
    checkedAt: "2026-12-12T00:00:00Z",
    checkAgainUrl: "https://example.com/?address=test",
  });
}

function fixtureReport({ infoOverrides = {}, dataOverrides = {}, mutateData = null } = {}) {
  const dataPayload = makeData(ADDRESS, dataOverrides);
  if (mutateData) mutateData(dataPayload);
  return handler._test.makeReport({
    address: ADDRESS,
    info: { status: "ok", payload: makeInfo(ADDRESS, infoOverrides) },
    data: { status: "ok", payload: dataPayload },
    checkedAt: "2026-12-12T00:00:00Z",
    checkAgainUrl: "https://example.com/?address=test",
  });
}

async function main() {
  const originalFetch = global.fetch;
  const originalKey = process.env.COINGECKO_API_KEY;
  process.env.COINGECKO_API_KEY = "fixture-key";

  try {
    const calls = [];
    global.fetch = async (url, options) => {
      calls.push({ url, options });
      assert.equal(options.headers["x-cg-pro-api-key"], "fixture-key");
      return {
        ok: true,
        status: 200,
        async json() {
          return url.endsWith("/info") ? makeInfo(ADDRESS) : makeData(ADDRESS);
        },
      };
    };

    const live = await call({ method: "GET", url: `/api/check-token?address=${ADDRESS}`, headers: { host: "localhost:3000" } });
    assert.equal(live.statusCode, 200);
    const livePayload = jsonBody(live);
    assert.equal(calls.length, 2);
    assert.equal(livePayload.report.token.address, ADDRESS);
    assert.equal(livePayload.report.checkAgainUrl.includes(`address=${ADDRESS}`), true, "share URL should contain the public token address");
    assert.equal(finding(livePayload.report, "sudden-price-loss", "mint-authority").status, "concern");
    assert.equal(finding(livePayload.report, "control-over-tokens", "freeze-authority").status, "clear");
    assert.equal(finding(livePayload.report, "getting-money-back", "recent-selling").technical.displayValue, "6");
    assert.equal(finding(livePayload.report, "control-over-tokens", "freeze-authority").question, "Can someone freeze my tokens?");
    assert.equal(finding(livePayload.report, "getting-money-back", "recent-selling").result, "6 sells in 24h");
    assert.equal(finding(livePayload.report, "sudden-price-loss", "holder-concentration").resultDetail, "approximately 615,000 tokens · estimated at approximately $307,500");
    assert.equal(finding(livePayload.report, "sudden-price-loss", "developer-holdings").resultDetail, "125,000 tokens · estimated at $62,500");
    assert.equal(finding(livePayload.report, "getting-money-back", "recent-selling").resultDetail, "8 buys · 3 sellers reported · $777 volume");
    assert.equal(livePayload.report.lead.label, "Bottom line");
    assert.equal(livePayload.report.lead.title, "High risk — proceed with caution");
    assert.ok(livePayload.report.lead.why.length <= 2, "bottom-line reasons should stay concise");
    assert.doesNotMatch(livePayload.report.lead.summary, /does not identify separate people|common control|intent/i);
    assert.match(livePayload.report.lead.summary, /concentrated|trading reserves|developer-linked/i);
    assert.match(livePayload.report.lead.interpretation, /small sale|trading (reserve|money)|initial money/i);
    assert.equal(livePayload.report.nextSteps.length, 1);
    assert.equal(finding(livePayload.report, "control-over-tokens", "freeze-authority").statusLabel, "Disabled");
    assert.equal(finding(livePayload.report, "control-over-tokens", "freeze-authority").statusTone, "clear");
    assert.equal(finding(livePayload.report, "sudden-price-loss", "holder-concentration").statusLabel, "Supply is concentrated");
    assert.equal(finding(livePayload.report, "getting-money-back", "pool-reserves").statusLabel, "Thin trading market");
    assert.equal(finding(livePayload.report, "getting-money-back", "recent-selling").statusLabel, "Recent activity reported");
    assert.equal(finding(livePayload.report, "getting-money-back", "selling-restrictions").statusLabel, "Not verified");
    assert.deepEqual(livePayload.report.counts, { concern: 4, clear: 1, context: 1, unknown: 1 });
    assert.equal(JSON.stringify(livePayload).includes("fixture-key"), false);

    const apiCallCountBeforeSample = calls.length;
    const sample = await call({ method: "GET", url: "/api/check-token?sample=blueberry", headers: { host: "localhost:3000" } });
    assert.equal(sample.statusCode, 200);
    const sampleReport = jsonBody(sample).report;
    assert.equal(calls.length, apiCallCountBeforeSample, "fictional sample must not call CoinGecko");
    assert.equal(sampleReport.isFictional, true);
    assert.equal(finding(sampleReport, "sudden-price-loss", "holder-concentration").status, "concern");
    assert.equal(finding(sampleReport, "sudden-price-loss", "holder-concentration").result, "78%");
    assert.equal(sampleReport.lead.title, "High risk — proceed with caution");
    assert.equal(sampleReport.nextSteps.length, 1);
    assert.equal(finding(sampleReport, "sudden-price-loss", "holder-concentration").technical.source, "Simulated example data");
    assert.deepEqual(sampleReport.limitations, []);
    assert.equal(sampleReport.disclaimer, "This report summarizes available token data at the time checked. It identifies warning signs but cannot guarantee safety, future value or successful sales.");
    assert.doesNotMatch(JSON.stringify(sampleReport), /Actual CoinGecko value/);
    assert.doesNotMatch(JSON.stringify(sampleReport), /CoinGecko (recorded|reported|reports|flagged)/);
    assert.doesNotMatch(JSON.stringify(sampleReport), /marked value|seller counts/);
    assert.equal(handler._test.formatReadableTokenQuantity(780000), "780,000 tokens");
    assert.equal(handler._test.formatReadableTokenQuantity(35_540_000_000_000), "35.54 trillion tokens");
    assert.equal(handler._test.formatReadableUsd(18420), "$18,420");
    assert.equal(handler._test.formatReadableUsd(0.934426953652359), "$0.93");

    delete process.env.COINGECKO_API_KEY;
    const missingConfig = await call({ method: "GET", url: `/api/check-token?address=${OTHER_ADDRESS}`, headers: { host: "localhost:3000" } });
    assert.equal(missingConfig.statusCode, 503);
    assert.equal(jsonBody(missingConfig).error.code, "server_config");
    process.env.COINGECKO_API_KEY = "fixture-key";

    const invalid = await call({ method: "GET", url: "/api/check-token?address=not-an-address", headers: { host: "localhost:3000" } });
    assert.equal(invalid.statusCode, 400);
    assert.equal(jsonBody(invalid).error.code, "invalid");

    const notFoundFetch = global.fetch;
    global.fetch = async () => ({ ok: false, status: 404, async json() { return {}; } });
    const notFound = await call({ method: "GET", url: `/api/check-token?address=${OTHER_ADDRESS}`, headers: { host: "localhost:3000" } });
    assert.equal(notFound.statusCode, 404);
    assert.equal(jsonBody(notFound).error.code, "not_found");
    global.fetch = notFoundFetch;

    const partialAddress = "6oPDmmj8zknwyLeEcLiSwqoJR4SMoKZYLaWWYCuRpump";
    global.fetch = async (url) => {
      if (url.endsWith("/info")) {
        return { ok: true, status: 200, async json() { return makeInfo(partialAddress, { holders: { count: null, distribution_percentage: { top_10: null } }, developer_holding_percentage: null }); } };
      }
      return { ok: false, status: 503, async json() { return {}; } };
    };
    const partial = await call({ method: "GET", url: `/api/check-token?address=${partialAddress}`, headers: { host: "localhost:3000" } });
    assert.equal(partial.statusCode, 200);
    const partialPayload = jsonBody(partial).report;
    assert.equal(partialPayload.partial, true);
    assert.equal(finding(partialPayload, "sudden-price-loss", "developer-holdings").status, "unknown");
    assert.equal(finding(partialPayload, "sudden-price-loss", "holder-concentration").status, "unknown");

    const direct = handler._test.makeReport({
      address: ADDRESS,
      info: { status: "ok", payload: makeInfo(ADDRESS, { holders: { count: 0, distribution_percentage: { top_10: null } }, developer_holding_percentage: "0" }) },
      data: { status: "ok", payload: makeData(ADDRESS) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(finding(direct, "sudden-price-loss", "holder-concentration").status, "concern");
    assert.equal(finding(direct, "sudden-price-loss", "holder-concentration").concernLevel, "heightened");
    assert.equal(finding(direct, "sudden-price-loss", "developer-holdings").status, "clear");
    assert.equal(finding(direct, "sudden-price-loss", "developer-holdings").technical.displayValue, "0");
    assert.equal(finding(direct, "sudden-price-loss", "developer-holdings").resultDetail, "0 tokens · estimated at $0");
    assert.equal(direct.educationalNote, null);

    const lowHoldersWithoutConcentration = handler._test.makeReport({
      address: ADDRESS,
      info: { status: "ok", payload: makeInfo(ADDRESS, { holders: { count: 5, distribution_percentage: { top_10: null } } }) },
      data: { status: "ok", payload: makeData(ADDRESS) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    const lowHolderFinding = finding(lowHoldersWithoutConcentration, "sudden-price-loss", "holder-concentration");
    assert.equal(lowHolderFinding.status, "concern");
    assert.equal(lowHolderFinding.concernLevel, "heightened");
    assert.equal(lowHolderFinding.result, "5 holders reported");

    const cocaReport = handler._test.makeReport({
      address: COCA_ADDRESS,
      info: { status: "ok", payload: makeInfo(COCA_ADDRESS) },
      data: { status: "ok", payload: makeData(COCA_ADDRESS) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(cocaReport.educationalNote, EDUCATIONAL_NOTE);

    const djtReport = handler._test.makeReport({
      address: DJT_ADDRESS,
      info: { status: "ok", payload: makeInfo(DJT_ADDRESS) },
      data: { status: "ok", payload: makeData(DJT_ADDRESS) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(djtReport.educationalNote, EDUCATIONAL_NOTE);

    const noPrice = handler._test.makeReport({
      address: ADDRESS,
      info: { status: "ok", payload: makeInfo(ADDRESS) },
      data: { status: "ok", payload: makeData(ADDRESS, { price_usd: null }) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(finding(noPrice, "sudden-price-loss", "holder-concentration").resultDetail, "approximately 615,000 tokens · estimated dollar value unavailable");
    assert.equal(finding(noPrice, "sudden-price-loss", "developer-holdings").resultDetail, "125,000 tokens · estimated dollar value unavailable");

    const smallMarket = handler._test.makeReport({
      address: ADDRESS,
      info: { status: "ok", payload: makeInfo(ADDRESS, { holders: { count: 2, distribution_percentage: { top_10: "100" } }, developer_holding_percentage: "4.96" }) },
      data: { status: "ok", payload: makeData(ADDRESS, { total_reserve_in_usd: "0.93", price_usd: "0.0000000005211237312" }) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(finding(smallMarket, "getting-money-back", "pool-reserves").status, "concern");
    assert.equal(finding(smallMarket, "sudden-price-loss", "holder-concentration").status, "concern");
    assert.equal(finding(smallMarket, "sudden-price-loss", "developer-holdings").status, "context");
    assert.equal(finding(smallMarket, "getting-money-back", "pool-reserves").concernLevel, "heightened");
    assert.equal(finding(smallMarket, "sudden-price-loss", "holder-concentration").concernLevel, "heightened");
    assert.notEqual(finding(smallMarket, "sudden-price-loss", "holder-concentration").technical.supporting.find((item) => item.label === "Current token price").value, "$0");
    assert.equal(smallMarket.lead.title, "Avoid this token for now");
    assert.equal(smallMarket.lead.why[0], "This token has just $0.93 in reported trading reserves and only 2 reported holders.");
    assert.ok(smallMarket.lead.why.length <= 2, "small-market reasons should stay concise");
    assert.equal(smallMarket.lead.moneyConsequence, "Even a small investment could be difficult to sell. You may struggle to get your money back.");

    const tinyReserve = handler._test.makeReport({
      address: ADDRESS,
      info: { status: "ok", payload: makeInfo(ADDRESS) },
      data: { status: "ok", payload: makeData(ADDRESS, { total_reserve_in_usd: "0.0000001" }) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(finding(tinyReserve, "getting-money-back", "pool-reserves").result, "$0.0000001");

    const activeAuthorities = handler._test.makeReport({
      address: ADDRESS,
      info: { status: "ok", payload: makeInfo(ADDRESS, { mint_authority: "yes", freeze_authority: "yes" }) },
      data: { status: "ok", payload: makeData(ADDRESS) },
      checkedAt: "2026-12-12T00:00:00Z",
      checkAgainUrl: "https://example.com/?address=test",
    });
    assert.equal(finding(activeAuthorities, "sudden-price-loss", "mint-authority").statusLabel, "More tokens can be created");
    assert.equal(finding(activeAuthorities, "control-over-tokens", "freeze-authority").statusLabel, "Tokens can be frozen");
    assert.match(activeAuthorities.lead.interpretation, /small sale|trading (reserve|money)|initial money/i);
    assert.match(finding(activeAuthorities, "sudden-price-loss", "mint-authority").summary, /create more tokens/i);
    assert.match(finding(activeAuthorities, "control-over-tokens", "freeze-authority").summary, /freeze/i);

    const controlOnly = fixtureReport({
      infoOverrides: { mint_authority: "yes", freeze_authority: "yes", is_honeypot: "no", developer_holding_percentage: "0", holders: { count: 1000, distribution_percentage: { top_10: "40" } } },
      dataOverrides: { total_reserve_in_usd: "20000" },
    });
    assert.equal(controlOnly.lead.title, "Important control risks identified");
    assert.match(controlOnly.lead.interpretation, /control over the token could freeze/i);

    const zeroActivity = fixtureReport({
      infoOverrides: { holders: { count: 2, distribution_percentage: { top_10: "100" } }, is_honeypot: "no" },
      dataOverrides: { total_reserve_in_usd: "55200" },
      mutateData: (payload) => {
        payload.data.attributes.volume_usd = { h24: "0" };
        payload.included[0].attributes.transactions.h24 = { buys: 0, sells: 0, buyers: 0, sellers: 0 };
        payload.included[0].attributes.volume_usd = { h24: "0" };
      },
    });
    assert.equal(zeroActivity.lead.title, "Avoid this token for now");
    assert.equal(finding(zeroActivity, "getting-money-back", "recent-selling").statusLabel, "No recent selling activity");
    assert.match(finding(zeroActivity, "getting-money-back", "recent-selling").summary, /struggle to sell/i);

    const insufficientData = fixtureReport({
      infoOverrides: {
        mint_authority: null,
        freeze_authority: null,
        is_honeypot: "unknown",
        holders: null,
        developer_address: null,
        developer_holding_percentage: null,
      },
      mutateData: (payload) => {
        payload.included = [];
        payload.data.attributes.total_reserve_in_usd = null;
        payload.data.attributes.volume_usd = { h24: null };
      },
    });
    assert.equal(insufficientData.lead.title, "Not enough information — avoid for now");
    assert.ok(insufficientData.lead.unanswered.length >= 3);

    const healthyMarket = fixtureReport({
      infoOverrides: { mint_authority: "no", freeze_authority: "no", is_honeypot: "no", developer_holding_percentage: "0" },
      dataOverrides: { total_reserve_in_usd: "20000" },
    });
    assert.equal(healthyMarket.lead.title, "No major concerns found");
    assert.match(finding(healthyMarket, "getting-money-back", "recent-selling").statusLabel, /Recent activity/);

    const reserveAtConcernBoundary = finding(screeningReport({ reserve: "10000" }), "getting-money-back", "pool-reserves");
    const reserveConcern = finding(screeningReport({ reserve: "9999.99" }), "getting-money-back", "pool-reserves");
    const reserveAtHeightenedBoundary = finding(screeningReport({ reserve: "1000" }), "getting-money-back", "pool-reserves");
    const reserveHeightened = finding(screeningReport({ reserve: "999.99" }), "getting-money-back", "pool-reserves");
    assert.equal(reserveAtConcernBoundary.status, "context");
    assert.equal(reserveConcern.concernLevel, "concern");
    assert.equal(reserveAtHeightenedBoundary.concernLevel, "concern");
    assert.equal(reserveHeightened.concernLevel, "heightened");

    const holderAtConcernBoundary = finding(screeningReport({ holderCount: 100 }), "sudden-price-loss", "holder-concentration");
    const holderConcern = finding(screeningReport({ holderCount: 99 }), "sudden-price-loss", "holder-concentration");
    const holderAtHeightenedBoundary = finding(screeningReport({ holderCount: 10 }), "sudden-price-loss", "holder-concentration");
    const holderHeightened = finding(screeningReport({ holderCount: 9 }), "sudden-price-loss", "holder-concentration");
    assert.equal(holderAtConcernBoundary.status, "context");
    assert.equal(holderConcern.concernLevel, "concern");
    assert.equal(holderAtHeightenedBoundary.concernLevel, "concern");
    assert.equal(holderHeightened.concernLevel, "heightened");

    const concentrationAtConcernBoundary = finding(screeningReport({ topTen: "50" }), "sudden-price-loss", "holder-concentration");
    const concentrationConcern = finding(screeningReport({ topTen: "50.01" }), "sudden-price-loss", "holder-concentration");
    const concentrationAtHeightenedBoundary = finding(screeningReport({ topTen: "80" }), "sudden-price-loss", "holder-concentration");
    const concentrationHeightened = finding(screeningReport({ topTen: "80.01" }), "sudden-price-loss", "holder-concentration");
    assert.equal(concentrationAtConcernBoundary.status, "context");
    assert.equal(concentrationConcern.status, "context");
    assert.equal(concentrationConcern.concernLevel, null);
    assert.equal(concentrationAtHeightenedBoundary.status, "context");
    assert.equal(concentrationAtHeightenedBoundary.concernLevel, null);
    assert.equal(concentrationHeightened.concernLevel, "heightened");

    const developerAtConcernBoundary = finding(screeningReport({ developer: "9.99" }), "sudden-price-loss", "developer-holdings");
    const developerConcern = finding(screeningReport({ developer: "10" }), "sudden-price-loss", "developer-holdings");
    const developerHeightened = finding(screeningReport({ developer: "25" }), "sudden-price-loss", "developer-holdings");
    assert.equal(developerAtConcernBoundary.status, "context");
    assert.equal(developerConcern.concernLevel, "concern");
    assert.equal(developerHeightened.concernLevel, "heightened");
    assert.match(developerHeightened.technical.classificationBasis, /BeforeYouBuy screening rule/);

    const pdf = await handler._test.createPdf(direct);
    assert.equal(Buffer.from(pdf).subarray(0, 4).toString("ascii"), "%PDF");
    assert.equal(Buffer.from(pdf).includes(Buffer.from("fixture-key")), false);
    const parsedPdf = await PDFDocument.load(pdf);
    const hasClickableLink = parsedPdf.getPages().some((page) => {
      const annotations = page.node.lookupMaybe(PDFName.of("Annots"), PDFArray);
      return Boolean(annotations && annotations.size() > 0);
    });
    assert.equal(hasClickableLink, true, "PDF should contain a clickable link annotation");

    const cocaPdf = await handler._test.createPdf(cocaReport);
    assert.equal(Buffer.from(cocaPdf).subarray(0, 4).toString("ascii"), "%PDF");
    const unrelatedPdf = await handler._test.createPdf({ ...cocaReport, token: { ...cocaReport.token, address: ADDRESS } });
    assert.equal(Buffer.from(unrelatedPdf).subarray(0, 4).toString("ascii"), "%PDF");
    if (process.env.PDF_OUTPUT) {
      require("node:fs").writeFileSync(process.env.PDF_OUTPUT, Buffer.from(pdf));
    }

    console.log("MVP backend fixture tests passed: auth header, report normalization, invalid input, 404, partial data, null vs zero, and PDF output.");
  } finally {
    global.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.COINGECKO_API_KEY;
    else process.env.COINGECKO_API_KEY = originalKey;
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
