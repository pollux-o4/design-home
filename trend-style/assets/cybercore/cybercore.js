(function () {
  const btn = document.getElementById("cc-cycle-btn");
  const node = document.getElementById("cc-node");
  if (!btn || !node) return;

  const states = ["LOADING IDENTITY // 64%", "LOADING IDENTITY // 89%", "IDENTITY SYNCED // 100%"];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % states.length;
    node.textContent = states[idx];
  });
})();
