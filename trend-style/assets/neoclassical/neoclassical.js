(function () {
  var form = document.getElementById("rsvp");
  if (form)
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = form.querySelector("#nm").value.trim();
      form.querySelector(".status").textContent = n
        ? "Thank you, " + n + ". Your card will follow by post."
        : "Please write your name.";
    });
})();
