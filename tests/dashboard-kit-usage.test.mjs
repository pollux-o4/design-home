// Keeps shared/js/dashboard-kit.js loaded exactly where a trend page calls it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../trend-style/", import.meta.url);
const pages = readdirSync(dir).filter((name) => name.endsWith(".html"));
const read = (path) => readFileSync(new URL(path, dir), "utf8");

test("trend pages load dashboard-kit exactly when their scripts call it", () => {
  const mismatched = pages.filter((name) => {
    const html = read(name);
    const loads = html.includes("shared/js/dashboard-kit.js");
    const scripts = [...html.matchAll(/<script src="(assets\/[^"]+)"/g)].map(([, src]) =>
      read(src),
    );
    const calls = [html, ...scripts].some((code) => code.includes("dhDashboard."));
    return loads !== calls;
  });
  assert.deepEqual(mismatched, []);
});
