import { readFile } from "node:fs/promises";
import { test } from "node:test";

const keyword = /^(Given|When|Then|And|But)\s+(.+)$/u;

/** Parse a Feature file into scenarios of step texts; only the subset this repo uses. */
function parseFeature(source) {
  const scenarios = [];
  for (const raw of source.split("\n")) {
    const line = raw.trim();
    if (line.startsWith("Scenario:")) scenarios.push({ name: line.slice(9).trim(), steps: [] });
    const step = line.match(keyword);
    if (step && scenarios.length) scenarios.at(-1).steps.push(step[2]);
  }
  return scenarios;
}

/** One node:test per scenario; an unmatched step fails instead of silently passing. */
export async function runFeature(url, definitions) {
  for (const scenario of parseFeature(await readFile(url, "utf8"))) {
    test(scenario.name, async () => {
      const world = {};
      for (const text of scenario.steps) {
        const match = definitions.find(([pattern]) => pattern.test(text));
        if (!match) throw new Error(`Undefined step: ${text}`);
        await match[1](world, ...text.match(match[0]).slice(1));
      }
    });
  }
}
