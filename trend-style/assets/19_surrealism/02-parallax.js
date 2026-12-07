(function () {
  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var scene = document.querySelector(".scene");
  if (!scene) return;
  var layers = scene.querySelectorAll("[data-depth]");
  var tx = 0,
    ty = 0,
    cx = 0,
    cy = 0,
    raf = 0;
  function tick() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    layers.forEach(function (l) {
      var d = parseFloat(l.dataset.depth);
      l.style.translate = (cx * d * -18).toFixed(2) + "px " + (cy * d * -10).toFixed(2) + "px";
    });
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
  }
  window.addEventListener("pointermove", function (e) {
    if (mq.matches) return;
    tx = (e.clientX / window.innerWidth) * 2 - 1;
    ty = (e.clientY / window.innerHeight) * 2 - 1;
    if (!raf) raf = requestAnimationFrame(tick);
  });
  mq.addEventListener("change", function () {
    if (mq.matches) {
      tx = ty = cx = cy = 0;
      layers.forEach(function (l) {
        l.style.translate = "";
      });
    }
  });
})();
