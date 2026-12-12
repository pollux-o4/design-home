// Pure rules over what a demo measured in the page: which quality gaps it shows and how bad they are.
// Heuristics point a reviewer at the weakest demos first; the frames are the evidence, not the score.

const compositeOnly = new Set([
  "transform",
  "opacity",
  "filter",
  "clip-path",
  "translate",
  "scale",
  "rotate",
  "offset",
  // Paint-only and cheap on small surfaces; morphs need it.
  "border-radius",
  "stroke-dashoffset",
]);

/** Each rule: [flag, weight, test(metrics)]. Weights add up to the gap score used for ordering. */
const rules = [
  // A shape with no words, icon or control gives no hint of where the pattern is used;
  // a labelled control is already a real interface piece.
  ["abstract", 3, (m) => m.textChars < 8 && m.icons === 0 && m.controls === 0],
  // A single labelled control is a complete demo of that control, so only control-less scenes count.
  ["sparse", 1, (m) => m.textChars < 24 && m.elements < 8 && m.controls === 0],
  ["monochrome", 1, (m) => m.colors <= 2],
  [
    "no-motion",
    3,
    (m) => m.motionExpected && m.animations === 0 && !m.transitions && !m.scrollDriven,
  ],
  ["slow", 1, (m) => m.animations > 0 && !m.looping && m.longestMs > 1000],
  [
    "linear",
    1,
    (m) =>
      !m.looping &&
      m.linearAnimations > 0 &&
      m.linearAnimations === m.animations &&
      !m.keyframeEasing,
  ],
  [
    "layout-props",
    2,
    (m) =>
      m.animatedProps.some(
        (prop) =>
          !compositeOnly.has(prop) && !/shadow|color|^fill$|^stroke$|^border-.*radius$/u.test(prop),
      ),
  ],
  ["overflow", 2, (m) => m.overflowX],
  ["console-error", 3, (m) => m.errors > 0],
];

/** Flags and a gap score for one demo; one pass over the rules. */
export function judgeDemo(metrics) {
  return rules.reduce(
    (result, [flag, weight, test]) => {
      if (!test(metrics)) return result;
      result.flags.push(flag);
      result.score += weight;
      return result;
    },
    { flags: [], score: 0 },
  );
}

/** What a learner sees across states: the richest value of each metric; O(keys). */
export function mergeStates(before, after) {
  const merged = { ...before };
  for (const [key, value] of Object.entries(after)) {
    const prior = before[key];
    if (typeof value === "number") merged[key] = Math.max(prior ?? 0, value);
    else if (typeof value === "boolean") merged[key] = Boolean(prior) || value;
    else if (Array.isArray(value)) merged[key] = [...new Set([...(prior ?? []), ...value])];
  }
  return merged;
}
