import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

export const unitTestFiles = [
  "tests/build-assets.test.mjs",
  "tests/pattern-navigation-state.test.mjs",
  "tests/sample-lifecycle.test.mjs",
  "tests/trend-registry.test.mjs",
  "tests/glossary-contract.test.mjs",
  "tests/glossary-features.test.mjs",
  "tests/demo-audit-rules.test.mjs",
  "tests/dashboard-kit-usage.test.mjs",
  "tests/tooling-security.test.mjs",
  "tests/tooling-quality.test.mjs",
  "tests/library-patterns-contract.test.mjs",
  "tests/module-size.test.mjs",
  "tests/runtime-changes.test.mjs",
  "tests/release-plan.test.mjs",
  "tests/test-shards.test.mjs",
  "tests/test-harness.test.mjs",
  "catalog/tests/library.test.js",
  "catalog/tests/export-library.test.js",
  "catalog/tests/module-boundaries.test.js",
  "catalog/tests/library-source.test.js",
  "catalog/tests/search.test.js",
];

const root = fileURLToPath(new URL("../../", import.meta.url));
const invokedPath = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";

if (import.meta.url === invokedPath) {
  const result = spawnSync(process.execPath, ["--test", "--test-concurrency=4", ...unitTestFiles], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.error) console.error(result.error.message);
  process.exitCode = result.status ?? 1;
}
