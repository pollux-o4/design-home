import { announce } from "./lifecycle.js";
import { modeSwitch } from "./sample-kit.js";

const px = (el) => Math.round(parseFloat(getComputedStyle(el).fontSize));
const between = (v, lo, hi, low, ok, high) => (v < lo ? low : v > hi ? high : ok);

/* Slider samples: one range drives one custom property; `say` turns the value into guidance. */
const sliders = {
  "type-measure": {
    prop: "--measure",
    unit: "ch",
    say: (v) =>
      `한 줄 너비 ${v}ch — ${between(v, 45, 75, "너무 짧음", "적정 (45–75ch)", "너무 김")}`,
  },
  "type-line-height": {
    prop: "--lh",
    digits: 1,
    say: (v) =>
      `줄 간격 ${v} — ${between(v, 1.3, 1.7, "너무 좁아 답답함", "본문 적정 범위", "너무 넓어 흩어짐")}`,
  },
  "type-tracking": { prop: "--tracking", unit: "em", digits: 2, say: (v) => `자간 ${v}em` },
  "type-fluid": {
    prop: "--fluid-w",
    unit: "px",
    say: (v, root) =>
      `컨테이너 ${v}px — 제목 크기 ${px(root.querySelector("[data-type-target]"))}px`,
  },
};

function slider(root, scope, { prop, unit = "", digits = 0, say }) {
  const input = root.querySelector("[data-typo-range]");
  const out = root.querySelector("[data-range-val]");
  const update = (initial) => {
    const v = Number(input.value).toFixed(digits);
    root.style.setProperty(prop, `${v}${unit}`);
    if (out) out.textContent = `${v}${unit}`;
    if (!initial) announce(root, say(Number(v), root));
  };
  scope.on(input, "input", () => update(false));
  update(true);
}

/* Mode samples: each mode button carries its own explanation in data-say, so copy lives in markup. */
function modes(root, scope) {
  const target = root.querySelector("[data-type-target]");
  modeSwitch(root, scope, (mode, { label, initial }) => {
    if (initial) return;
    const say = root.querySelector(`[data-mode="${mode}"]`).dataset.say ?? "";
    const size = root.dataset.sampleId === "type-scale" ? ` — 제목 ${px(target)}px` : "";
    announce(root, `${label}${say ? `: ${say}` : ""}${size}`);
  });
}

export const typography = (root, scope) => {
  const config = sliders[root.dataset.sampleId];
  return config ? slider(root, scope, config) : modes(root, scope);
};
