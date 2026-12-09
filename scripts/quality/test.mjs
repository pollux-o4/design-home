import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { unitTestFiles } from "./test-unit.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const allFiles = [
  ["tests", ".test.mjs"],
  ["catalog/tests", ".test.js"],
].flatMap(([directory, suffix]) =>
  readdirSync(new URL(`../../${directory}/`, import.meta.url))
    .filter((name) => name.endsWith(suffix))
    .sort()
    .map((name) => `${directory}/${name}`),
);

// TEST_SHARD="i/n" runs the browser files whose sorted index ≡ i-1 (mod n); unit files run in the check job.
const shard = process.env.TEST_SHARD?.match(/^(\d+)\/(\d+)$/);
const files = shard
  ? allFiles
      .filter((file) => !unitTestFiles.includes(file))
      .filter((_, index) => index % Number(shard[2]) === Number(shard[1]) - 1)
  : allFiles;

// Browser engines share the CI runner; serialize files to avoid starving actionability frames.
const concurrency = process.env.CI ? 1 : 4;
const result = spawnSync(
  process.execPath,
  ["--test", `--test-concurrency=${concurrency}`, ...files],
  { cwd: root, stdio: "inherit" },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
