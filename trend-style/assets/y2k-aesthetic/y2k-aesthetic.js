(function () {
  const poster = document.querySelector(".y2k-poster");
  const btn = document.getElementById("pulse-stars");
  if (!poster || !btn) return;
  btn.addEventListener("click", () => {
    poster.classList.toggle("boost");
  });
})();
