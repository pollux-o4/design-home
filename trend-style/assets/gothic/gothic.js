(function () {
  const btn = document.getElementById("goth-chapter-btn");
  if (!btn) return;
  const chapters = ["Chapter: I — Vigil", "Chapter: II — Spire", "Chapter: III — Eclipse"];
  let idx = 0;
  btn.addEventListener("click", () => {
    idx = (idx + 1) % chapters.length;
    btn.textContent = chapters[idx];
  });
})();
