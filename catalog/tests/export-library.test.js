import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/export-library.mjs", import.meta.url));
const index = fileURLToPath(new URL("../../design-library/data/catalog.json", import.meta.url));

// Servers and other sessions read the export while it is regenerated; the index must never vanish.
test("library export keeps the catalog index readable while it rewrites", async () => {
  const child = spawn(process.execPath, [script], { stdio: "ignore" });
  const exited = new Promise((resolve) => child.on("exit", resolve));
  let done = false,
    reads = 0,
    misses = 0;
  exited.then(() => (done = true));
  while (!done) {
    reads += 1;
    if (!existsSync(index)) misses += 1;
    await new Promise((resolve) => setImmediate(resolve));
  }
  assert.equal(await exited, 0);
  assert.ok(reads > 10, `only ${reads} reads`);
  assert.equal(misses, 0);
});
