/* Flow state machine (State pattern): a table of states drives which [data-view] panel shows,
   the step map and the announcement. Buttons with [data-event] send events; unknown events are ignored. */
import { announce } from "./lifecycle.js";

export function createFlow(root, scope, { initial, states, onEnter }) {
  let current = initial;
  const views = [...root.querySelectorAll("[data-view]")];
  const step = root.querySelector("[data-flow-step]");
  const rail = root.querySelector("[data-flow-rail]");
  // The step map is drawn from the same table, so labels live in one place.
  const marks = new Map(
    Object.entries(states).map(([name, { label }]) => {
      const li = document.createElement("li");
      li.textContent = label;
      rail?.append(li);
      return [name, li];
    }),
  );

  function render(prev, quiet = false) {
    // A state may show several layers, e.g. a system dialog over the screen that asked for it.
    const { view = current, label } = states[current];
    const shown = [].concat(view);
    for (const el of views) {
      el.hidden = !shown.includes(el.dataset.view);
      // Only the top layer takes input, like a real modal.
      el.inert = el.dataset.view !== shown.at(-1);
    }
    for (const [name, li] of marks) {
      if (name === current) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    }
    if (step) step.textContent = label;
    if (!quiet) announce(root, `${label} 단계`);
    onEnter?.(current, prev);
  }

  function send(event) {
    const next = states[current].on?.[event];
    if (!next) return false;
    const prev = current;
    current = next;
    render(prev);
    return true;
  }

  scope.on(root, "click", (event) => {
    const trigger = event.target.closest("[data-event]");
    if (trigger) send(trigger.dataset.event);
  });

  // Back to the first step from anywhere, e.g. when the sample's subject changes.
  function reset() {
    const prev = current;
    current = initial;
    render(prev);
  }

  render(null, true);
  return { send, reset, state: () => current };
}
