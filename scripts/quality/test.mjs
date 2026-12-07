import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const files = [
  ["tests", ".test.mjs"],
  ["catalog/tests", ".test.js"],
].flatMap(([directory, suffix]) =>
  readdirSync(new URL(`../../${directory}/`, import.meta.url))
    .filter((name) => name.endsWith(suffix))
    .sort()
    .map((name) => `${directory}/${name}`),
);
// Browser engines share the CI runner; serialize files to avoid starving actionability frames.
const concurrency = process.env.CI ? 1 : 4;
const result = spawnSync(
  process.execPath,
  ["--test", `--test-concurrency=${concurrency}`, ...files],
  { cwd: root, stdio: "inherit" },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
