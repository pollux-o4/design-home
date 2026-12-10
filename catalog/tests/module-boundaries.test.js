import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";

const imports = async (directory) => {
  const found = [];
  for (const name of await readdir(new URL(`../${directory}/`, import.meta.url))) {
    if (!name.endsWith(".js")) continue;
    const source = await readFile(new URL(`../${directory}/${name}`, import.meta.url), "utf8");
    for (const [, specifier] of source.matchAll(/^import[^"']*["']([^"']+)["']/gmu))
      found.push({ file: `${directory}/${name}`, specifier });
  }
  return found;
};

test("mod_001 catalog core depends only on itself and Node built-ins", async () => {
  for (const { file, specifier } of await imports("src"))
    assert.ok(
      specifier.startsWith("./") || specifier.startsWith("node:"),
      `${file} imports ${specifier}`,
    );
});

// A core module is browser-safe when nothing it reaches imports a Node built-in.
async function browserSafeCore() {
  const names = (await readdir(new URL("../src/", import.meta.url))).filter((name) =>
    name.endsWith(".js"),
  );
  const graph = new Map(names.map((name) => [name, []]));
  for (const { file, specifier } of await imports("src")) {
    const name = file.slice("src/".length);
    graph.get(name).push(specifier);
  }
  const safe = (name, seen = new Set()) =>
    !seen.has(name) &&
    (graph.get(name) ?? []).every(
      (specifier) =>
        !specifier.startsWith("node:") && safe(specifier.slice(2), new Set([...seen, name])),
    );
  return new Set([...graph.keys()].filter((name) => safe(name)).map((name) => `../src/${name}`));
}

test("mod_001 catalog web uses browser-safe core modules and shared assets only", async () => {
  const browserSafe = await browserSafeCore();
  assert.ok(browserSafe.has("../src/query.js"));
  assert.equal(browserSafe.has("../src/repository.js"), false);
  for (const { file, specifier } of await imports("web"))
    assert.ok(
      (specifier.startsWith("./") && !specifier.includes("..")) ||
        browserSafe.has(specifier) ||
        specifier.startsWith("../../shared/js/"),
      `${file} imports ${specifier}`,
    );
});
