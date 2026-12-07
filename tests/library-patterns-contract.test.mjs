import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { topics } from "../ui-components/js/pattern-taxonomy.js";

// Library component documents are guides for Patterns samples: every preview must resolve to a
// sample that a learning topic references and that its declared source defines.
const catalog = JSON.parse(readFileSync("design-library/data/catalog.json", "utf8"));
const referenced = new Set(topics.flatMap((topic) => topic.groups.flatMap((group) => group.ids)));

test("component documents preview samples that Patterns topics reference and sources define", () => {
  const components = catalog.designs.filter((design) => design.kind === "component");
  assert.ok(components.length > 0);
  for (const design of components) {
    for (const source of design.sources) assert.ok(existsSync(source), `${design.id}: ${source}`);
    const sampleId = new URL(design.previewPath, "http://local").searchParams.get("component");
    // Standalone component pages (no specimen parameter) are checked by their own page tests.
    if (!sampleId) continue;
    assert.ok(referenced.has(sampleId), `${design.id}: ${sampleId} is not in any Patterns topic`);
    const definitions = design.sources
      .filter((source) => source.startsWith("ui-components/js/components/"))
      .map((source) => readFileSync(source, "utf8"));
    assert.ok(
      definitions.some((text) => text.includes(`"${sampleId}"`)),
      `${design.id}: no declared component source defines ${sampleId}`,
    );
  }
});
test("glossary loads every Patterns definition module so referenced samples resolve", async () => {
  const { readFile } = await import("node:fs/promises");
  const scripts = (html) =>
    [...html.matchAll(/ui-components\/js\/components\/[\w-]+\.js|js\/components\/[\w-]+\.js/g)].map(
      (m) => m[0].replace(/^.*components\//, ""),
    );
  const patterns = scripts(
    await readFile(new URL("../ui-components/index.html", import.meta.url), "utf8"),
  );
  const glossary = new Set(
    scripts(await readFile(new URL("../glossary/index.html", import.meta.url), "utf8")),
  );
  assert.deepEqual(
    patterns.filter((name) => !glossary.has(name)),
    [],
  );
});
