import { kindOfRoute } from "../src/kinds.js";

// Adapter: translates list/detail routes into data-source requests.
export function createLibrarySource(source) {
  return {
    list(route, params) {
      const kind = kindOfRoute(route);
      if (!kind) throw new Error(`없는 목록: ${route}`);
      return source.search({
        kind: kind.id,
        query: params.get("q") ?? "",
        tags: params.getAll("tag"),
      });
    },
    detail: (_route, id) => source.context(id),
  };
}
