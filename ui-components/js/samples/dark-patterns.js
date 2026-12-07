// One strategy for every dark-pattern sample: compare the deceptive and honest variants.
export function darkPattern(root, scope) {
  const variants = root.querySelectorAll("[data-variant]");
  const show = (mode) => {
    for (const v of variants) v.hidden = v.dataset.variant !== mode;
  };
  for (const input of root.querySelectorAll(".dark-toggle input")) {
    scope.on(input, "change", () => show(input.value));
  }
  const timer = root.querySelector("[data-timer]");
  if (!timer) return;
  // The fake countdown restarts at zero, which is exactly the deception it demonstrates.
  let left = 2;
  const id = setInterval(() => {
    left = left === 0 ? 2 : left - 1;
    timer.textContent = `00:00:0${left}`;
  }, 1000);
  scope.own(() => clearInterval(id));
}
