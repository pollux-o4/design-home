/* Cursor and hover galleries: one strategy table on top of the shared pointer engine. */
import { announce } from "./lifecycle.js";
import { bindPointer, track } from "./pointer-track.js";
import { bySampleId } from "./sample-kit.js";
import { prefersReducedMotion } from "./tween.js";

// Strategy table: each effect turns the pointer position into CSS custom properties; CSS draws the effect.
const write = (el, values) => {
  for (const [name, value] of Object.entries(values)) el.style.setProperty(name, value);
};
const clear =
  (...names) =>
  (el) =>
    names.forEach((name) => el.style.removeProperty(name));
// Follow: the element under the pointer sits exactly at it (label, spotlight, follower).
const follow = {
  move: (el, x, y) => write(el, { "--x": `${x.toFixed(1)}px`, "--y": `${y.toFixed(1)}px` }),
  leave: clear("--x", "--y"),
};
// Decorative pulls are skipped under reduced motion; position-reporting effects are not.
const decorative = (move) => (el, x, y, rect) => prefersReducedMotion() || move(el, x, y, rect);
const effects = {
  cursorLabel: follow,
  spotlight: follow,
  // The dot is placed inside its stage, so the pointer is re-based from the card to that stage.
  follower: {
    move: (el, x, y, rect) => {
      const stage = el.querySelector(".pe-follow-stage").getBoundingClientRect();
      follow.move(el, x - (stage.left - rect.left), y - (stage.top - rect.top));
    },
    leave: follow.leave,
  },
  magnetic: {
    move: decorative((el, x, y, rect) =>
      write(el, {
        "--x": `${((x / rect.width - 0.5) * 20).toFixed(1)}px`,
        "--y": `${((y / rect.height - 0.5) * 16).toFixed(1)}px`,
      }),
    ),
    leave: clear("--x", "--y"),
  },
  tilt: {
    move: decorative((el, x, y, rect) =>
      write(el, {
        "--rx": `${((y / rect.height - 0.5) * -18).toFixed(2)}deg`,
        "--ry": `${((x / rect.width - 0.5) * 18).toFixed(2)}deg`,
      }),
    ),
    leave: clear("--rx", "--ry"),
  },
  magnifier: {
    move: (el, x, y, rect) =>
      write(el, {
        "--x": `${Math.max(0, Math.min(100, (x / rect.width) * 100)).toFixed(1)}%`,
        "--y": `${Math.max(0, Math.min(100, (y / rect.height) * 100)).toFixed(1)}%`,
      }),
    leave: clear("--x", "--y"),
  },
};

// Grab cursor: the shared one-pointer template drags the thumb; arrow keys move it too.
function setupGrab(root, scope, card) {
  const bar = card.querySelector("[data-grab-track]");
  const thumb = card.querySelector("[data-grab-thumb]");
  let value = 50;
  let start = 50;
  const set = (next) => {
    value = Math.max(0, Math.min(100, Math.round(next)));
    card.style.setProperty("--x", `${value}%`);
    thumb.setAttribute("aria-valuenow", String(value));
  };
  const say = () => announce(root, `잡기 슬라이더 위치: ${value}%`);
  track(scope, thumb, {
    start: () => {
      start = value;
      card.dataset.grabbing = "true";
    },
    move: (dx) => set(start + (dx / bar.clientWidth) * 100),
    end: () => {
      delete card.dataset.grabbing;
      say();
    },
  });
  scope.on(thumb, "keydown", (event) => {
    const step = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10 }[event.key];
    if (!step) return;
    event.preventDefault();
    set(value + step);
    say();
  });
  set(50);
}

function initPointerGrid(root, scope) {
  for (const card of root.querySelectorAll("[data-pe-effect]")) {
    const key = card.dataset.peEffect;
    if (key === "grab") {
      setupGrab(root, scope, card);
      continue;
    }
    const strategy = effects[key];
    if (!strategy) continue;
    bindPointer(scope, card, {
      move: (x, y, rect) => strategy.move(card, x, y, rect),
      leave: () => strategy.leave(card),
    });
  }
}

export const pointerEffects = bySampleId({
  "cursor-effects": initPointerGrid,
  "hover-effects": initPointerGrid,
});
