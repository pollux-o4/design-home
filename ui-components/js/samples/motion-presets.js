/* Motion presets: FLIP helper, 9 pure screen-transition strategies, and parallel runner. */

// FLIP Template Method: measure every target, mutate once, then play each target back from its old box.
// `extra(isFirst)` adds per-frame properties (e.g. border radius); `skip(el)` leaves an element alone.
export function flip(motion, targets, mutate, { duration = 320, extra = () => ({}), skip } = {}) {
  const list = [...targets];
  const first = new Map(list.map((el) => [el, el.getBoundingClientRect()]));
  mutate();
  return Promise.all(
    list.map((el) => {
      if (skip?.(el)) return undefined;
      const a = first.get(el);
      const b = el.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      const sx = b.width ? a.width / b.width : 1;
      const sy = b.height ? a.height / b.height : 1;
      if (!dx && !dy && sx === 1 && sy === 1) return undefined;
      return motion.play(
        el,
        [
          {
            transformOrigin: "top left",
            transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
            ...extra(true),
          },
          { transformOrigin: "top left", transform: "none", ...extra(false) },
        ],
        { duration },
      );
    }),
  );
}

// Template Method: every preset is played forward to open and with `direction: "reverse"` to go back,
// so one table describes both directions and the two can never drift apart.
export const run = (motion, steps, { reverse = false } = {}) =>
  Promise.all(
    steps.map(([el, keyframes, options]) =>
      motion.play(el, keyframes, { ...options, direction: reverse ? "reverse" : "normal" }),
    ),
  );

const step = (el, from, to, duration = 320, extra = {}) => [
  el,
  [from, to],
  { duration, fill: "both", ...extra },
];
// `origin` is the tapped item's box relative to the stage, so expand-style presets grow from it.
const inset = ({ x, y, w, h }, stage) =>
  `inset(${y}px ${stage.w - x - w}px ${stage.h - y - h}px ${x}px round 12px)`;

// Strategy table: (from, to, ctx) => steps. `from` is the leaving screen, `to` the arriving one.
export const presets = {
  push: (from, to) => [
    step(from, { transform: "none" }, { transform: "translateX(-30%)", opacity: 0.6 }),
    step(to, { transform: "translateX(100%)" }, { transform: "none" }),
  ],
  modal: (from, to) => [
    step(from, { opacity: 1 }, { opacity: 0.45 }),
    step(to, { transform: "translateY(100%)" }, { transform: "none" }, 360),
  ],
  fadeThrough: (from, to) => [
    step(from, { opacity: 1 }, { opacity: 0 }, 140),
    step(to, { opacity: 0, transform: "scale(0.92)" }, { opacity: 1, transform: "none" }, 220, {
      delay: 140,
    }),
  ],
  shared: (from, to, { origin, stage }) => [
    step(from, { opacity: 1 }, { opacity: 0 }, 200),
    step(to, { clipPath: inset(origin, stage) }, { clipPath: "inset(0 0 0 0 round 0)" }, 380),
  ],
  cardExpand: (from, to, { origin, stage }) => [
    step(from, { transform: "none" }, { transform: "scale(0.94)", opacity: 0.5 }),
    step(
      to,
      { clipPath: inset(origin, stage), transform: "translateY(4px)" },
      { clipPath: "inset(0 0 0 0 round 0)", transform: "none" },
      420,
    ),
  ],
  zoom: (from, to) => [
    step(from, { transform: "none", opacity: 1 }, { transform: "scale(1.15)", opacity: 0 }, 260),
    step(to, { transform: "scale(0.6)", opacity: 0 }, { transform: "none", opacity: 1 }, 300),
  ],
  stagger: (from, to, { items = [] }) => [
    step(from, { opacity: 1 }, { opacity: 0 }, 160),
    ...items.map((item, i) =>
      step(
        item,
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
        260,
        { delay: 120 + i * 70 },
      ),
    ),
  ],
  tabSwitch: (from, to) => [
    step(from, { transform: "none" }, { transform: "translateX(-100%)" }, 260),
    step(to, { transform: "translateX(100%)" }, { transform: "none" }, 260),
  ],
  sheetExpand: (from, to) => [
    step(from, { transform: "none" }, { transform: "scale(0.92)", opacity: 0.6 }, 380),
    step(
      to,
      { transform: "translateY(62%)", borderRadius: "18px 18px 0 0" },
      { transform: "none", borderRadius: "0" },
      380,
    ),
  ],
};
