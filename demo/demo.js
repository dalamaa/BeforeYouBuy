document.querySelectorAll(".demo-token-logo img").forEach((image) => {
  image.addEventListener("error", () => {
    image.hidden = true;
    image.closest(".demo-token-logo")?.classList.add("is-fallback");
  });
});
