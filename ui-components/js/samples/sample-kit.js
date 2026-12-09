// Shared building blocks for Strategy-map sample modules (ratings, commerce, biases, gestures).
import { tween } from "./tween.js";

// One exported behavior dispatches to the strategy keyed by the sample id.
export const bySampleId = (strategies) => (root, scope) =>
  strategies[root.dataset.sampleId]?.(root, scope);

// Restart a CSS animation class even when it is already applied.
export function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

export const won = (n) => `${Math.round(n).toLocaleString("ko-KR")}원`;
export const parseNumber = (text) => Number(text.replace(/[^\d.]/g, ""));

// Count a displayed number from what it shows now to `to`; returns the cancel function.
export function countTo(scope, root, el, to, { format = won, ms = 360, done } = {}) {
  return tween(scope, {
    from: parseNumber(el.textContent),
    to,
    ms,
    root,
    step: (v) => {
      el.textContent = format(v);
    },
    done: () => {
      el.textContent = format(to);
      done?.();
    },
  });
}

/* Mode switch: a segmented group of [data-mode] buttons inside [data-mode-switch] picks one
   mode. Markup declares which parts belong to which mode with [data-mode-panel="a b"], so a
   new mode needs no script. Arrow keys move between modes; `apply(mode, { label, initial })` handles the rest. */
export function modeSwitch(root, scope, apply) {
  const group = root.querySelector("[data-mode-switch]");
  const buttons = [...group.querySelectorAll("[data-mode]")];
  const panels = [...root.querySelectorAll("[data-mode-panel]")];
  function select(button, focus = false, initial = false) {
    const mode = button.dataset.mode;
    for (const b of buttons) {
      const on = b === button;
      b.setAttribute("aria-pressed", String(on));
      b.tabIndex = on ? 0 : -1;
    }
    for (const p of panels) p.hidden = !p.dataset.modePanel.split(" ").includes(mode);
    root.dataset.mode = mode;
    if (focus) button.focus();
    apply?.(mode, { label: button.textContent.trim(), initial });
  }
  scope.on(group, "click", (event) => {
    const button = event.target.closest("[data-mode]");
    if (button) select(button);
  });
  scope.on(group, "keydown", (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const i = buttons.indexOf(document.activeElement);
    select(buttons[(i + step + buttons.length) % buttons.length], true);
  });
  select(buttons.find((b) => b.getAttribute("aria-pressed") === "true") ?? buttons[0], false, true);
  return { select: (mode) => select(buttons.find((b) => b.dataset.mode === mode)) };
}

/* Flip a boolean aria-* state (pressed, expanded) and return the new value. */
export function toggleAria(el, attr = "aria-pressed") {
  const next = el.getAttribute(attr) !== "true";
  el.setAttribute(attr, String(next));
  return next;
}

/* One click listener per root; the first selector the click is inside picks the handler (Strategy table). */
export function delegate(root, scope, handlers) {
  const table = Object.entries(handlers);
  scope.on(root, "click", (event) => {
    for (const [selector, handle] of table) {
      const el = event.target.closest(selector);
      if (el && root.contains(el)) return handle(el, event);
    }
  });
}
