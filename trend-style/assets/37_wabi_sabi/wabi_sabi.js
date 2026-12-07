(function () {
  const btn = document.getElementById("ws-note-btn");
  if (!btn) return;
  const notes = ["Note: Kintsugi", "Note: Ma (Negative Space)", "Note: Patina"];
  let idx = 0;
  btn.addEventListener("click", () => {
    idx = (idx + 1) % notes.length;
    btn.textContent = notes[idx];
  });
})();
