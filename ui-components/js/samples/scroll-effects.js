/* Shared scroll observation engine: one IntersectionObserver for reveals, rAF-coalesced progress. */
function scrollRatio(scroller) {
  const range = scroller.scrollHeight - scroller.clientHeight;
  return range > 0 ? Math.max(0, Math.min(1, scroller.scrollTop / range)) : 0;
}

export function observeScroll(scope, scroller, { reveal, progress, threshold = 0.2 } = {}) {
  if (!scroller) return;

  if (reveal) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          reveal(entry.target, entry.isIntersecting);
        }
      },
      { root: scroller, threshold },
    );
    scroller.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    scope.own(() => observer.disconnect());
  }

  if (progress) {
    let rafId = 0;
    const emit = () => {
      rafId = 0;
      progress(scrollRatio(scroller), scroller.scrollTop);
    };
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(emit);
    };
    scope.on(scroller, "scroll", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(scroller);
    scope.own(() => {
      if (rafId) cancelAnimationFrame(rafId);
      resize.disconnect();
    });
    emit();
  }
}
