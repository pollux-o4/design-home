import { searchDocuments } from "../src/query.js";

async function readJSON(fetchJSON, url) {
  const response = await fetchJSON(url),
    data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "불러오지 못했습니다.");
  return data;
}
const searchQuery = ({ query, tags, kind }) => {
  const params = new URLSearchParams({ kind, q: query });
  for (const tag of tags) params.append("tag", tag);
  return params;
};

// Strategy: the local server answers live; the static build answers from exported JSON.
// Both expose the same contract, so views never branch on the deployment mode.
export function createRemoteSource({ fetch: fetchJSON = fetch } = {}) {
  const contextUrl = (id) => `/api/context?id=${encodeURIComponent(id)}`;
  return {
    search: (request) => readJSON(fetchJSON, `/api/search?${searchQuery(request)}`),
    context: (id) => readJSON(fetchJSON, contextUrl(id)),
    downloadUrl: contextUrl,
    previewUrl: (path) => path,
  };
}

export function createStaticSource({ dataRoot, siteRoot, fetch: fetchJSON = fetch }) {
  const contextUrl = (id) => new URL(`contexts/${encodeURIComponent(id)}.json`, dataRoot).href;
  let catalog;
  // One request for the catalog; the id index makes detail lookups O(1).
  const load = () =>
    (catalog ??= readJSON(fetchJSON, new URL("catalog.json", dataRoot)).then(({ designs }) => ({
      designs,
      ids: new Set(designs.map((design) => design.id)),
    })));
  return {
    async search({ query, tags, kind }) {
      return searchDocuments((await load()).designs, query, tags, kind);
    },
    async context(id) {
      if (!(await load()).ids.has(id)) throw new Error(`없는 디자인 ID: ${id}`);
      return readJSON(fetchJSON, contextUrl(id));
    },
    downloadUrl: contextUrl,
    previewUrl: (path) => (path.startsWith("/") ? new URL(path.slice(1), siteRoot).href : path),
  };
}
