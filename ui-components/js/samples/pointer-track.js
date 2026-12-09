// Template for one-pointer gestures: capture, report the delta, release.
export function track(scope, el, { start, move, end }) {
  let origin = null;
  scope.on(el, "pointerdown", (event) => {
    if (event.button !== 0 || start?.(event) === false) return;
    origin = { x: event.clientX, y: event.clientY, id: event.pointerId };
    el.setPointerCapture(event.pointerId);
    el.classList.add("is-dragging");
  });
  scope.on(el, "pointermove", (event) => {
    if (origin?.id === event.pointerId)
      move(event.clientX - origin.x, event.clientY - origin.y, event);
  });
  const finish = (event) => {
    if (origin?.id !== event.pointerId) return;
    const dx = event.clientX - origin.x,
      dy = event.clientY - origin.y;
    origin = null;
    el.classList.remove("is-dragging");
    end(dx, dy, event);
  };
  scope.on(el, "pointerup", finish);
  scope.on(el, "pointercancel", finish);
}
// System back gesture: a press within `edge` px of the left side that travels past `ratio` of the width goes back.
export function edgeSwipe(scope, el, { move, back, cancel, edge = 28, ratio = 0.35 }) {
  track(scope, el, {
    start: (event) => event.clientX - el.getBoundingClientRect().left < edge,
    move: (dx) => move(Math.max(0, dx)),
    end: (dx) => (dx > el.clientWidth * ratio ? back() : cancel()),
  });
}
