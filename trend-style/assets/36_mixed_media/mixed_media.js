(function () {
  const btn = document.getElementById("mm-layer-btn");
  const note = document.getElementById("mm-layer-note");
  if (!btn || !note) return;

  const layers = ["Texture: Paper + Ink", "Texture: Tape + Paint", "Texture: Charcoal + Collage"];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % layers.length;
    note.textContent = layers[idx];
  });
})();
