// Sample modules stay small enough to read in one pass; split by concern instead of growing past the cap.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const CAP = 250;
const dirs = ["ui-components/js/samples", "ui-components/js/components"];
// Ratchet: definition files over the cap before the rule. Counts only go down; remove an entry once it fits.
const overCapBefore = {
  "ui-components/js/components/mock-screens.js": 472,
};

test("sample and definition modules stay under the line cap or shrink their ratchet", () => {
  const over = [];
  for (const dir of dirs) {
    for (const name of readdirSync(dir).filter((file) => file.endsWith(".js"))) {
      const path = `${dir}/${name}`;
      const lines = readFileSync(path, "utf8").split("\n").length - 1;
      if (lines > (overCapBefore[path] ?? CAP)) over.push(`${path}: ${lines}`);
    }
  }
  assert.deepEqual(over, []);
  for (const [path, limit] of Object.entries(overCapBefore)) {
    const lines = readFileSync(path, "utf8").split("\n").length - 1;
    assert.ok(lines > CAP, `${path} now fits (${lines}); remove it from the ratchet`);
    assert.ok(lines <= limit, `${path} grew past its ratchet (${lines} > ${limit})`);
  }
});
