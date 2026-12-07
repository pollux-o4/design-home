(function () {
  const poster = document.getElementById("poster");
  const btn = document.getElementById("cp-pulse");
  const status = document.getElementById("cp-status");
  if (!poster || !btn || !status) return;

  const states = ["GRID: OVERLOAD", "GRID: SURGE", "GRID: BLACKOUT"];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % states.length;
    status.textContent = states[idx];
    poster.classList.toggle("is-pulsing");
  });
})();
