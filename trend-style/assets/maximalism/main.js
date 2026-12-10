(function () {
  var toast = document.getElementById("toast");
  var t;
  function show(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("on");
    clearTimeout(t);
    t = setTimeout(function () {
      toast.classList.remove("on");
    }, 2200);
  }
  document.querySelectorAll("[data-toast]").forEach(function (b) {
    b.addEventListener("click", function () {
      show(b.getAttribute("data-toast"));
    });
  });
  document.querySelectorAll(".chip").forEach(function (c) {
    c.addEventListener("click", function () {
      c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
    });
  });
  var form = document.getElementById("letter");
  if (form)
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var msg = document.getElementById("em-msg");
      if (!input.checkValidity()) {
        msg.textContent = "Falta um e-mail válido.";
        input.focus();
        return;
      }
      msg.textContent = "Pronto — primeira carta no domingo.";
      input.value = "";
      show("Assinatura feita");
    });
})();
