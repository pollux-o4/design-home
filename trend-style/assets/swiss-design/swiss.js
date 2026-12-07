(function () {
  var body = document.body;
  var toggle = document.getElementById("gridToggle");
  toggle.addEventListener("click", function () {
    var on = body.classList.toggle("show-grid");
    toggle.setAttribute("aria-pressed", String(on));
    toggle.textContent = on ? "Raster verbergen / Hide grid" : "Raster zeigen / Show grid";
  });
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role=tab]"));
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      select(t);
    });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) {
        var n = tabs[(i + d + tabs.length) % tabs.length];
        select(n);
        n.focus();
        e.preventDefault();
      }
    });
  });
  var form = document.getElementById("subForm"),
    status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = form.checkValidity()
      ? "Danke. Bestellung vorgemerkt / Order noted."
      : "Bitte Name und gültige E-Mail angeben / Please enter name and valid email.";
  });
  form.addEventListener("reset", function () {
    status.textContent = "";
  });
})();
