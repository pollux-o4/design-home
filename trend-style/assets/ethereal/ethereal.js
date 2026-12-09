(function () {
  const frame = document.querySelector(".ethereal-frame");
  const btn = document.getElementById("toggle-drift");
  if (!frame || !btn) return;
  btn.addEventListener("click", () => {
    frame.classList.toggle("soft-haze");
  });
})();
