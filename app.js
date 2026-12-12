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
const nativeShareButton = document.querySelector("#native-share-button");
const copyReportButton = document.querySelector("#copy-report-link");
const downloadPdfButton = document.querySelector("#download-pdf-button");
const exampleTokenButton = document.querySelector("#try-example-button");
const inspectorMascot = document.querySelector(".inspector-mascot");
const mascotStatus = document.querySelector("#mascot-status");

const API_ENDPOINT = "/api/check-token";
const SOLANA_ADDRESS_PATTERN = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const EXAMPLE_TOKEN_ADDRESS = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
let activeReport = null;
let isChecking = false;
let toastTimer;

const MASCOT_STATES = {
  idle: "Hand me the address.",
  checking: "Checking the details…",
  ready: "Here’s what I found.",
};

const ERROR_COPY = {
  empty: "Paste the token address first so we know what to check.",
  invalid: "That doesn't look like a Solana token address. Ask the person recommending the token to send you its address again.",
  not_found: "I couldn't find enough information about this token to check its risks. That doesn't mean it's safe.",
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
  reportTitle.textContent = "What could happen to my money?";
  reportActions.hidden = true;
  if (clearUrl) {
    const url = new URL(window.location.href);
    url.searchParams.delete("address");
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

function renderTechnicalEvidence(finding) {
  const technical = finding.technical || {};
  const docs = technical.docsUrl ? `<a href="${escapeHtml(technical.docsUrl)}" target="_blank" rel="noreferrer">CoinGecko documentation</a>` : "";
  return `<details class="evidence-details">
    <summary>See evidence</summary>
    <div class="evidence-content technical-evidence">
      <div class="technical-value"><span>Actual CoinGecko value</span><strong>${escapeHtml(technical.displayValue || "Not reported")}</strong></div>
      <dl class="technical-grid">
        <div><dt>Technical check</dt><dd>${escapeHtml(technical.check || "Not reported")}</dd></div>
        <div><dt>API field</dt><dd>${escapeHtml(technical.field || "Not reported")}</dd></div>
        <div><dt>Data source</dt><dd>${escapeHtml(technical.source || "CoinGecko")}</dd></div>
        <div><dt>Freshness</dt><dd>${escapeHtml(technical.freshness || "Not reported")}</dd></div>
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

const STATUS_PRIORITY = { concern: 0, unknown: 1, context: 2, clear: 3 };

function flattenFindings(report) {
  return (report.sections || [])
    .flatMap((section) => section.findings || [])
    .sort((left, right) => {
      const statusDifference = (STATUS_PRIORITY[left.status] ?? 2) - (STATUS_PRIORITY[right.status] ?? 2);
      if (statusDifference) return statusDifference;
      return FINDING_ORDER.indexOf(left.id) - FINDING_ORDER.indexOf(right.id);
    });
}

function findingResult(finding) {
  if (finding.result) return finding.result;
  return finding.technical && finding.technical.displayValue ? finding.technical.displayValue : "Unknown";
}

function renderFinding(finding) {
  const technical = finding.technical || {};
  const question = finding.question || finding.title || "This check is unavailable.";
  const technicalLabel = finding.technicalLabel || technical.check || "Technical check";
  const statusLabel = finding.statusLabel || "Unknown";
  return `<article class="finding-row finding-${escapeHtml(finding.status)}">
    <div class="finding-status-icon ${escapeHtml(finding.status)}" aria-hidden="true">${riskIcon(finding.status)}</div>
    <div class="finding-copy">
      <p class="finding-technical-label">${escapeHtml(technicalLabel)}</p>
      <h3 class="finding-question">${escapeHtml(question)}</h3>
      <p class="finding-summary">${escapeHtml(finding.summary || "No plain-English explanation was reported.")}</p>
      ${renderTechnicalEvidence(finding)}
    </div>
    <div class="finding-result ${escapeHtml(finding.status)}">
      <span class="finding-result-status">${escapeHtml(statusLabel)}</span>
      <strong>${escapeHtml(findingResult(finding))}</strong>
    </div>
  </article>`;
}

function renderFindingSummary(report, findings) {
  const counts = findings.reduce((summary, finding) => {
    summary[finding.status] = (summary[finding.status] || 0) + 1;
    return summary;
  }, { concern: 0, clear: 0, context: 0, unknown: 0 });
  const labels = [
    ["concern", "risk detected"],
    ["unknown", "unknown"],
    ["context", "review"],
    ["clear", "no issue found"],
  ];
  const countMarkup = labels
    .filter(([status]) => counts[status])
    .map(([status, label]) => `<span class="summary-count ${status}"><strong>${counts[status]}</strong><span>${label}</span></span>`)
    .join("");
  return `<div class="report-summary" aria-label="Finding summary">
    <div>
      <p class="report-summary-label">Seven checks at a glance</p>
      <div class="summary-counts">${countMarkup}</div>
    </div>
    <p class="report-summary-note">These counts describe individual checks, not an overall safety rating.</p>
  </div>`;
}

function renderReport(report) {
  const tokenName = report.token.name || "Unknown token";
  const tokenSymbol = report.token.symbol ? ` <span>${escapeHtml(report.token.symbol.toUpperCase())}</span>` : "";
  const avatar = escapeHtml(tokenName.slice(0, 1).toUpperCase());
  const limitations = (report.limitations || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const findings = flattenFindings(report);

  liveContent.innerHTML = `<div class="report-board live-report-board" aria-label="Live token risk report">
    <div class="report-topline">
      <div class="token-identity">
        <div class="token-avatar" aria-hidden="true">${avatar}</div>
        <div>
          <p class="report-label">Live report</p>
          <h3>${escapeHtml(tokenName)}${tokenSymbol}</h3>
          <p class="token-address">${escapeHtml(report.token.address)}</p>
        </div>
      </div>
      <div class="report-meta">
        <span class="sample-pill live-pill">CoinGecko data</span>
        <span class="freshness">Checked ${escapeHtml(formatDate(report.checkedAt))}</span>
      </div>
    </div>

    ${report.partial ? `<div class="report-note partial-note"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 3.5 21 20H3l9-16.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" /><path d="M12 9v4.5M12 17.1v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg><p>Some CoinGecko information was unavailable. The affected checks stay unknown instead of being treated as safe.</p></div>` : ""}

    ${renderFindingSummary(report, findings)}

    <div class="report-findings"><div class="finding-list">${findings.map(renderFinding).join("")}</div></div>

    <div class="live-limitations">
      <h3>Important limits of this report</h3>
      <ul>${limitations}</ul>
    </div>
    <div class="report-bottom">
      <p class="report-disclaimer">These checks identify specific risks. They do not guarantee that a token is safe, profitable or sellable.</p>
      <a class="source-link" href="${escapeHtml(report.source.attributionUrl)}" target="_blank" rel="noreferrer">Powered by CoinGecko</a>
    </div>
  </div>`;
}

function showReportError(message, { code = "temporary", shouldScroll = true } = {}) {
  liveShell.hidden = false;
  reportActions.hidden = true;
  liveStatus.textContent = "Live check result";
  liveContent.innerHTML = `<div class="report-error" role="alert"><div class="risk-mark unknown-mark" aria-hidden="true">${riskIcon("unknown")}</div><div><h3>${escapeHtml(ERROR_HEADINGS[code] || ERROR_HEADINGS.temporary)}</h3><p>${escapeHtml(message)}</p></div></div>`;
  if (shouldScroll) scrollToReport();
}

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const helper = document.createElement("textarea");
  helper.value = value;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  document.execCommand("copy");
  helper.remove();
}

async function copyActiveReportLink() {
  if (!activeReport) return;
  try {
    await copyText(getShareUrl(activeReport.token.address));
    showToast("Share link copied. It will load the latest CoinGecko data.");
  } catch {
    showToast("Copy was not available on this device. You can share the address from the report.");
  }
}

async function shareActiveReport() {
  if (!activeReport) return;
  const shareUrl = getShareUrl(activeReport.token.address);
  if (navigator.share) {
    try {
      await navigator.share({
        title: `BeforeYouBuy: ${activeReport.token.name}`,
        text: "Here is the token report. It loads the latest available CoinGecko data when opened.",
        url: shareUrl,
      });
      return;
    } catch (shareError) {
      if (shareError && shareError.name === "AbortError") return;
    }
  }
  await copyActiveReportLink();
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

async function loadReport(address, { updateUrl = true, shouldScroll = true } = {}) {
  if (isChecking) return;
  const cleaned = address.trim();
  clearReportState({ clearUrl: updateUrl });
  if (!cleaned) {
    setMascotState("idle");
    setError(ERROR_COPY.empty);
    showReportError(ERROR_COPY.empty, { code: "empty", shouldScroll: false });
    input.focus({ preventScroll: true });
    return;
  }
  if (!SOLANA_ADDRESS_PATTERN.test(cleaned)) {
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
  if (updateUrl) window.history.pushState({}, "", getShareUrl(cleaned));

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
    activeReport = payload.report;
    renderReport(activeReport);
    setMascotState("ready");
    reportTitle.textContent = "Your report: what could happen to my money?";
    liveStatus.textContent = `Latest report checked ${formatDate(activeReport.checkedAt)}.`;
    reportActions.hidden = false;
    if (shouldScroll) scrollToReport();
  } catch (requestError) {
    activeReport = null;
    setMascotState("idle");
    showReportError(requestError.message || ERROR_COPY.temporary, { code: requestError.code || "temporary", shouldScroll });
  } finally {
    isChecking = false;
    setLoading(false);
  }
}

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

nativeShareButton.addEventListener("click", shareActiveReport);
copyReportButton.addEventListener("click", copyActiveReportLink);
downloadPdfButton.addEventListener("click", downloadActivePdf);

window.addEventListener("popstate", () => {
  const address = new URL(window.location.href).searchParams.get("address");
  if (address) {
    input.value = address;
    loadReport(address, { updateUrl: false });
  }
});

const initialAddress = new URL(window.location.href).searchParams.get("address");
if (initialAddress) {
  input.value = initialAddress;
  loadReport(initialAddress, { updateUrl: false, shouldScroll: false });
}
