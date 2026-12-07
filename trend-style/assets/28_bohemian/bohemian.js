(function () {
  const btn = document.getElementById("swap-season");
  if (!btn) return;
  const labels = ["Season: 1987", "Season: Autumn", "Season: Solstice"];
  let idx = 0;
  btn.addEventListener("click", () => {
    idx = (idx + 1) % labels.length;
    btn.textContent = labels[idx];
  });
})();
