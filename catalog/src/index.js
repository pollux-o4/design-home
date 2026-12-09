import { createDocumentRepository } from "./repository.js";
import { searchDocuments } from "./query.js";
import { getDesignContext } from "./context.js";
export { parseDesignDocument } from "./catalog.js";

const notFound = (id) =>
  Object.assign(new Error(`없는 디자인 ID: ${id}`), { code: "DESIGN_NOT_FOUND" });

// Facade: callers see search/context; the repository owns loading and caching.
export function createLibrary({ documentsRoot, sourceRoot } = {}) {
  const documents = createDocumentRepository(documentsRoot);
  return {
    designs: () => documents.all(),
    search: (query = "", tags = [], kind) => searchDocuments(documents.all(), query, tags, kind),
    async context(id) {
      const design = documents.get(id);
      if (!design) throw notFound(id);
      return getDesignContext(design, { sourceRoot });
    },
  };
}
