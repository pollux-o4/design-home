import test from "node:test";
import assert from "node:assert/strict";
import { createLibrarySource } from "../web/library-source.js";
import { createRemoteSource, createStaticSource } from "../web/data-source.js";

const reply = (body, ok = true) => ({ ok, json: async () => body });

test("library routes map to kinds and keep repeated tags without presentation state", async () => {
  let request;
  const source = createLibrarySource({
    search: async (value) => ((request = value), { results: [] }),
    context: async (id) => ({ id }),
  });
  const params = new URLSearchParams("q=미니멀&tag=minimal&tag=dark&view=guide");
  await source.list("components", params);
  assert.deepEqual(request, { kind: "component", query: "미니멀", tags: ["minimal", "dark"] });
  assert.deepEqual(await source.detail("trends", "a/b"), { id: "a/b" });
  assert.throws(() => source.list("unknown", params), /없는 목록/);
});

test("remote source encodes requests and surfaces server errors", async () => {
  const urls = [];
  const source = createRemoteSource({
    fetch: async (url) => (
      urls.push(url), url.includes("bad") ? reply({ error: "실패" }, false) : reply({})
    ),
  });
  await source.search({ kind: "trend", query: "a b", tags: ["dark"] });
  assert.equal(urls[0], "/api/search?kind=trend&q=a+b&tag=dark");
  await assert.rejects(source.context("bad"), /실패/);
  assert.equal(source.downloadUrl("a/b"), "/api/context?id=a%2Fb");
});

test("static source loads the catalog once and rejects unknown ids before fetching", async () => {
  const urls = [];
  const designs = [{ id: "one", kind: "trend", title: "One", tags: [] }];
  const source = createStaticSource({
    dataRoot: "http://site/design-library/data/",
    siteRoot: "http://site/",
    fetch: async (url) => (
      urls.push(String(url)),
      reply(String(url).endsWith("catalog.json") ? { designs } : { id: "one" })
    ),
  });
  assert.equal((await source.search({ kind: "trend", query: "", tags: [] })).results.length, 1);
  await source.search({ kind: "trend", query: "", tags: [] });
  await assert.rejects(source.context("missing"), /없는 디자인 ID/);
  assert.deepEqual(await source.context("one"), { id: "one" });
  assert.equal(urls.filter((url) => url.endsWith("catalog.json")).length, 1);
  assert.equal(source.previewUrl("/trend-style/a.html"), "http://site/trend-style/a.html");
});
