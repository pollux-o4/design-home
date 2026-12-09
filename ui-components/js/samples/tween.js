// Shared value tween: one rAF loop per call, cancelled with the owning scope; reduced motion or hidden roots jump to the end.
const reducedPreference = matchMedia("(prefers-reduced-motion: reduce)");
export const prefersReducedMotion = () => reducedPreference.matches;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
export function tween(scope, { from, to, ms, step, done, root }) {
  const skip = () =>
    prefersReducedMotion() || document.hidden || Boolean(root?.closest("[hidden], [inert]"));
  const start = performance.now();
  let frame = 0;
  const tick = (now) => {
    const t = skip() ? 1 : Math.min(1, (now - start) / ms);
    step(from + (to - from) * easeOutCubic(t));
    if (t < 1) frame = requestAnimationFrame(tick);
    else done?.();
  };
  tick(start);
  const cancel = () => cancelAnimationFrame(frame);
  scope.own(cancel);
  return cancel;
}
