(function () {
  var sw = document.querySelectorAll(".swatch");
  var name = document.querySelector(".finish-name");
  var product = document.querySelector(".product");
  sw.forEach(function (s) {
    s.addEventListener("click", function () {
      sw.forEach(function (o) {
        o.setAttribute("aria-checked", String(o === s));
      });
      name.textContent = s.dataset.name;
      product.dataset.finish = s.className.match(/sw-(\w+)/)[1];
    });
  });
  var cta = document.getElementById("preorder");
  var status = document.querySelector(".status");
  cta.addEventListener("click", function () {
    var on = cta.classList.toggle("reserved");
    cta.textContent = on ? "Reserved — undo" : "Reserve a pair";
    status.textContent = on
      ? name.textContent + " pair held for 48 hours."
      : "Reservation released.";
  });
})();
