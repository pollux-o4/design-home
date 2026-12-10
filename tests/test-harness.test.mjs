// Browser tests take their server and browser from tests/support/site.mjs instead of rebuilding the pair.
// launch() already blocks external requests; aborting them with page.route would disable the HTTP cache.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
test("tool_001 browser tests share one server and browser setup", () => {
  const offenders = ["tests", "catalog/tests"]
    .flatMap((dir) => readdirSync(new URL(`${dir}/`, root)).map((name) => `${dir}/${name}`))
    .filter((path) => /\.test\.m?js$/u.test(path))
    .filter((path) => {
      const source = readFileSync(new URL(path, root), "utf8");
      return /\.listen\s*\(/u.test(source) || /\.launch\s*\(|\.abort\(\)/u.test(source);
    });
  assert.deepEqual(offenders, []);
});
