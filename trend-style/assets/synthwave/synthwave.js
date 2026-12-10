(function () {
  const btn = document.getElementById("sw-track-btn");
  if (!btn) return;
  const tracks = ["Track: 01 — Drive", "Track: 02 — Neon Coast", "Track: 03 — Midnight"];
  let idx = 0;
  btn.addEventListener("click", () => {
    idx = (idx + 1) % tracks.length;
    btn.textContent = tracks[idx];
  });
})();
