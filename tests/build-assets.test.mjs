import { test } from "node:test";
import assert from "node:assert/strict";
import {
  collectStaticSiteAssets,
  collectStaticSitePages,
} from "../scripts/site-build/static-site-assets.mjs";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { trendStyles } from "../trend-style/assets/index/trend-registry.js";

const root = fileURLToPath(new URL("../", import.meta.url));

test("production inputs include all learning and legacy pages for Vite multi-page processing", async () => {
  const fileNames = new Set((await collectStaticSitePages(root)).map((page) => page.fileName));

  for (const requiredFile of [
    "index.html",
    "trend-style/index.html",
    "trend-style/wabi-sabi.html",
    "ui-components/index.html",
    "glossary/index.html",
    "libraries/index.html",
    "design-library/index.html",
  ]) {
    assert.ok(fileNames.has(requiredFile), `missing ${requiredFile}`);
  }
  assert.equal(
    [...fileNames].filter(
      (fileName) => fileName.startsWith("trend-style/") && fileName.endsWith(".html"),
    ).length,
    trendStyles.length + 1,
  );
});

test("production asset inventory preserves catalog data and classic script files", async () => {
  const fileNames = new Set((await collectStaticSiteAssets(root)).map((asset) => asset.fileName));

  for (const requiredFile of [
    "design-library/data/catalog.json",
    "ui-components/js/catalog.js",
    "shared/js/global-nav.js",
    "catalog/web/app.js",
    "catalog/src/query.js",
    "catalog/src/facets.js",
    "catalog/src/tags.js",
  ]) {
    assert.ok(fileNames.has(requiredFile), `missing ${requiredFile}`);
  }
});

test("production asset inventory excludes workspace and tool data", async () => {
  const fileNames = (await collectStaticSiteAssets(root)).map((asset) => asset.fileName);

  for (const excludedPrefix of [".git/", "node_modules/", "tests/", "scripts/"]) {
    assert.equal(
      fileNames.some((fileName) => fileName.startsWith(excludedPrefix)),
      false,
      excludedPrefix,
    );
  }
});

// Cross-document view transitions reject on cancelled navigations; every page must load the handler.
test("ux_001: every production page settles cancelled view transitions", async () => {
  for (const { fileName } of await collectStaticSitePages(root)) {
    const source = await readFile(`${root}${fileName}`, "utf8");
    assert.match(
      source,
      /shared\/js\/page-transitions\.js/u,
      `${fileName} misses page-transitions.js`,
    );
  }
});
