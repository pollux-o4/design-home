import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { parseShard, planShards, testDurations } from "../scripts/quality/shards.mjs";

const files = Object.keys(testDurations);

test("tool_001 shards run every file exactly once, including unmeasured ones", () => {
  const all = [...files, "tests/brand-new.test.mjs"];
  const planned = planShards(all, 5).flatMap((shard) => shard.files);
  assert.deepEqual(planned.toSorted(), all.toSorted());
});

test("tool_001 CI shards balance measured time and cover the whole plan", () => {
  const workflow = readFileSync(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8");
  const shards = JSON.parse(workflow.match(/shard: (\[[^\]]+\])/u)[1]);
  const count = shards.length;
  assert.deepEqual(
    shards,
    Array.from({ length: count }, (_, i) => i + 1),
  );
  assert.ok(workflow.includes("TEST_SHARD: ${{ matrix.shard }}/" + count));
  const total = files.reduce((sum, file) => sum + testDurations[file], 0);
  const slowest = Math.max(...planShards(files, count).map((shard) => shard.seconds));
  assert.ok(slowest <= (total / count) * 1.1, `slowest shard ${slowest}s of ${total}s total`);
});

test("tool_001 measured durations only name existing files", () => {
  assert.deepEqual(
    files.filter((file) => !existsSync(new URL(`../${file}`, import.meta.url))),
    [],
  );
});

test("tool_001 shard input rejects values that would silently run nothing", () => {
  assert.equal(parseShard(undefined), null);
  assert.deepEqual(parseShard("2/5"), { index: 2, count: 5 });
  for (const value of ["0/5", "6/5", "x", "1/0"]) assert.throws(() => parseShard(value));
});
