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
