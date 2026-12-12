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
const exampleReport = document.querySelector("#example-report");
const nativeShareButton = document.querySelector("#native-share-button");
const copyReportButton = document.querySelector("#copy-report-link");
const downloadPdfButton = document.querySelector("#download-pdf-button");
const exampleShareButton = document.querySelector("#example-share-button");
const exampleTokenButton = document.querySelector("#try-example-button");
const inspectorMascot = document.querySelector(".inspector-mascot");
const mascotCaption = document.querySelector(".inspector-mascot-caption");
const mascotStatus = document.querySelector("#mascot-status");

const API_ENDPOINT = "/api/check-token";
const SOLANA_ADDRESS_PATTERN = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const EXAMPLE_TOKEN_ADDRESS = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
let activeReport = null;
let toastTimer;

const MASCOT_STATES = {
  idle: "Hand me the address.",
  checking: "Checking the details…",
  ready: "Here’s what I found.",
};

const ERROR_COPY = {
  invalid: "That doesn't look like a Solana token address. Ask the person recommending the token to send you its address again.",
  not_found: "I couldn't find enough information about this token to check its risks. That doesn't mean it's safe.",
  rate_limit: "Too many checks are happening right now. Please try again in a moment.",
  temporary: "I couldn't complete the check right now. Please try again.",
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
  if (!inspectorMascot || !mascotCaption || !mascotStatus) return;
  const label = MASCOT_STATES[state] || MASCOT_STATES.idle;
  inspectorMascot.classList.remove("is-idle", "is-checking", "is-ready");
  inspectorMascot.classList.add(`is-${state}`);
  mascotCaption.textContent = label;
  mascotStatus.textContent = label;
}

function requestErrorMessage(response, payload) {
  const code = payload && payload.error ? payload.error.code : "";
  if (code === "invalid") return ERROR_COPY.invalid;
  if (code === "not_found" || response.status === 404) return ERROR_COPY.not_found;
  if (code === "rate_limit" || response.status === 429) return ERROR_COPY.rate_limit;
  return ERROR_COPY.temporary;
}

function setLoading(isLoading) {
  button.classList.toggle("is-loading", isLoading);
  button.disabled = isLoading;
  exampleTokenButton.disabled = isLoading;
  if (isLoading) {
    button.setAttribute("aria-disabled", "true");
    button.querySelector(".button-label").textContent = "Checking CoinGecko";
  } else {
    button.removeAttribute("aria-disabled");
    button.querySelector(".button-label").textContent = "Check this token";
  }
}

function scrollToReport() {
  const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  reportSection.scrollIntoView({ behavior: scrollBehavior, block: "start" });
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
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6" /><path d="M12 10.2v5.1M12 7.7v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>`;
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
    <summary>See technical evidence</summary>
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

function renderFinding(finding) {
  return `<article class="finding-row finding-${escapeHtml(finding.status)}">
    <div class="finding-status ${escapeHtml(finding.status)}" aria-label="${escapeHtml(finding.statusLabel)}"></div>
    <div class="finding-copy">
      <p class="finding-status-label ${escapeHtml(finding.status)}">${escapeHtml(finding.statusLabel)}</p>
      <h4>${escapeHtml(finding.title)}</h4>
      <p>${escapeHtml(finding.summary)}</p>
      ${renderTechnicalEvidence(finding)}
    </div>
  </article>`;
}

function renderSection(section) {
  const priority = { concern: 0, context: 1, unknown: 2, clear: 3 };
  const findings = [...(section.findings || [])].sort((left, right) => (priority[left.status] ?? 2) - (priority[right.status] ?? 2));
  return `<section class="live-report-section" aria-labelledby="section-${escapeHtml(section.id)}">
    <h3 id="section-${escapeHtml(section.id)}">${escapeHtml(section.title)}</h3>
    <p class="section-intro">${escapeHtml(section.intro)}</p>
    <div class="finding-list">${findings.map(renderFinding).join("")}</div>
  </section>`;
}

function renderReport(report) {
  const tokenName = report.token.name || "Unknown token";
  const tokenSymbol = report.token.symbol ? ` <span>${escapeHtml(report.token.symbol.toUpperCase())}</span>` : "";
  const avatar = escapeHtml(tokenName.slice(0, 1).toUpperCase());
  const lead = report.lead || { status: "unknown", label: "Report summary", title: "Information is limited.", summary: "Unknown stays unknown." };
  const limitations = (report.limitations || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");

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

    <div class="report-lead ${escapeHtml(lead.status)}">
      <div class="risk-mark ${lead.status === "concern" ? "attention" : lead.status === "clear" ? "clear-mark" : "unknown-mark"}" aria-hidden="true">${riskIcon(lead.status)}</div>
      <div>
        <p class="finding-type">${escapeHtml(lead.label)}</p>
        <h3>${escapeHtml(lead.title)}</h3>
        <p class="finding-summary">${escapeHtml(lead.summary)}</p>
      </div>
    </div>

    <div class="live-sections">${(report.sections || []).map(renderSection).join("")}</div>

    <div class="live-limitations">
      <h3>Important limits of this report</h3>
      <ul>${limitations}</ul>
    </div>
    <div class="report-bottom">
      <p><span class="bottom-dot" aria-hidden="true"></span> No overall “safe” score. Missing information stays unknown.</p>
      <a class="source-link" href="${escapeHtml(report.source.attributionUrl)}" target="_blank" rel="noreferrer">Powered by CoinGecko</a>
    </div>
  </div>`;
}

function showReportError(message) {
  liveShell.hidden = false;
  liveStatus.textContent = "The live report is not available yet.";
  liveContent.innerHTML = `<div class="report-error" role="alert"><div class="risk-mark unknown-mark" aria-hidden="true">${riskIcon("unknown")}</div><div><h3>We could not complete this check.</h3><p>${escapeHtml(message)}</p><p class="report-error-note">The example report below is illustrative only; it is not an assessment of your address.</p></div></div>`;
  exampleReport.hidden = false;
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
  const cleaned = address.trim();
  if (!cleaned) {
    setMascotState("idle");
    setError("Paste the token address first so we know what to check.");
    input.focus();
    return;
  }
  if (!SOLANA_ADDRESS_PATTERN.test(cleaned)) {
    setMascotState("idle");
    setError(ERROR_COPY.invalid);
    input.focus();
    return;
  }

  setError("");
  setLoading(true);
  setMascotState("checking");
  liveShell.hidden = false;
  exampleReport.hidden = true;
  liveStatus.textContent = "Checking the latest available CoinGecko data...";
  liveContent.innerHTML = `<div class="report-loading" role="status"><span class="loading-spinner" aria-hidden="true"></span><p>Looking for the evidence behind your report.</p></div>`;
  if (shouldScroll) scrollToReport();

  try {
    const response = await fetch(`${API_ENDPOINT}?address=${encodeURIComponent(cleaned)}`, { headers: { Accept: "application/json" } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(requestErrorMessage(response, payload));
    activeReport = payload.report;
    renderReport(activeReport);
    setMascotState("ready");
    reportTitle.textContent = "Your report: what could happen to my money?";
    liveStatus.textContent = `Latest report checked ${formatDate(activeReport.checkedAt)}.`;
    if (updateUrl) window.history.pushState({}, "", getShareUrl(cleaned));
    if (shouldScroll) scrollToReport();
  } catch (requestError) {
    activeReport = null;
    setMascotState("idle");
    showReportError(requestError.message || "We could not complete this check.");
  } finally {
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

exampleShareButton.addEventListener("click", async () => {
  try {
    await copyText(`${window.location.href.split("#")[0]}#report-preview`);
    showToast("Example section link copied. A live report link appears after a check.");
  } catch {
    showToast("A live report link appears after you check a token.");
  }
});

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
