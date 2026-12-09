(function () {
  const tiles = Array.from(document.querySelectorAll("[data-focusable]"));
  const btn = document.getElementById("shuffle-focus");
  if (!tiles.length || !btn) return;

  let index = 0;
  const setActive = (next) => {
    tiles.forEach((tile, i) => tile.classList.toggle("is-focused", i === next));
  };

  setActive(index);
  btn.addEventListener("click", () => {
    index = (index + 1) % tiles.length;
    setActive(index);
  });
})();
