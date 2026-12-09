/* Streams text into an element at a reading pace; reduced motion shows it at once. Returns the cancel function. */
import { prefersReducedMotion } from "./tween.js";

export function streamText(scope, el, text, { cps = 28, done } = {}) {
  const skip = () =>
    prefersReducedMotion() || document.hidden || Boolean(el.closest("[hidden], [inert]"));
  if (skip()) {
    el.textContent = text;
    done?.();
    return () => {};
  }
  const start = performance.now();
  let frame = 0;
  let stopped = false;
  const tick = (now) => {
    if (stopped) return;
    if (skip()) {
      el.textContent = text;
      done?.();
      return;
    }
    const count = Math.min(text.length, Math.floor(((now - start) / 1000) * cps) + 1);
    el.textContent = text.slice(0, count);
    if (count < text.length) frame = requestAnimationFrame(tick);
    else done?.();
  };
  el.textContent = text.slice(0, 1);
  frame = requestAnimationFrame(tick);
  const cancel = () => {
    stopped = true;
    cancelAnimationFrame(frame);
  };
  scope.own(cancel);
  return cancel;
}
