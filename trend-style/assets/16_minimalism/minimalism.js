(function () {
  var form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var status = document.getElementById("form-status");
      var ok = input.value && input.checkValidity();
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      status.textContent = ok
        ? "Thank you. We will be in touch shortly."
        : "Please enter a valid email address.";
    });
  }
})();
