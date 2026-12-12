import assert from "node:assert/strict";
import { runFeature } from "./support/gherkin.mjs";
import { rankDemos, summarizeDemos } from "../scripts/review/demo-audit-report.mjs";
import { judgeDemo, mergeStates } from "../scripts/review/demo-audit-rules.mjs";

const base = {
  textChars: 0,
  icons: 0,
  controls: 0,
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
  [/^글자 0자, 아이콘 0개, 조작 0개인 데모 측정값$/u, (w) => (w.metrics = base)],
  [
    /^글자 4자, 조작 1개인 데모 측정값$/u,
    (w) => (w.metrics = { ...base, textChars: 4, controls: 1 }),
  ],
  [
    /^"(.+)" 표시가 없다$/u,
    (w, flag) => assert.ok(!w.result.flags.includes(flag), w.result.flags.join()),
  ],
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
  [
    /^닫힌 상태는 글자 5자, 연 뒤에는 글자 40자와 요소 12개인 데모 측정값$/u,
    (w) => {
      w.before = { ...base, textChars: 5, controls: 1 };
      w.after = { ...base, textChars: 40, elements: 12, controls: 1 };
    },
  ],
  [/^두 상태를 합쳐 판정한다$/u, (w) => (w.result = judgeDemo(mergeStates(w.before, w.after)))],
  [/^판정한다$/u, (w) => (w.result = judgeDemo(w.metrics))],
  [
    /^"(.+)" 표시가 붙는다$/u,
    (w, flag) => assert.ok(w.result.flags.includes(flag), w.result.flags.join()),
  ],
  [/^표시가 없다$/u, (w) => assert.deepEqual(w.result.flags, [])],
  [
    /^점수 1인 "b" 데모와 점수 4인 "a" 데모와 점수 0인 "c" 데모$/u,
    (w) =>
      (w.items = [
        { id: "b", score: 1, flags: ["sparse"] },
        { id: "a", score: 4, flags: ["abstract", "sparse"] },
        { id: "c", score: 0, flags: [] },
      ]),
  ],
  [/^리포트를 정리한다$/u, (w) => (w.ranked = rankDemos(w.items))],
  [/^순서는 "(.+)"이다$/u, (w, ids) => assert.equal(w.ranked.map((d) => d.id).join(), ids)],
  [/^요약은 "(.+)"이다$/u, (w, text) => assert.equal(summarizeDemos(w.ranked), text)],
]);
