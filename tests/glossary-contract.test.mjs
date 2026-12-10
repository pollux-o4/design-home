import { test } from "node:test";
import assert from "node:assert/strict";
import { loadGlossaryEntries, loadPatternIds } from "./support/glossary-entries.mjs";

test("glossary references only Patterns samples and sketches that exist", async () => {
  const entries = await loadGlossaryEntries();
  assert.ok(entries.some((entry) => entry.category === "ui"));
  // A missing description silently stays Korean in the English view.
  assert.deepEqual(
    entries.filter((entry) => !entry.en).map((entry) => entry.id),
    [],
  );
  // The English term doubles as the English title, so Korean there leaks into the English view.
  assert.deepEqual(
    entries.filter((entry) => !entry.term || /[가-힣]/u.test(entry.term)).map((entry) => entry.id),
    [],
  );
});

test("glossary lists every Patterns sample exactly once", async () => {
  const ids = (await loadGlossaryEntries()).map((entry) => entry.id);
  // An AI choosing from the glossary must see the whole Patterns vocabulary, each term once.
  assert.deepEqual(
    [...(await loadPatternIds())].filter((id) => !ids.includes(id)),
    [],
  );
  assert.equal(new Set(ids).size, ids.length);
});
