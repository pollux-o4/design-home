import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { unitTestFiles } from "../scripts/quality/test-unit.mjs";

test("unit test group contains Node-only tests", async () => {
  assert.ok(unitTestFiles.length > 0);

  for (const file of unitTestFiles) {
    const source = await readFile(new URL(`../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /from\s+["']playwright["']/u, `${file} imports Playwright`);
    // runFeature registers one node:test per Gherkin scenario.
    assert.match(source, /\b(?:test|runFeature)\s*\(/u, `${file} does not register a Node test`);
  }
});

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("tool_001 CI browser image follows the installed Playwright version", async () => {
  const ci = await read(".github/workflows/ci.yml");
  const { devDependencies } = JSON.parse(await read("package.json"));
  assert.match(devDependencies.playwright, /^\d+\.\d+\.\d+$/u);
  assert.deepEqual(ci.match(/(?<=image: )mcr\.microsoft\.com\/playwright:.+/gu), [
    "mcr.microsoft.com/playwright:v${{ needs.check.outputs.playwright }}-noble",
  ]);
});

test("tool_001 dependency auto-merge only accepts the checked minor-and-patch group", async () => {
  const ci = await read(".github/workflows/ci.yml");
  const job = ci.split("\n  dependabot-merge:\n")[1];
  assert.ok(job);
  for (const guard of [
    "needs.ci-ok.result == 'success'",
    "github.actor == 'dependabot[bot]'",
    "github.event.pull_request.user.login == 'dependabot[bot]'",
    "github.base_ref == 'dev'",
    "'dependabot/npm_and_yarn/dev/minor-and-patch-'",
    '--match-head-commit "$HEAD_SHA"',
  ]) {
    assert.ok(job.includes(guard), `missing guard: ${guard}`);
  }
  assert.match(
    await read(".github/dependabot.yml"),
    /minor-and-patch:\n\s+update-types: \[minor, patch\]/u,
  );
});
