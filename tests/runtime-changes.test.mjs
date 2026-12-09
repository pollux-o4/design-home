import assert from "node:assert/strict";
import test from "node:test";
import { needsBrowser } from "../scripts/quality/runtime-changes.mjs";

test("browser suites skip only when every change is non-runtime documentation", () => {
  assert.equal(needsBrowser(["docs/decisions/a.md", "README.md", ".github/dependabot.yml"]), false);
  assert.equal(needsBrowser(["docs/a.md", "ui-components/js/flow.js"]), true);
  assert.equal(needsBrowser(["design-home-library/documents/guide.md"]), true);
  assert.equal(needsBrowser([".github/workflows/ci.yml"]), true);
  assert.equal(needsBrowser([]), true);
});
