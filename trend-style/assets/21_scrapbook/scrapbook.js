(function () {
  const strip = document.getElementById("strip");
  const state = new WeakMap();
  const apply = (f) => {
    const s = state.get(f);
    f.style.setProperty("--x", s.x + "px");
    f.style.setProperty("--y", s.y + "px");
    f.style.setProperty("--r", s.r + "deg");
  };
  const clamp = (v, m) => Math.max(-m, Math.min(m, v));
  strip.querySelectorAll(".frame").forEach((f) => {
    state.set(f, { x: 0, y: 0, r: Number(f.dataset.r) || 0 });
    apply(f);
    let start = null;
    f.addEventListener("pointerdown", (e) => {
      const s = state.get(f);
      start = { px: e.clientX, py: e.clientY, x: s.x, y: s.y };
      f.setPointerCapture(e.pointerId);
      f.classList.add("lifted");
    });
    f.addEventListener("pointermove", (e) => {
      if (!start) return;
      const s = state.get(f);
      s.x = clamp(start.x + e.clientX - start.px, 60);
      s.y = clamp(start.y + e.clientY - start.py, 40);
      apply(f);
    });
    const end = () => {
      start = null;
      f.classList.remove("lifted");
    };
    f.addEventListener("pointerup", end);
    f.addEventListener("pointercancel", end);
    f.addEventListener("keydown", (e) => {
      const s = state.get(f);
      const map = {
        ArrowLeft: [-6, 0, 0],
        ArrowRight: [6, 0, 0],
        ArrowUp: [0, -6, 0],
        ArrowDown: [0, 6, 0],
        q: [0, 0, -2],
        e: [0, 0, 2],
      };
      const d = map[e.key];
      if (!d) return;
      e.preventDefault();
      s.x = clamp(s.x + d[0], 60);
      s.y = clamp(s.y + d[1], 40);
      s.r = clamp(s.r + d[2], 8);
      apply(f);
    });
  });

  document.getElementById("shuffle").addEventListener("click", () => {
    const items = [...strip.children];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    items.forEach((f) => {
      const s = state.get(f);
      s.x = 0;
      s.y = 0;
      s.r = Math.round((Math.random() * 6 - 3) * 2) / 2;
      apply(f);
      strip.appendChild(f);
    });
  });

  const form = document.getElementById("guestbook");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    document.getElementById("gb-status").textContent = "Pinned! Thanks, " + name + ".";
    form.reset();
  });
})();
