(function () {
  const btn = document.getElementById("cc-cycle-btn");
  const node = document.getElementById("cc-node");
  if (!btn || !node) return;

  const nodes = ["NODE: ALPHA-7", "NODE: DELTA-3", "NODE: OMEGA-9"];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % nodes.length;
    node.textContent = nodes[idx];
  });
})();
