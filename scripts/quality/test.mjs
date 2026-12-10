import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseShard, planShards } from "./shards.mjs";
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

// TEST_SHARD="i/n" runs one time-balanced share of the browser files; unit files run in the check job.
const shard = parseShard(process.env.TEST_SHARD);
const browserFiles = allFiles.filter((file) => !unitTestFiles.includes(file));
const files = shard ? planShards(browserFiles, shard.count)[shard.index - 1].files : allFiles;

// Browser engines share the CI runner; serialize files to avoid starving actionability frames.
const concurrency = process.env.CI ? 1 : 4;
const result = spawnSync(
  process.execPath,
  ["--test", `--test-concurrency=${concurrency}`, ...files],
  { cwd: root, stdio: "inherit" },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
