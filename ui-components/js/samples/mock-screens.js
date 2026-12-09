/* Shared gallery behavior for outside-app, web-hero, and screen-states mockups. */
import { announce } from "./lifecycle.js";
import { bySampleId, modeSwitch } from "./sample-kit.js";
import { observeScroll } from "./scroll-effects.js";

function gallery(root, scope) {
  const frame = root.querySelector(".mock-phone");
  modeSwitch(root, scope, (mode, { label, initial }) => {
    const active = root.querySelector(`[data-mode="${mode}"]`);
    if (frame && active?.dataset.device) frame.dataset.device = active.dataset.device;
    if (!initial) announce(root, `${label} 화면`);
  });

  scope.on(root, "click", (event) => {
    const replyBtn = event.target.closest("[data-reply]");
    if (replyBtn) {
      announce(root, replyBtn.dataset.reply);
      return;
    }

    const dot = event.target.closest("[data-slide-dot]");
    if (dot) {
      const idx = dot.dataset.slideDot;
      const box = dot.closest(".ms-hero--carousel");
      if (!box) return;
      for (const b of box.querySelectorAll("[data-slide-dot]")) {
        b.setAttribute("aria-pressed", String(b === dot));
      }
      for (const slide of box.querySelectorAll("[data-slide]")) {
        slide.hidden = slide.dataset.slide !== idx;
      }
      announce(root, `${Number(idx) + 1}번 배너`);
    }
  });

  const scroller = root.querySelector("[data-scroll-box]");
  const scrollPanel = root.querySelector("[data-scroll-panel]");
  if (scroller && scrollPanel) {
    observeScroll(scope, scroller, {
      progress: (p) => scrollPanel.style.setProperty("--p", String(p)),
    });
  }
}

export const mockScreens = bySampleId({
  "outside-app": gallery,
  "web-hero": gallery,
  "screen-states": gallery,
});
