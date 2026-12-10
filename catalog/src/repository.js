import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { parseDesignDocument } from "./catalog.js";

// Repository + cache proxy: documents are parsed again only when a file is added, removed or edited.
// Validation (stat) costs O(D) per call; parsing O(total bytes) runs only after a change.
export function createDocumentRepository(documentsRoot) {
  const root = documentsRoot ? resolve(documentsRoot) : null;
  let cached = { fingerprint: null, designs: [], byId: new Map() };

  function snapshot() {
    if (!root) return cached;
    const files = readdirSync(root)
      .filter((name) => name.endsWith(".md"))
      .sort()
      .map((name) => {
        const path = resolve(root, name),
          stat = statSync(path, { bigint: true });
        return { path, stamp: `${name}:${stat.mtimeNs}:${stat.size}` };
      });
    const fingerprint = files.map((file) => file.stamp).join("|");
    if (fingerprint === cached.fingerprint) return cached;
    const byId = new Map();
    for (const { path } of files) {
      const design = parseDesignDocument(readFileSync(path, "utf8"), path);
      if (byId.has(design.id)) throw new Error(`${path}: 중복 디자인 ID ${design.id}`);
      byId.set(design.id, design);
    }
    cached = { fingerprint, designs: [...byId.values()], byId };
    return cached;
  }

  return {
    all: () => snapshot().designs,
    get: (id) => snapshot().byId.get(id) ?? null,
  };
}
