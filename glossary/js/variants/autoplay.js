const REPLAY_MS = 1800;

// shortcut: CSS :hover-only gallery effects cannot be triggered programmatically via PointerEvent, revisit if gallery cards add a data-hover-preview class
function replayPointerCard(card, step) {
  const rect = card.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  if (step % 2 === 0) {
    const clientX = rect.left + rect.width * 0.65;
    const clientY = rect.top + rect.height * 0.45;
    card.dispatchEvent(new PointerEvent("pointermove", { clientX, clientY, bubbles: true }));
  } else {
    card.dispatchEvent(new PointerEvent("pointerleave", { bubbles: false }));
  }
}

function findReplayTarget(cell) {
  if (cell.matches("[data-replay]") && cell.checkVisibility()) return cell;
  for (const el of cell.querySelectorAll("[data-replay]")) {
    if (el.checkVisibility()) return el;
  }
  return null;
}

/** Generic autoplay scheduler for variant cells marked with [data-replay]. */
export function createAutoplay({ root, stage, cells }) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasReplay = cells.some(
    (cell) => cell.matches("[data-replay]") || cell.querySelector("[data-replay]"),
  );

  if (reduced) {
    root.dataset.autoplay = "off";
    return () => {};
  }
  if (!hasReplay) {
    root.dataset.autoplay = "static";
    return () => {};
  }
  root.dataset.autoplay = "running";

  // Replays are not news: nine cells announcing every tick would drown a screen reader.
  for (const region of stage.querySelectorAll("[aria-live],[role=status],[role=alert]")) {
    region.setAttribute("aria-live", "off");
  }

  const pausedCells = new WeakSet();
  const pauseCell = (event) => {
    const cell = cells.find((item) => item.contains(event.target));
    if (cell) pausedCells.add(cell);
  };
  for (const type of ["pointerdown", "keydown", "focusin"]) {
    stage.addEventListener(type, pauseCell);
  }

  let visible = true;
  let step = 0;
  let timer = null;

  const tick = () => {
    if (!visible || document.hidden) return;
    const currentStep = step++;
    // Samples move focus when a person opens or goes back; a replay must leave the reader where they are.
    const focused = document.activeElement;
    cells.forEach((cell) => {
      if (pausedCells.has(cell)) return;
      const target = findReplayTarget(cell);
      if (!target) return;
      if (target.dataset.replay === "pointer") {
        replayPointerCard(target, currentStep);
      } else {
        target.click();
      }
      cell.dataset.plays = String(Number(cell.dataset.plays ?? 0) + 1);
    });
    if (document.activeElement !== focused) {
      if (focused && focused !== document.body) focused.focus({ preventScroll: true });
      else document.activeElement?.blur();
    }
  };

  const sync = () => {
    if (visible && !document.hidden) {
      if (!timer) timer = window.setInterval(tick, REPLAY_MS);
    } else if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  let disposed = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (disposed || !root.isConnected) return;
      visible = entries.some((entry) => entry.isIntersecting);
      sync();
    },
    { rootMargin: "300px 0px" },
  );
  const rafId = window.requestAnimationFrame(() => {
    if (!disposed && root.isConnected) observer.observe(root);
  });

  const onVisibility = () => sync();
  document.addEventListener("visibilitychange", onVisibility);
  sync();

  return () => {
    disposed = true;
    window.cancelAnimationFrame(rafId);
    if (timer) window.clearInterval(timer);
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    for (const type of ["pointerdown", "keydown", "focusin"]) {
      stage.removeEventListener(type, pauseCell);
    }
  };
}
