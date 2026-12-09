// Shared metric count-up: one rAF loop per element, ease-out, and the final
// value at once when the reader prefers reduced motion.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const format = (value, decimals) =>
    value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  window.dhCountUp = (
    el,
    end,
    { prefix = "", suffix = "", decimals = 0, duration = 1200 } = {},
  ) => {
    const write = (value) => {
      el.textContent = prefix + format(value, decimals) + suffix;
    };
    if (reduce.matches || duration <= 0) return write(end);
    let origin = null;
    const step = (now) => {
      origin ??= now;
      const t = Math.min((now - origin) / duration, 1);
      write(end * (1 - (1 - t) ** 3));
      if (t < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };
})();
