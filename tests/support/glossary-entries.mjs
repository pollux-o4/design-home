import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { createGlossary, createGlossarySource } from "../../glossary/js/catalog.js";

const page = new URL("../../glossary/index.html", import.meta.url);

// Run the classic Patterns scripts the glossary page loads, in its order, without a browser.
async function loadPatterns() {
  const html = await readFile(page, "utf8");
  const sources = [...html.matchAll(/<script src="([^"]+)"><\/script>/gu)]
    .map((match) => new URL(match[1], page))
    .filter((url) => url.pathname.includes("/ui-components/js/"));
  const window = {};
  const sandbox = { window, document: { currentScript: null }, URL };
  for (const url of sources) {
    sandbox.document.currentScript = { src: url.href };
    runInNewContext(await readFile(url, "utf8"), sandbox, { filename: url.pathname });
  }
  return window.CanvasCatalog.create(window.ComponentModules);
}

/** The entries the glossary page assembles, built by the same code path; throws on a broken reference. */
export async function loadGlossaryEntries() {
  return createGlossary(createGlossarySource(await loadPatterns()));
}

/** Every Patterns sample id, in catalog order. */
export async function loadPatternIds() {
  const catalog = await loadPatterns();
  return catalog.modules.flatMap((module) => catalog.components(module).map(({ id }) => id));
}
