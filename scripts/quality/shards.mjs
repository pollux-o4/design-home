// Splits test files into shards of similar run time: longest first onto the least-loaded shard (LPT).
// Durations only steer the balance, so a stale or missing entry never drops a file from the run.
import { readFileSync } from "node:fs";

/** Seconds per browser test file, measured with CI=1 on four cores. */
export const testDurations = JSON.parse(
  readFileSync(new URL("./test-durations.json", import.meta.url), "utf8"),
);

const median = (values) => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)] ?? 1;

export function parseShard(value) {
  if (!value) return null;
  const [, index, count] = value.match(/^([1-9]\d*)\/([1-9]\d*)$/u)?.map(Number) ?? [];
  if (!index || index > count) throw new Error(`TEST_SHARD must be "i/n" with 1 ≤ i ≤ n: ${value}`);
  return { index, count };
}

export function planShards(files, count, durations = testDurations) {
  const fallback = median(Object.values(durations));
  const weigh = (file) => durations[file] ?? fallback;
  const shards = Array.from({ length: count }, () => ({ seconds: 0, files: [] }));
  // Name order breaks ties, so every CI job computes the same plan on its own.
  for (const file of files.toSorted((a, b) => weigh(b) - weigh(a) || (a < b ? -1 : 1))) {
    const target = shards.reduce((least, shard) => (shard.seconds < least.seconds ? shard : least));
    target.files.push(file);
    target.seconds += weigh(file);
  }
  return shards;
}
