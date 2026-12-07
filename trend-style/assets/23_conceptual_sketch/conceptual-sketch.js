(function () {
  const frame = document.querySelector(".poster-frame");
  const btn = document.getElementById("toggle-notes");
  if (!frame || !btn) return;
  btn.addEventListener("click", () => {
    frame.classList.toggle("hide-rails");
  });
})();
