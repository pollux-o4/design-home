import assert from "node:assert/strict";
import { runFeature } from "./support/gherkin.mjs";
import { loadGlossaryEntries } from "../scripts/glossary/entries.mjs";
import { runGlossaryCli } from "../scripts/glossary/cli.mjs";
import { outlineTerms } from "../glossary/js/term-outline.js";
import { categories } from "../glossary/js/catalog.js";
import { motionDemos } from "../glossary/js/motion-demos.js";

// 검증: UX-001 (용어집 한눈 구조), TOOL-001 (CLI 재현성)
await runFeature(new URL("./features/glossary-outline.feature", import.meta.url), [
  [/^용어집 항목$/u, async (world) => (world.entries = await loadGlossaryEntries())],
  [/^개요를 만든다$/u, (world) => (world.outline = outlineTerms(world.entries, categories))],
  [
    /^모든 용어가 카테고리 아래 묶음에 정확히 한 번 속한다$/u,
    (world) => {
      const ids = world.outline.flatMap((c) => c.groups.flatMap((g) => g.entries.map((e) => e.id)));
      assert.deepEqual(ids.toSorted(), world.entries.map((e) => e.id).toSorted());
    },
  ],
  [
    /^"(.+)" 카테고리에 "(.+)" 묶음이 있다$/u,
    (world, category, group) =>
      assert.ok(world.outline.find((c) => c.id === category).groups.some((g) => g.title === group)),
  ],
  [
    /^다음 용어가 있다: (.+)$/u,
    (world, list) => {
      const ids = new Set(world.entries.map((e) => e.id));
      assert.deepEqual(
        list.split(", ").filter((id) => !ids.has(id)),
        [],
      );
    },
  ],
  [
    /^CLI에서 "(.+)"을 검색한다$/u,
    async (world, query) => (world.output = await runGlossaryCli([query])),
  ],
  [
    /^결과에 "(.+)"이 있다$/u,
    (world, id) => assert.match(world.output, new RegExp(`\\[${id}\\]`, "u")),
  ],
  [
    /^CLI를 "(.+)" 옵션으로 실행한다$/u,
    async (world, flag) => (world.output = await runGlossaryCli([flag])),
  ],
  [
    /^JSON 항목 수는 용어집 항목 수와 같다$/u,
    async (world) => {
      world.json = JSON.parse(world.output);
      assert.equal(world.json.length, (await loadGlossaryEntries()).length);
    },
  ],
  [
    /^JSON 항목마다 카테고리와 묶음이 있다$/u,
    (world) =>
      assert.deepEqual(
        world.json.filter((e) => !e.category || !e.group?.title),
        [],
      ),
  ],
  [/^모션 데모 정의$/u, (world) => (world.demos = motionDemos)],
  [
    /^모든 데모가 장면 설명과 아이콘을 갖는다$/u,
    (world) =>
      assert.deepEqual(
        world.demos
          .filter((demo) => {
            const html = demo.render();
            return (
              !/class="motion-scene">[^<]{4,}/u.test(html) ||
              !/<svg class="motion-icon"/u.test(html)
            );
          })
          .map((demo) => demo.id),
        [],
      ),
  ],
]);
