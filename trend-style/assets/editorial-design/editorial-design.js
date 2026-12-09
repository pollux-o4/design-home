(function () {
  const page = document.querySelector(".mag-page");
  const btn = document.getElementById("flip-alignment");
  if (!page || !btn) return;
  btn.addEventListener("click", () => {
    page.classList.toggle("left-caption");
  });
})();
