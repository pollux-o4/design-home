// Every --ui-* custom property a stylesheet reads must be declared somewhere, so a typo cannot silently drop a color.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const files = (dir) =>
  readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && e.name.endsWith(".css"))
    .map((e) => join(e.parentPath, e.name));
test("ui tokens used in CSS are declared", () => {
  const css = [...files("ui-components/css"), ...files("shared")].map((f) => [
    f,
    readFileSync(f, "utf8"),
  ]);
  const declared = new Set(
    css.flatMap(([, s]) => [...s.matchAll(/(--ui-[\w-]+)\s*:/g)].map((m) => m[1])),
  );
  const missing = css.flatMap(([f, s]) =>
    [...s.matchAll(/var\((--ui-[\w-]+)\s*\)/g)]
      .filter((m) => !declared.has(m[1]))
      .map((m) => `${f}: ${m[1]}`),
  );
  assert.deepEqual([...new Set(missing)], []);
});
