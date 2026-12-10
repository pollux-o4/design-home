(function () {
  const btn = document.getElementById("vic-edition-btn");
  if (!btn) return;
  const editions = ["Edition: First", "Edition: Folio", "Edition: Royal"];
  let idx = 0;
  btn.addEventListener("click", () => {
    idx = (idx + 1) % editions.length;
    btn.textContent = editions[idx];
  });
})();
