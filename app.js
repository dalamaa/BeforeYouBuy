const form = document.querySelector("#token-form");
const input = document.querySelector("#token-address");
const error = document.querySelector("#address-error");
const button = document.querySelector("#check-button");
const toast = document.querySelector("#toast");
const reportSection = document.querySelector("#report-preview");
const reportTitle = document.querySelector("#report-title");
const liveShell = document.querySelector("#live-report-shell");
const liveContent = document.querySelector("#live-report-content");
const liveStatus = document.querySelector("#live-report-status");
const reportActions = document.querySelector(".report-actions");
const demoNavigation = document.querySelector("#demo-report-navigation");
const openShareDialogButton = document.querySelector("#open-share-dialog");
const shareDialog = document.querySelector("#share-dialog");
const closeShareDialogButton = document.querySelector("#close-share-dialog");
const sharePlatformLinks = document.querySelector("#share-platform-links");
const moreShareOptionsButton = document.querySelector("#more-share-options");
const shareImagePreview = document.querySelector("#share-image-preview");
const shareImageStatus = document.querySelector("#share-image-status");
const downloadShareImageLink = document.querySelector("#download-share-image");
const shareImageButton = document.querySelector("#share-image-button");
const copyShareImageButton = document.querySelector("#copy-share-image-button");
const downloadPdfButton = document.querySelector("#download-pdf-button");
const exampleTokenButton = document.querySelector("#try-example-button");
const inspectorMascot = document.querySelector(".inspector-mascot");
const mascotStatus = document.querySelector("#mascot-status");
const isSamplePage = document.body && document.body.dataset.page === "sample-report";

const API_ENDPOINT = "/api/check-token";
const SOLANA_ADDRESS_PATTERN = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const EXAMPLE_TOKEN_ADDRESS = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
let activeReport = null;
let isChecking = false;
let toastTimer;
let reportRequestId = 0;
let activeDemoMode = false;
let activeDemoIndex = null;
let shareDialogReturnFocus = null;
let shareImageBlob = null;
let shareImageObjectUrl = null;

const DEMO_TOKENS = Array.isArray(window.BEFORE_YOU_BUY_DEMO_TOKENS) ? window.BEFORE_YOU_BUY_DEMO_TOKENS : [];
const DEMO_INDEX_BY_ADDRESS = new Map(DEMO_TOKENS.map((token, index) => [token.address, index]));

const MASCOT_STATES = {
  idle: "Hand me the address.",
  checking: "Checking the details…",
  ready: "Here’s what I found.",
};

const ERROR_COPY = {
  empty: "Paste the token address first so we know what to check.",
  invalid: "That doesn't look like a Solana token address. Ask the person recommending the token to send you its address again.",
  not_found: "We couldn't find market or security data for this token. Without that information, don't risk money on it yet.",
  server_config: "The checker is temporarily unavailable because it isn't connected to CoinGecko. Please try again later.",
  rate_limit: "Too many checks are happening right now. Please try again in a moment.",
  temporary: "I couldn't complete the check right now. Please try again.",
};

const ERROR_HEADINGS = {
  empty: "Enter a token address to begin.",
  invalid: "Check the token address and try again.",
  not_found: "We couldn't find this token.",
  server_config: "The live checker is temporarily unavailable.",
  rate_limit: "Checks are busy right now.",
  temporary: "This check couldn't be completed.",
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
}

function setError(message) {
  error.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function setMascotState(state) {
  if (!inspectorMascot || !mascotStatus) return;
  const label = MASCOT_STATES[state] || MASCOT_STATES.idle;
  inspectorMascot.classList.remove("is-idle", "is-checking", "is-ready");
  inspectorMascot.classList.add(`is-${state}`);
  mascotStatus.textContent = label;
}

function requestErrorMessage(response, payload) {
  const code = requestErrorCode(response, payload);
  return ERROR_COPY[code] || ERROR_COPY.temporary;
}

function requestErrorCode(response, payload) {
  const code = payload && payload.error ? payload.error.code : "";
  if (code) return code;
  if (response.status === 404) return "not_found";
  if (response.status === 429) return "rate_limit";
  if (response.status === 401 || response.status === 403 || response.status === 503) return "server_config";
  return "temporary";
}

function setLoading(isLoading) {
  button.classList.toggle("is-loading", isLoading);
  button.disabled = isLoading;
  exampleTokenButton.disabled = isLoading;
  if (isLoading) {
    reportActions.hidden = true;
    button.setAttribute("aria-disabled", "true");
    button.querySelector(".button-label").textContent = "Checking CoinGecko";
  } else {
    button.removeAttribute("aria-disabled");
    button.querySelector(".button-label").textContent = "Check this token";
  }
}

function scrollToReport() {
  const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const target = liveShell && !liveShell.hidden ? liveShell : reportSection;
  target.scrollIntoView({ behavior: scrollBehavior, block: "start" });
}

function clearReportState({ clearUrl = false } = {}) {
  activeReport = null;
  liveShell.hidden = true;
  liveContent.innerHTML = "";
  liveStatus.textContent = "";
  reportTitle.textContent = "What could happen to your money?";
  reportActions.hidden = true;
  if (clearUrl) {
    const url = new URL(window.location.href);
    url.searchParams.delete("address");
    url.searchParams.delete("demo");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }
}

function getShareUrl(address) {
  const url = new URL(window.location.href);
  url.hash = "";
  url.search = "";
  url.searchParams.set("address", address);
  return url.toString();
}

function getReportUrl(address, demo = false) {
  const url = new URL(window.location.href);
  url.hash = "report-preview";
  url.search = "";
  url.searchParams.set("address", address);
  if (demo) url.searchParams.set("demo", "1");
  return `${url.pathname}${url.search}${url.hash}`;
}

function renderDemoNavigation({ loading = false } = {}) {
  if (!demoNavigation || !activeDemoMode || !DEMO_TOKENS.length || activeDemoIndex === null) {
    if (demoNavigation) {
      demoNavigation.hidden = true;
      demoNavigation.innerHTML = "";
    }
    return;
  }
  const current = DEMO_TOKENS[activeDemoIndex];
  demoNavigation.hidden = false;
  demoNavigation.innerHTML = `<span class="demo-report-navigation-label">Live demo</span>
    <div class="demo-report-tabs" role="tablist" aria-label="Live demo tokens">
      ${DEMO_TOKENS.map((token, index) => `<button class="demo-report-tab" type="button" role="tab" data-demo-index="${index}" aria-selected="${index === activeDemoIndex ? "true" : "false"}" aria-current="${index === activeDemoIndex ? "true" : "false"}"${index === activeDemoIndex && loading ? " aria-busy=\"true\"" : ""}>${escapeHtml(token.symbol || token.name)}</button>`).join("")}
    </div>
    <div class="demo-report-navigation-controls">
      <button class="demo-report-step" type="button" data-demo-direction="previous" aria-label="Previous demo token"${activeDemoIndex === 0 ? " disabled" : ""}>‹</button>
      <span class="demo-report-position">${activeDemoIndex + 1} of ${DEMO_TOKENS.length}${loading ? " · checking" : ""}</span>
      <button class="demo-report-step" type="button" data-demo-direction="next" aria-label="Next demo token"${activeDemoIndex === DEMO_TOKENS.length - 1 ? " disabled" : ""}>›</button>
    </div>
    <a class="demo-report-all" href="/demo/">All demo tokens</a>`;
  if (current) demoNavigation.setAttribute("aria-label", `Live demo navigation, ${current.name}`);
}

function demoIndexForAddress(address) {
  const index = DEMO_INDEX_BY_ADDRESS.get(address);
  return Number.isInteger(index) ? index : null;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "time unavailable";
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function riskIcon(status) {
  if (status === "concern") {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 3.5 21 20H3l9-16.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" /><path d="M12 9v4.5M12 17.1v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>`;
  }
  if (status === "clear") {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m5.5 12.1 4.1 4.1L18.7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
  }
  if (status === "context") {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6" /><path d="M12 10.2v5.1M12 7.7v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>`;
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M9.5 9a2.6 2.6 0 1 1 4.5 1.8c-.9.8-2 1.1-2 2.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /><circle cx="12" cy="16.8" r=".8" fill="currentColor" /></svg>`;
}

function renderSupporting(supporting) {
  if (!Array.isArray(supporting) || !supporting.length) return "";
  return `<div class="technical-supporting"><span>Supporting data</span>${supporting
    .map((item) => `<div><strong>${escapeHtml(item.label)}</strong><span>${escapeHtml(item.value)}</span></div>`)
    .join("")}</div>`;
}

function renderTechnicalEvidence(finding, report = null) {
  const technical = finding.technical || {};
  const fictional = Boolean(report && report.isFictional);
  const docs = technical.docsUrl ? `<a href="${escapeHtml(technical.docsUrl)}" target="_blank" rel="noreferrer">CoinGecko documentation</a>` : "";
  return `<details class="evidence-details">
    <summary>
      <span class="details-label details-more">More details</span>
      <span class="details-label details-hide">Hide details</span>
    </summary>
    <div class="evidence-content technical-evidence">
      <div class="technical-value"><span>${fictional ? "Example value" : "Actual CoinGecko value"}</span><strong>${escapeHtml(technical.displayValue || "Not reported")}</strong></div>
      <dl class="technical-grid">
        <div><dt>Technical check</dt><dd>${escapeHtml(technical.check || "Not reported")}</dd></div>
        <div><dt>API field</dt><dd>${escapeHtml(technical.field || "Not reported")}</dd></div>
        <div><dt>Data source</dt><dd>${escapeHtml(technical.source || (fictional ? "Simulated example data" : "CoinGecko"))}</dd></div>
        <div><dt>Freshness</dt><dd>${escapeHtml(technical.freshness || "Not reported")}</dd></div>
        <div><dt>Classification basis</dt><dd>${escapeHtml(technical.classificationBasis || "CoinGecko-reported evidence")}</dd></div>
      </dl>
      ${renderSupporting(technical.supporting)}
      <p><span>Interpretation</span>${escapeHtml(technical.interpretation || "Not reported")}</p>
      <p><span>Limitation</span>${escapeHtml(technical.limitations || "Not reported")}</p>
      ${docs}
    </div>
  </details>`;
}

const FINDING_ORDER = [
  "freeze-authority",
  "mint-authority",
  "selling-restrictions",
  "holder-concentration",
  "developer-holdings",
  "pool-reserves",
  "recent-selling",
];

const STATUS_PRIORITY = { heightened: 0, concern: 1, unknown: 2, context: 3, clear: 4 };

function flattenFindings(report) {
  return (report.sections || [])
    .flatMap((section) => section.findings || [])
    .sort((left, right) => {
      const leftRank = left.concernLevel || left.status;
      const rightRank = right.concernLevel || right.status;
      const statusDifference = (STATUS_PRIORITY[leftRank] ?? 3) - (STATUS_PRIORITY[rightRank] ?? 3);
      if (statusDifference) return statusDifference;
      return FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
    });
}

function findingResult(finding) {
  if (finding.result) return finding.result;
  return finding.technical && finding.technical.displayValue ? finding.technical.displayValue : "Unknown";
}

function renderInspectorMascot() {
  return `<svg class="report-inspector-art" viewBox="-1 -1 150 123" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M111 57h29c2.8 0 5 2.2 5 5v43c0 2.8-2.2 5-5 5h-29c-2.8 0-5-2.2-5-5V62c0-2.8 2.2-5 5-5Z" fill="#FBF7EE" stroke="#14243A" stroke-width="2" />
    <path d="M115 67h20M115 75h20M115 83h14" stroke="#B7C4C5" stroke-width="2" stroke-linecap="round" />
    <path d="M116 54h18v8h-18v-8Z" fill="#F2C84B" stroke="#14243A" stroke-width="2" />
    <path d="M42 52c-3 8-3 21 2 30 5 9 15 15 28 15s24-6 29-16c4-8 4-20 0-29H42Z" fill="#F8E8C9" stroke="#14243A" stroke-width="2" />
    <path d="M45 80c4 8 13 17 27 17 13 0 22-8 28-17-3 15-13 25-28 25-15 0-25-9-27-25Z" fill="#FBF7EE" stroke="#14243A" stroke-width="2" stroke-linejoin="round" />
    <path d="M52 62c5-4 12-4 17 0M77 60c5-5 12-4 17 1" stroke="#14243A" stroke-width="2" stroke-linecap="round" />
    <circle cx="61" cy="68" r="8" fill="#E5F0F3" stroke="#14243A" stroke-width="2" />
    <circle cx="84" cy="68" r="8" fill="#E5F0F3" stroke="#14243A" stroke-width="2" />
    <path d="M69 68h7M53 68h-4M92 68h4" stroke="#14243A" stroke-width="2" stroke-linecap="round" />
    <path d="M69 79c4 3 10 3 14 0" stroke="#B55A40" stroke-width="2" stroke-linecap="round" />
    <path d="M42 52c3-15 1-29 8-39C56 3 67 1 77 7c7 5 12 6 19 1-3 12-10 20-19 26-9 6-14 12-16 20Z" fill="#203B5B" stroke="#FBF7EE" stroke-width="2" stroke-linejoin="round" />
    <path d="M35 51c-12-3-24 0-31 9 14 7 31 6 47 0 13-5 26-7 39-3 16 5 31 4 43-4-10-10-25-14-39-11-18 4-34 14-48 13-4 0-8-2-11-4Z" fill="#203B5B" stroke="#14243A" stroke-width="2" stroke-linejoin="round" />
    <path d="M43 37c9-6 18-9 29-8 8 1 15 4 22 8-3 4-7 7-11 9-12-5-24-5-37 1l-7-3 4-7Z" fill="#F2C84B" stroke="#14243A" stroke-width="2" stroke-linejoin="round" />
    <path d="M12 103c4-9 13-15 24-15 8 0 15 3 20 9l-4 17H9l3-11Z" fill="#2B5073" stroke="#14243A" stroke-width="2" />
    <g class="mascot-magnifier"><circle cx="121" cy="82" r="15" fill="#E5F0F3" stroke="#F2C84B" stroke-width="4" /><path d="m132 93 15 18" stroke="#F2C84B" stroke-width="5" stroke-linecap="round" /></g>
  </svg>`;
}

function findingTopicIcon(id) {
  const icons = {
    "selling-restrictions": `<svg viewBox="0 0 48 48" fill="none"><path d="M10 39V12h28v27" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/><path d="M7 39h34M15 12V8h18v4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M27 30.5a5.5 5.5 0 1 0 11 0v-2a5.5 5.5 0 1 0-11 0v2Z" fill="#F2C84B" stroke="currentColor" stroke-width="2.1"/><path d="M32.5 34v3M32.5 27v4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    "holder-concentration": `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="15" stroke="currentColor" stroke-width="2.3"/><path d="M24 24V9a15 15 0 0 1 14.3 19.5L24 24Z" fill="#F2C84B" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/><path d="M24 24 38.3 28.5" stroke="currentColor" stroke-width="2.3"/></svg>`,
    "pool-reserves": `<svg viewBox="0 0 48 48" fill="none"><path d="M10 14h28v25H10z" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/><path d="M10 25c4 3 7-3 11 0s7 3 11 0 7 3 6 0" stroke="#F2C84B" stroke-width="3" stroke-linecap="round"/><path d="M16 9c0-2 2-3 3-5M25 9c0-2 2-3 3-5M34 9c0-2 2-3 3-5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    "recent-selling": `<svg viewBox="0 0 48 48" fill="none"><path d="M8 17h29M31 11l6 6-6 6M40 31H11M17 25l-6 6 6 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 17h10M30 31h10" stroke="#F2C84B" stroke-width="3.4" stroke-linecap="round"/></svg>`,
    "freeze-authority": `<svg viewBox="0 0 48 48" fill="none"><path d="m24 8 4 5 6-1-1 6 5 4-5 4 1 6-6-1-4 5-4-5-6 1 1-6-5-4 5-4-1-6 6 1 4-5Z" fill="#DDECF0" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 15v18M17 19l14 10M31 19 17 29M15 24h18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    "mint-authority": `<svg viewBox="0 0 48 48" fill="none"><path d="M13 34h22M16 34V22h16v12M12 39h24" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 22v-5h8v5" stroke="currentColor" stroke-width="2.3"/><circle cx="24" cy="12" r="6" fill="#F2C84B" stroke="currentColor" stroke-width="2.2"/><path d="M24 9v6M21 12h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    "developer-holdings": `<svg viewBox="0 0 48 48" fill="none"><circle cx="18" cy="14" r="5" fill="#F8E8C9" stroke="currentColor" stroke-width="2.2"/><path d="M9 31c0-6 4-10 9-10s9 4 9 10v5H9v-5Z" fill="#DDECF0" stroke="currentColor" stroke-width="2.2"/><path d="m28 27 5-5 8 8-5 5-8-8Z" fill="#F2C84B" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M30 25 27 22M38 33l3 3" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
  };
  return icons[id] || icons["selling-restrictions"];
}

function getReportHeadline(report, findings) {
  const completed = findings.filter((finding) => finding.status !== "unknown").length;
  const summary = report.lead?.summary || "The available data returned the findings shown below.";
  return {
    label: report.lead?.label || "Bottom line",
    title: report.lead?.title || `${completed} of ${findings.length} checks complete.`,
    summary,
    why: Array.isArray(report.lead?.why) && report.lead.why.length ? report.lead.why.slice(0, 2) : [summary],
  };
}

function renderReportHeadline(report, findings) {
  const headline = getReportHeadline(report, findings);
  const moneyConsequence = report.lead?.moneyConsequence || report.lead?.interpretation || "";
  return `<div class="report-headline">
    <div class="report-headline-copy"><p class="report-headline-label">${escapeHtml(headline.label)}</p><h2>${escapeHtml(headline.title)}</h2><div class="report-headline-section"><p class="report-headline-section-label">Why?</p><p class="report-headline-summary">${escapeHtml(headline.why.join(" "))}</p></div>${moneyConsequence ? `<div class="report-headline-section"><p class="report-headline-section-label">What this means for your money</p><p class="report-headline-interpretation">${escapeHtml(moneyConsequence)}</p></div>` : ""}</div>
    <div class="report-inspector" aria-hidden="true">${renderInspectorMascot()}</div>
  </div>`;
}

function renderFindingGroup(title, intro, findings, report) {
  if (!findings.length) return "";
  return `<section class="finding-group finding-group-${title.toLowerCase().replace(/[^a-z]+/g, "-")}" aria-labelledby="finding-group-${title.toLowerCase().replace(/[^a-z]+/g, "-")}">
    <div class="finding-group-heading"><h3 id="finding-group-${title.toLowerCase().replace(/[^a-z]+/g, "-")}">${escapeHtml(title)}</h3><p>${escapeHtml(intro)}</p></div>
    <div class="finding-card-grid">${findings.map((finding) => renderFinding(finding, report)).join("")}</div>
  </section>`;
}

function renderFinding(finding, report = null) {
  const technical = finding.technical || {};
  const question = finding.question || finding.title || "This check is unavailable.";
  const technicalLabel = finding.technicalLabel || technical.check || "Technical check";
  const statusLabel = finding.statusLabel || "Unknown";
  const statusTone = finding.statusTone || finding.status;
  return `<article class="finding-card finding-${escapeHtml(finding.status)}">
    <div class="finding-card-top"><span class="finding-topic-icon topic-${escapeHtml(finding.id)}" aria-hidden="true">${findingTopicIcon(finding.id)}</span><span class="finding-card-status ${escapeHtml(statusTone)}">${riskIcon(statusTone)}<span>${escapeHtml(statusLabel)}</span></span></div>
    <div class="finding-card-main">
      <p class="finding-technical-label">${escapeHtml(technicalLabel)}</p>
      <h3 class="finding-question">${escapeHtml(question)}</h3>
      <p class="finding-summary">${escapeHtml(finding.summary || "No plain-English explanation was reported.")}</p>
      ${renderTechnicalEvidence(finding, report)}
    </div>
    <div class="finding-result ${escapeHtml(statusTone)}">
      <strong>${escapeHtml(findingResult(finding))}</strong>
      ${finding.resultDetail ? `<span class="finding-result-detail">${escapeHtml(finding.resultDetail)}</span>` : ""}
    </div>
  </article>`;
}

function renderReport(report) {
  const fictional = Boolean(report.isFictional);
  const tokenName = report.token.name || "Unknown token";
  const tokenSymbol = report.token.symbol ? ` <span>${escapeHtml(report.token.symbol.toUpperCase())}</span>` : "";
  const avatar = escapeHtml(tokenName.slice(0, 1).toUpperCase());
  const findings = flattenFindings(report);
  const concerns = findings.filter((finding) => finding.status === "concern");
  const reassuring = findings.filter((finding) => finding.status === "context" || finding.status === "clear");
  const unanswered = findings.filter((finding) => finding.status === "unknown");

  liveContent.innerHTML = `<div class="report-board live-report-board${fictional ? " fictional-report-board" : ""}" aria-label="${fictional ? "Example token risk report" : "Live token risk report"}">
    <div class="report-topline">
      <div class="token-identity">
        <div class="token-avatar" aria-hidden="true">${avatar}</div>
        <div>
          <p class="report-label">${fictional ? "Example report" : "Live report"}</p>
          <h3>${escapeHtml(tokenName)}${tokenSymbol}</h3>
          ${fictional ? `<p class="token-address">Simulated values · no live address</p>` : `<p class="token-address">${escapeHtml(report.token.address)}</p>`}
        </div>
      </div>
      <div class="report-meta">
        <span class="sample-pill ${fictional ? "sample-pill-fictional" : "live-pill"}">${fictional ? "Simulated data" : "CoinGecko data"}</span>
        <span class="freshness">${fictional ? "Example values" : `Checked ${escapeHtml(formatDate(report.checkedAt))}`}</span>
      </div>
    </div>

    ${report.partial ? `<div class="report-note partial-note"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 3.5 21 20H3l9-16.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" /><path d="M12 9v4.5M12 17.1v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg><p>Some CoinGecko information was unavailable. The affected checks stay unknown instead of being treated as safe.</p></div>` : ""}

    ${renderReportHeadline(report, findings)}

    ${report.educationalNote ? `<aside class="report-education-note" role="note"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6" /><path d="M12 10.2v5.1M12 7.7v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg><p><strong>Recognize the name or image?</strong> ${escapeHtml(report.educationalNote.replace("Recognize the name or image? ", ""))}</p></aside>` : ""}

    <div class="report-findings">
      ${renderFindingGroup("Warnings", "These findings can directly affect your ability to sell or the value of what you buy.", concerns, report)}
      ${renderFindingGroup("Reassuring signals and context", "These findings provide useful context, but they do not cancel a warning above.", reassuring, report)}
      ${renderFindingGroup("Still unanswered", "Missing information is shown here instead of being treated as safe.", unanswered, report)}
    </div>

    <div class="before-buy-section">
      <h3>Bottom line</h3>
      <p>${escapeHtml(report.lead?.bottomLine || (report.nextSteps || [])[0] || "Use the warnings above to decide whether this is a risk you are willing to take.")}</p>
    </div>

    <div class="report-bottom">
      <p class="report-disclaimer">${escapeHtml(report.disclaimer || "This report summarizes available token data at the time checked. It identifies warning signs but cannot guarantee safety, future value or successful sales.")}</p>
      ${fictional ? `<span class="source-link fictional-source-link">Simulated example data · No live data</span>` : `<a class="source-link" href="${escapeHtml(report.source.attributionUrl)}" target="_blank" rel="noreferrer">Powered by CoinGecko</a>`}
    </div>
  </div>`;
}

function showReportError(message, { code = "temporary", shouldScroll = true } = {}) {
  liveShell.hidden = false;
  if (reportActions) reportActions.hidden = true;
  liveStatus.textContent = "Live check result";
  liveContent.innerHTML = `<div class="report-error" role="alert"><div class="risk-mark unknown-mark" aria-hidden="true">${riskIcon("unknown")}</div><div><h3>${escapeHtml(ERROR_HEADINGS[code] || ERROR_HEADINGS.temporary)}</h3><p>${escapeHtml(message)}</p></div></div>`;
  if (shouldScroll) scrollToReport();
}

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return true;
  }
  const helper = document.createElement("textarea");
  helper.value = value;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand("copy");
  helper.remove();
  if (!copied) throw new Error("Copy was not available.");
  return true;
}

function shareLabel(report = activeReport) {
  if (!report || !report.token) return "this token";
  const symbol = report.token.symbol ? ` (${report.token.symbol.toUpperCase()})` : "";
  return `${report.token.name || "This token"}${symbol}`;
}

function shareMessage(report = activeReport) {
  const shareUrl = getShareUrl(report.token.address);
  const verdict = report.lead?.title || "The report has findings to review";
  return `I checked ${shareLabel(report)} using BeforeYouBuy.\n\nVerdict: ${verdict}\n\nSee the findings before risking your money: ${shareUrl}`;
}

function shareIcon(type) {
  const icons = {
    whatsapp: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-3.9A8 8 0 1 1 20 11.5Z" stroke="currentColor" stroke-width="1.7"/><path d="M9 8.5c.3-.4.7-.4 1-.1l.8 1c.2.3.2.6-.1.9l-.5.4c.6 1.1 1.5 1.9 2.6 2.5l.4-.5c.2-.3.6-.3.9-.1l1 .7c.3.2.4.6.2.9-.4.7-1.1 1-1.9.8-2.8-.8-5-3-5.8-5.8-.2-.8.1-1.5.8-1.9Z" fill="currentColor"/></svg>`,
    x: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m5 4 14 16M19 4 5 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    telegram: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m20 4-3.1 16-5.1-4.1-2.7 2.6.3-4.1L16.8 7l-8.7 5.4-4.1-1.3L20 4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    email: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5.5" width="17" height="13" rx="1.8" stroke="currentColor" stroke-width="1.6"/><path d="m4.5 7 7.5 6 7.5-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    copy: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="8" y="8" width="10" height="11" rx="1.5" stroke="currentColor" stroke-width="1.6"/><path d="M15 8V6.5A1.5 1.5 0 0 0 13.5 5h-7A1.5 1.5 0 0 0 5 6.5v9A1.5 1.5 0 0 0 6.5 17H8" stroke="currentColor" stroke-width="1.6"/></svg>`,
  };
  return icons[type] || icons.copy;
}

function renderSharePlatformLinks() {
  if (!sharePlatformLinks || !activeReport) return;
  const url = getShareUrl(activeReport.token.address);
  const message = shareMessage(activeReport);
  const messageWithoutUrl = message.replace(`\n\nSee the findings before risking your money: ${url}`, "");
  const subject = `BeforeYouBuy findings for ${shareLabel(activeReport)}`;
  sharePlatformLinks.innerHTML = `
    <a class="share-platform-link" href="https://wa.me/?text=${encodeURIComponent(message)}" target="_blank" rel="noreferrer">${shareIcon("whatsapp")}<span>WhatsApp</span></a>
    <a class="share-platform-link" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}" target="_blank" rel="noreferrer">${shareIcon("x")}<span>X / Twitter</span></a>
    <a class="share-platform-link" href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(messageWithoutUrl)}" target="_blank" rel="noreferrer">${shareIcon("telegram")}<span>Telegram</span></a>
    <a class="share-platform-link" href="mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}">${shareIcon("email")}<span>Email</span></a>
    <button class="share-platform-copy" type="button" id="copy-share-link">${shareIcon("copy")}<span>Copy link</span></button>`;
  sharePlatformLinks.querySelector("#copy-share-link")?.addEventListener("click", async () => {
    try {
      await copyText(url);
      showToast("Share link copied. It will load a fresh check.");
    } catch {
      showToast("Copy was not available on this device.");
    }
  });
}

function wrapCanvasText(context, value, maxWidth) {
  const words = String(value || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function drawCanvasLines(context, value, x, y, maxWidth, lineHeight, maxLines = 4) {
  const lines = wrapCanvasText(context, value, maxWidth).slice(0, maxLines);
  lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
  return lines.length;
}

function canvasRoundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.fill();
}

function reportStatusTone(report) {
  const status = report.lead?.status || report.assessment?.status;
  return status === "concern" || status === "heightened" ? "concern" : status === "clear" ? "clear" : "context";
}

function loadImageForShare(src) {
  return new Promise((resolve, reject) => {
    if (!src) return reject(new Error("No image available"));
    const image = new Image();
    image.crossOrigin = "anonymous";
    const timer = window.setTimeout(() => reject(new Error("Image timed out")), 2500);
    image.onload = () => {
      window.clearTimeout(timer);
      resolve(image);
    };
    image.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error("Image could not be loaded"));
    };
    image.src = src;
  });
}

async function generateShareImage(report) {
  if (!shareImagePreview || !downloadShareImageLink) return;
  if (!window.HTMLCanvasElement) throw new Error("Image generation is not supported here.");
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Image generation is not supported here.");
  const colors = { paper: "#fff8e9", ink: "#14243a", soft: "#526176", signal: "#f2c84b", green: "#1d7660", rust: "#b55a40", blue: "#e5f0f3", line: "#d8dfd9" };
  context.fillStyle = colors.paper;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = colors.signal;
  context.fillRect(72, 70, 38, 38);
  context.strokeStyle = colors.ink;
  context.lineWidth = 6;
  context.strokeRect(72, 70, 38, 38);
  context.fillStyle = colors.ink;
  context.font = "700 36px Arial, sans-serif";
  context.fillText("BeforeYouBuy", 132, 101);
  context.fillStyle = colors.soft;
  context.font = "600 18px Arial, sans-serif";
  context.fillText(report.isFictional ? "Example report · Simulated data" : "Live report · CoinGecko data", 72, 154);

  let image = null;
  try { image = await loadImageForShare(report.token.imageUrl); } catch { image = null; }
  const tokenX = 72;
  const tokenY = 205;
  context.fillStyle = colors.blue;
  context.beginPath();
  context.arc(tokenX + 49, tokenY + 49, 49, 0, Math.PI * 2);
  context.fill();
  if (image) {
    context.save();
    context.beginPath();
    context.arc(tokenX + 49, tokenY + 49, 45, 0, Math.PI * 2);
    context.clip();
    context.drawImage(image, tokenX + 4, tokenY + 4, 90, 90);
    context.restore();
  } else {
    context.fillStyle = colors.ink;
    context.font = "700 30px Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(String(report.token.symbol || report.token.name || "?").slice(0, 4).toUpperCase(), tokenX + 49, tokenY + 59);
    context.textAlign = "left";
  }
  context.fillStyle = colors.ink;
  context.font = "700 42px Georgia, serif";
  const name = report.token.name || "Unknown token";
  drawCanvasLines(context, name, 158, 238, 830, 48, 2);
  context.fillStyle = colors.soft;
  context.font = "600 22px Arial, sans-serif";
  context.fillText(report.token.symbol ? report.token.symbol.toUpperCase() : "Solana token", 158, 332);

  const tone = reportStatusTone(report);
  const verdictY = 390;
  context.fillStyle = tone === "concern" ? "#f8e4dd" : tone === "clear" ? "#e4f1eb" : colors.blue;
  canvasRoundedRect(context, 72, verdictY, 936, 178, 18);
  context.fillStyle = tone === "concern" ? colors.rust : tone === "clear" ? colors.green : colors.ink;
  context.font = "800 20px Arial, sans-serif";
  context.fillText("BOTTOM LINE", 104, verdictY + 43);
  context.font = "700 34px Georgia, serif";
  drawCanvasLines(context, report.lead?.title || "Review the findings before buying.", 104, verdictY + 87, 850, 41, 2);

  const findings = flattenFindings(report);
  const keyFindings = findings.filter((finding) => finding.status === "concern" || finding.concernLevel === "heightened").concat(findings.filter((finding) => finding.status !== "concern" && finding.concernLevel !== "heightened")).slice(0, 3);
  const figureTop = 624;
  const figureWidth = 296;
  keyFindings.forEach((finding, index) => {
    const x = 72 + index * 312;
    context.fillStyle = colors.line;
    context.fillRect(x, figureTop, figureWidth, 1);
    context.fillStyle = colors.soft;
    context.font = "700 16px Arial, sans-serif";
    drawCanvasLines(context, finding.technicalLabel || finding.technical?.check || finding.id, x, figureTop + 34, figureWidth, 22, 2);
    context.fillStyle = colors.ink;
    context.font = "800 25px Arial, sans-serif";
    drawCanvasLines(context, findingResult(finding), x, figureTop + 84, figureWidth, 29, 2);
  });

  const moneyY = 820;
  context.fillStyle = colors.ink;
  context.font = "800 19px Arial, sans-serif";
  context.fillText("WHAT THIS MEANS FOR YOUR MONEY", 72, moneyY);
  context.fillStyle = colors.soft;
  context.font = "400 25px Arial, sans-serif";
  drawCanvasLines(context, report.lead?.moneyConsequence || report.lead?.interpretation || "Review the findings before risking money on this token.", 72, moneyY + 47, 900, 35, 4);

  context.fillStyle = colors.line;
  context.fillRect(72, 1010, 936, 1);
  context.fillStyle = colors.soft;
  context.font = "400 17px Arial, sans-serif";
  const checkedAt = report.checkedAt ? formatDate(report.checkedAt) : "Time unavailable";
  drawCanvasLines(context, `${checkedAt} · ${report.isFictional ? "Simulated example data" : "CoinGecko"}`, 72, 1050, 900, 24, 1);
  drawCanvasLines(context, report.token.address ? `Address: ${report.token.address}` : "No live address · simulated example", 72, 1087, 900, 24, 2);
  context.fillStyle = colors.soft;
  context.font = "400 16px Arial, sans-serif";
  drawCanvasLines(context, "Snapshot of available data; it cannot guarantee safety, future value or successful sales.", 72, 1160, 900, 23, 2);
  context.fillStyle = colors.green;
  context.font = "700 17px Arial, sans-serif";
  context.fillText("beforeyoubuy-six.vercel.app", 72, 1240);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Image generation failed.");
  if (shareImageObjectUrl) URL.revokeObjectURL(shareImageObjectUrl);
  shareImageBlob = blob;
  shareImageObjectUrl = URL.createObjectURL(blob);
  shareImagePreview.src = shareImageObjectUrl;
  shareImagePreview.hidden = false;
  downloadShareImageLink.href = shareImageObjectUrl;
  downloadShareImageLink.download = `${(report.token.symbol || report.token.name || "token").replace(/[^a-z0-9_-]+/gi, "-").toLowerCase()}-beforeyoubuy-summary.png`;
  downloadShareImageLink.hidden = false;
  shareImageStatus.textContent = "Image ready. Download it or share it from this browser.";
  const canCopy = Boolean(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
  copyShareImageButton.hidden = !canCopy;
  shareImageButton.disabled = !(navigator.share && navigator.canShare);
  if (!canCopy && !navigator.share) shareImageStatus.textContent = "Image ready to download. This browser does not support direct image sharing.";
}

async function copyActiveReportLink() {
  if (!activeReport) return;
  try {
    await copyText(getShareUrl(activeReport.token.address));
    showToast("Share link copied. It will load a fresh check.");
  } catch {
    showToast("Copy was not available on this device.");
  }
}

async function openShareDialog() {
  if (!shareDialog || !activeReport) return;
  shareDialogReturnFocus = document.activeElement;
  renderSharePlatformLinks();
  shareDialog.hidden = false;
  document.body.classList.add("modal-open");
  shareImagePreview.hidden = true;
  downloadShareImageLink.hidden = true;
  copyShareImageButton.hidden = true;
  shareImageButton.disabled = true;
  shareImageStatus.textContent = "Preparing image…";
  closeShareDialogButton.focus();
  try {
    await generateShareImage(activeReport);
  } catch {
    shareImageStatus.textContent = "The image could not be prepared here. You can still share the link or download the PDF.";
  }
}

function closeShareDialog() {
  if (!shareDialog || shareDialog.hidden) return;
  shareDialog.hidden = true;
  document.body.classList.remove("modal-open");
  if (shareDialogReturnFocus && typeof shareDialogReturnFocus.focus === "function") shareDialogReturnFocus.focus();
}

async function useMoreShareOptions() {
  if (!activeReport) return;
  if (!navigator.share) {
    showToast("More sharing options are not available here. Use one of the links below.");
    return;
  }
  try {
    await navigator.share({ title: `BeforeYouBuy: ${shareLabel(activeReport)}`, text: shareMessage(activeReport), url: getShareUrl(activeReport.token.address) });
  } catch (shareError) {
    if (!shareError || shareError.name !== "AbortError") showToast("The share sheet could not be opened.");
  }
}

async function shareImage() {
  if (!shareImageBlob || !activeReport) return;
  const file = new File([shareImageBlob], `${(activeReport.token.symbol || "token").toLowerCase()}-beforeyoubuy-summary.png`, { type: "image/png" });
  if (!navigator.share || !navigator.canShare || !navigator.canShare({ files: [file] })) {
    shareImageStatus.textContent = "This browser cannot attach images directly. Download the image and attach it manually.";
    return;
  }
  try {
    await navigator.share({ title: `BeforeYouBuy: ${shareLabel(activeReport)}`, text: "A visual summary of the token findings.", files: [file] });
  } catch (shareError) {
    if (!shareError || shareError.name !== "AbortError") shareImageStatus.textContent = "The image could not be shared from this browser.";
  }
}

async function copyShareImage() {
  if (!shareImageBlob || !navigator.clipboard || !navigator.clipboard.write || !window.ClipboardItem) return;
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": shareImageBlob })]);
    shareImageStatus.textContent = "Image copied. Paste it into your message or post.";
  } catch {
    shareImageStatus.textContent = "This browser could not copy the image. Download it instead.";
  }
}

async function downloadActivePdf() {
  if (!activeReport || downloadPdfButton.disabled) return;
  downloadPdfButton.disabled = true;
  downloadPdfButton.textContent = "Preparing PDF";
  try {
    const response = await fetch(`${API_ENDPOINT}?format=pdf`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ format: "pdf", report: activeReport }),
    });
    if (!response.ok) throw new Error("The PDF could not be created.");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${(activeReport.token.symbol || activeReport.token.name || "token").replace(/[^a-z0-9_-]+/gi, "-").toLowerCase()}-beforeyoubuy-report.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("PDF snapshot downloaded.");
  } catch {
    showToast("The PDF could not be created. Please try again.");
  } finally {
    downloadPdfButton.disabled = false;
    downloadPdfButton.textContent = "Download PDF";
  }
}

async function loadReport(address, { updateUrl = true, shouldScroll = true, fromDemo = false, demoIndex = null } = {}) {
  const requestId = ++reportRequestId;
  const cleaned = String(address || "").trim();
  activeDemoMode = Boolean(fromDemo && Number.isInteger(demoIndex) && DEMO_TOKENS[demoIndex]);
  activeDemoIndex = activeDemoMode ? demoIndex : null;
  clearReportState({ clearUrl: updateUrl });
  renderDemoNavigation({ loading: activeDemoMode });
  if (!cleaned) {
    isChecking = false;
    setLoading(false);
    setMascotState("idle");
    setError(ERROR_COPY.empty);
    showReportError(ERROR_COPY.empty, { code: "empty", shouldScroll: false });
    input.focus({ preventScroll: true });
    return;
  }
  if (!SOLANA_ADDRESS_PATTERN.test(cleaned)) {
    isChecking = false;
    setLoading(false);
    setMascotState("idle");
    setError(ERROR_COPY.invalid);
    showReportError(ERROR_COPY.invalid, { code: "invalid" });
    input.focus({ preventScroll: true });
    return;
  }

  isChecking = true;
  setError("");
  setLoading(true);
  setMascotState("checking");
  liveShell.hidden = false;
  liveStatus.textContent = "Checking the latest available CoinGecko data...";
  liveContent.innerHTML = `<div class="report-loading" role="status"><span class="loading-spinner" aria-hidden="true"></span><p>Looking for the evidence behind your report.</p></div>`;
  if (updateUrl) window.history.pushState({}, "", getReportUrl(cleaned, activeDemoMode));

  try {
    const response = await fetch(`${API_ENDPOINT}?address=${encodeURIComponent(cleaned)}`, { headers: { Accept: "application/json" } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const requestError = new Error(requestErrorMessage(response, payload));
      requestError.code = requestErrorCode(response, payload);
      throw requestError;
    }
    if (!payload.report || !payload.report.token) {
      const requestError = new Error(ERROR_COPY.temporary);
      requestError.code = "temporary";
      throw requestError;
    }
    if (requestId !== reportRequestId) return;
    activeReport = payload.report;
    renderReport(activeReport);
    setMascotState("ready");
    reportTitle.textContent = "What could happen to your money?";
    liveStatus.textContent = `Latest report checked ${formatDate(activeReport.checkedAt)}.`;
    reportActions.hidden = false;
    if (shouldScroll) scrollToReport();
  } catch (requestError) {
    if (requestId !== reportRequestId) return;
    activeReport = null;
    setMascotState("idle");
    showReportError(requestError.message || ERROR_COPY.temporary, { code: requestError.code || "temporary", shouldScroll });
  } finally {
    if (requestId === reportRequestId) {
      isChecking = false;
      setLoading(false);
      renderDemoNavigation();
    }
  }
}

function loadDemoToken(index) {
  const token = DEMO_TOKENS[index];
  if (!token) return;
  input.value = token.address;
  loadReport(token.address, { fromDemo: true, demoIndex: index });
}

async function loadSampleReport() {
  liveShell.hidden = false;
  liveStatus.textContent = "Example report generated from simulated data.";
  liveContent.innerHTML = `<div class="report-loading" role="status"><span class="loading-spinner" aria-hidden="true"></span><p>Preparing the example report.</p></div>`;
  try {
    const response = await fetch(`${API_ENDPOINT}?sample=blueberry`, { headers: { Accept: "application/json" } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload.report || !payload.report.isFictional) throw new Error("The example report could not be loaded.");
    activeReport = payload.report;
    renderReport(activeReport);
    liveStatus.textContent = "Example report loaded from simulated data.";
  } catch (sampleError) {
    activeReport = null;
    showReportError(sampleError.message, { shouldScroll: false });
  }
}

if (isSamplePage) {
  loadSampleReport();
} else {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    loadReport(input.value);
  });

  input.addEventListener("input", () => {
    if (error.textContent) setError("");
  });

  exampleTokenButton.addEventListener("click", () => {
    input.value = EXAMPLE_TOKEN_ADDRESS;
    loadReport(EXAMPLE_TOKEN_ADDRESS);
  });

  openShareDialogButton.addEventListener("click", openShareDialog);
  downloadPdfButton.addEventListener("click", downloadActivePdf);

  demoNavigation?.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-demo-index]");
    if (tab) {
      loadDemoToken(Number(tab.dataset.demoIndex));
      return;
    }
    const step = event.target.closest("[data-demo-direction]");
    if (!step || activeDemoIndex === null) return;
    const offset = step.dataset.demoDirection === "previous" ? -1 : 1;
    loadDemoToken(activeDemoIndex + offset);
  });

  closeShareDialogButton?.addEventListener("click", closeShareDialog);
  moreShareOptionsButton?.addEventListener("click", useMoreShareOptions);
  shareImageButton?.addEventListener("click", shareImage);
  copyShareImageButton?.addEventListener("click", copyShareImage);
  shareDialog?.addEventListener("click", (event) => {
    if (event.target === shareDialog) closeShareDialog();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shareDialog && !shareDialog.hidden) closeShareDialog();
    if (event.key === "Tab" && shareDialog && !shareDialog.hidden) {
      const focusable = [...shareDialog.querySelectorAll("button:not([disabled]), a[href], [tabindex]:not([tabindex=\"-1\"])")].filter((element) => !element.hidden);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("popstate", () => {
    const address = new URL(window.location.href).searchParams.get("address");
    if (address) {
      input.value = address;
      const demoIndex = new URL(window.location.href).searchParams.get("demo") === "1" ? demoIndexForAddress(address) : null;
      loadReport(address, { updateUrl: false, fromDemo: demoIndex !== null, demoIndex });
    } else {
      activeDemoMode = false;
      activeDemoIndex = null;
      clearReportState();
      renderDemoNavigation();
    }
  });

  const initialUrl = new URL(window.location.href);
  const initialAddress = initialUrl.searchParams.get("address");
  if (initialAddress) {
    input.value = initialAddress;
    const initialDemoIndex = initialUrl.searchParams.get("demo") === "1" ? demoIndexForAddress(initialAddress) : null;
    loadReport(initialAddress, { updateUrl: false, shouldScroll: false, fromDemo: initialDemoIndex !== null, demoIndex: initialDemoIndex });
  }
}
