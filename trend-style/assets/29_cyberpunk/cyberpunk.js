(function () {
  const poster = document.getElementById("cp-poster");
  const btn = document.getElementById("cp-glitch-btn");
  const status = document.getElementById("cp-status");
  if (!poster || !btn || !status) return;

  const states = ["SYNC: ONLINE", "SYNC: OVERRIDE", "SYNC: LOCKED"];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % states.length;
    status.textContent = states[idx];
    poster.classList.toggle("is-pulsing");
  });
})();
