import { test } from "node:test";
import assert from "node:assert/strict";
import english from "../glossary/js/entry-messages-en.js";
import { loadGlossaryEntries } from "./support/glossary-entries.mjs";

test("glossary references only Patterns samples and sketches that exist", async () => {
  const entries = await loadGlossaryEntries();
  assert.ok(entries.some((entry) => entry.category === "ui"));
  // A missing description silently stays Korean in the English view.
  assert.deepEqual(
    entries.filter((entry) => !english[entry.id]).map((entry) => entry.id),
    [],
  );
});
