import test from "node:test";
import assert from "node:assert/strict";
import { loadGuideIndex } from "../web/guide-index.js";
import { createRemoteSource, createStaticSource } from "../web/data-source.js";

const reply = (body, ok = true) => ({ ok, json: async () => body });

test("remote source encodes requests and surfaces server errors", async () => {
  const urls = [];
  const source = createRemoteSource({
    fetch: async (url) => (
      urls.push(url), url.includes("bad") ? reply({ error: "실패" }, false) : reply({})
    ),
  });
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
  await assert.rejects(source.context("missing"), /없는 디자인 ID/);
  await assert.rejects(source.context("missing"), /없는 디자인 ID/);
  assert.deepEqual(await source.context("one"), { id: "one" });
  assert.equal(urls.filter((url) => url.endsWith("catalog.json")).length, 1);
  assert.equal(source.previewUrl("/trend-style/a.html"), "http://site/trend-style/a.html");
});

test("guide index links Study items to guides by trend id or sample id and degrades to none", async () => {
  const designs = [
    { id: "aurora-ui", kind: "trend", previewPath: "/trend-style/aurora-ui.html" },
    {
      id: "component-banner",
      kind: "component",
      previewPath: "/ui-components/index.html?view=specimen&component=alert-banner",
    },
  ];
  const urls = [];
  const guides = await loadGuideIndex("http://site/", {
    fetch: async (url) => (urls.push(String(url)), reply({ designs })),
  });
  assert.deepEqual(urls, ["http://site/design-library/data/catalog.json"]);
  assert.equal(
    guides.find("trend", "aurora-ui").href,
    "http://site/design-library/#/trends/aurora-ui",
  );
  assert.equal(
    guides.find("component", "alert-banner").href,
    "http://site/design-library/#/components/component-banner",
  );
  assert.equal(guides.find("component", "aurora-ui"), null);
  const offline = await loadGuideIndex("http://site/", {
    fetch: async () => {
      throw new Error("offline");
    },
  });
  assert.equal(offline.find("trend", "aurora-ui"), null);
});
