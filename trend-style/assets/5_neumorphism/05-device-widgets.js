/* Live analog clock, pressed/raised widget keys. */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hands = {
    h: document.getElementById("handHour"),
    m: document.getElementById("handMin"),
    s: document.getElementById("handSec"),
  };
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const rotate = (el, deg) => el && (el.style.transform = `rotate(${deg}deg)`);
  let timer = 0;

  function tick() {
    const d = new Date();
    const s = d.getSeconds();
    const m = d.getMinutes() + s / 60;
    const h = (d.getHours() % 12) + m / 60;
    rotate(hands.h, h * 30);
    rotate(hands.m, m * 6);
    rotate(hands.s, s * 6);
    const hr = d.getHours();
    document.getElementById("wDate").textContent =
      `${d.getMonth() + 1}/${String(d.getDate()).padStart(2, "0")}`;
    document.getElementById("wHour").textContent = `${hr % 12 || 12}${hr < 12 ? "AM" : "PM"}`;
    document.getElementById("wDay").textContent = days[d.getDay()];
  }

  function schedule() {
    clearInterval(timer);
    document.body.classList.toggle("reduced-clock", reduce.matches);
    tick();
    // Reduced motion: no ticking second hand; minute-level refresh only.
    timer = setInterval(tick, reduce.matches ? 60000 : 1000);
  }
  if (hands.h) {
    schedule();
    reduce.addEventListener("change", schedule);
  }

  document.querySelectorAll(".neu-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const on = pill.getAttribute("aria-pressed") !== "true";
      pill.setAttribute("aria-pressed", String(on));
      pill.querySelector(".pill-text").textContent = on ? pill.dataset.on : pill.dataset.off;
    });
  });

  const play = document.getElementById("mediaPlay");
  if (play) {
    play.addEventListener("click", () => {
      const on = play.getAttribute("aria-pressed") !== "true";
      play.setAttribute("aria-pressed", String(on));
      play.querySelector(".key-text").textContent = on ? "Pause" : "Play";
      play.closest(".widget-media").classList.toggle("is-playing", on);
    });
  }
})();
