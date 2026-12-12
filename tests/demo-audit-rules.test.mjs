import assert from "node:assert/strict";
import { runFeature } from "./support/gherkin.mjs";
import { judgeDemo } from "../scripts/review/demo-audit-rules.mjs";

const base = {
  textChars: 0,
  icons: 0,
  controls: 1,
  elements: 3,
  colors: 2,
  motionExpected: false,
  animations: 0,
  transitions: false,
  looping: false,
  longestMs: 0,
  linearAnimations: 0,
  keyframeEasing: false,
  animatedProps: [],
  overflowX: false,
  errors: 0,
};

await runFeature(new URL("./features/demo-audit.feature", import.meta.url), [
  [/^글자 0자, 아이콘 0개, 조작 1개인 데모 측정값$/u, (w) => (w.metrics = base)],
  [
    /^글자 60자, 아이콘 2개, 조작 2개, 색 5개인 데모 측정값$/u,
    (w) => (w.metrics = { ...base, textChars: 60, icons: 2, controls: 2, colors: 5, elements: 14 }),
  ],
  [
    /^움직임이 기대되지만 애니메이션이 0개인 데모 측정값$/u,
    (w) =>
      (w.metrics = {
        ...base,
        textChars: 40,
        icons: 1,
        colors: 4,
        elements: 10,
        motionExpected: true,
      }),
  ],
  [/^판정한다$/u, (w) => (w.result = judgeDemo(w.metrics))],
  [
    /^"(.+)" 표시가 붙는다$/u,
    (w, flag) => assert.ok(w.result.flags.includes(flag), w.result.flags.join()),
  ],
  [/^표시가 없다$/u, (w) => assert.deepEqual(w.result.flags, [])],
]);
