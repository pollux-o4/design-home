(function () {
  const sheet = document.querySelector(".lux-sheet");
  const btn = document.getElementById("toggle-tracking");
  if (!sheet || !btn) return;
  btn.addEventListener("click", () => {
    sheet.classList.toggle("wide-tracking");
  });
})();
