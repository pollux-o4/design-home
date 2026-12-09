import { mkdir, readdir, rename, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { library } from "../home-library.js";

const output = fileURLToPath(new URL("../../design-library/data/", import.meta.url));
const contexts = join(output, "contexts");

// Readers (dev server, tests, other sessions) may fetch while this runs: every file is
// replaced by rename, so a reader sees the old or the new file, never a missing one.
async function replace(path, value) {
  const temporary = `${path}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(value));
  await rename(temporary, path);
}

await mkdir(contexts, { recursive: true });
const designs = library.designs().map(({ documentPath, ...design }) => design);
const written = new Set();
for (const design of designs) {
  const { documentPath, ...context } = await library.context(design.id);
  context.sourceFiles = context.sourceFiles.map(({ absolutePath, ...file }) => file);
  await replace(join(contexts, `${design.id}.json`), context);
  written.add(`${design.id}.json`);
}
// The index goes last so it never names a context that is not written yet.
await replace(join(output, "catalog.json"), { schemaVersion: 1, designs });
for (const name of await readdir(contexts))
  if (!written.has(name)) await rm(join(contexts, name), { force: true });
console.log(`Application guides: ${designs.length} designs exported`);
