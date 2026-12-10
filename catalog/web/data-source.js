async function readJSON(fetchJSON, url) {
  const response = await fetchJSON(url),
    data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "불러오지 못했습니다.");
  return data;
}
// Strategy: the local server answers live; the static build answers from exported JSON.
// Both expose the same contract, so views never branch on the deployment mode.
export function createRemoteSource({ fetch: fetchJSON = fetch } = {}) {
  const contextUrl = (id) => `/api/context?id=${encodeURIComponent(id)}`;
  return {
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
      ids: new Set(designs.map((design) => design.id)),
    })));
  return {
    async context(id) {
      if (!(await load()).ids.has(id)) throw new Error(`없는 디자인 ID: ${id}`);
      return readJSON(fetchJSON, contextUrl(id));
    },
    downloadUrl: contextUrl,
    previewUrl: (path) => (path.startsWith("/") ? new URL(path.slice(1), siteRoot).href : path),
  };
}
