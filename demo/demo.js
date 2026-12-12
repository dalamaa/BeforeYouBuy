const demoGrid = document.querySelector("#demo-grid");
const demoTokens = Array.isArray(window.BEFORE_YOU_BUY_DEMO_TOKENS) ? window.BEFORE_YOU_BUY_DEMO_TOKENS : [];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function shortenAddress(address) {
  return `${address.slice(0, 6)}…${address.slice(-6)}`;
}

function renderDemoCard(token) {
  const params = new URLSearchParams({ address: token.address, demo: "1" });
  return `<article class="demo-token-card">
    <div class="demo-token-topline">
      <div class="demo-token-logo" data-fallback="${escapeHtml(token.fallback)}">
        <span aria-hidden="true">${escapeHtml(token.fallback)}</span>
        <img src="${escapeHtml(token.image)}" alt="${escapeHtml(token.alt)}" loading="lazy" referrerpolicy="no-referrer" />
      </div>
      <span class="demo-token-kind">${escapeHtml(token.kind)}</span>
    </div>
    <h3>${escapeHtml(token.name)} <span>${escapeHtml(token.symbol)}</span></h3>
    <p class="demo-token-address" title="${escapeHtml(token.address)}">${escapeHtml(shortenAddress(token.address))}</p>
    <p class="demo-token-description">${escapeHtml(token.description)}</p>
    <a class="demo-check-button" href="/?${params.toString()}#report-preview">Check this token <span aria-hidden="true">→</span></a>
  </article>`;
}

function bindImageFallbacks() {
  document.querySelectorAll(".demo-token-logo img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".demo-token-logo")?.classList.add("is-fallback");
    });
  });
}

if (demoGrid) {
  demoGrid.innerHTML = demoTokens.map(renderDemoCard).join("");
  bindImageFallbacks();
}
