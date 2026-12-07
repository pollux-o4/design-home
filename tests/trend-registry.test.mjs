import { test } from "node:test";
import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import english from "../shared/js/messages/en.js";
import { trendStyles } from "../trend-style/assets/index/trend-registry.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const moods = new Set(["minimal", "soft", "vivid", "immersive"]);
// Ratchet: legacy pages with their own switcher logic. Lower this as pages migrate; never raise it.
const legacySwitcherLimit = 0;

test("every registered trend style has its page, preview, moods and English copy", async () => {
  const pages = new Set();
  for (const style of trendStyles) {
    assert.ok(!pages.has(style.page), `duplicate page ${style.page}`);
    pages.add(style.page);
    await access(`${root}trend-style/${style.page}.html`);
    await access(`${root}design-library/previews/${style.preview}.png`);
    assert.ok(style.moods.length > 0 && style.moods.every((mood) => moods.has(mood)), style.page);
    assert.equal(typeof english[`trend_card_${style.number}`], "string", style.page);
  }
});

test("every trend page is registered and new pages use the shared theme switcher", async () => {
  const files = (await readdir(`${root}trend-style`)).filter(
    (file) => file.endsWith(".html") && file !== "index.html",
  );
  const registered = new Set(trendStyles.map(({ page }) => `${page}.html`));
  assert.deepEqual(
    files.filter((file) => !registered.has(file)),
    [],
    "unregistered trend pages",
  );

  const legacy = [];
  for (const file of files) {
    const html = await readFile(`${root}trend-style/${file}`, "utf8");
    if (!html.includes("data-theme-switcher")) {
      legacy.push(file);
      continue;
    }
    assert.match(html, /shared\/js\/theme-switcher\.js/, file);
    assert.doesNotMatch(html, /data-theme-(target|set|btn|name|option)=/, file);
  }
  assert.ok(
    legacy.length <= legacySwitcherLimit,
    `legacy switchers grew to ${legacy.length}: ${legacy.join(", ")}`,
  );

  const listMd = await readFile(`${root}trend-style/list.md`, "utf8");
  const listNumbers = Array.from(listMd.matchAll(/^\|\s*(\d+)\s*\|/gm), (m) => Number(m[1]));
  assert.deepEqual(
    listNumbers,
    trendStyles.map((s) => s.number),
    "trend-style/list.md numbers must match trend-registry.js",
  );
});

test("collection copy states the registered trend count", async () => {
  const count = trendStyles.length;
  const html = await readFile(`${root}trend-style/index.html`, "utf8");
  assert.match(html, new RegExp(`${count}가지 핵심`));
  assert.match(english.trend_header_title, new RegExp(`^${count} `));
});

test("pages on the shared switcher set only its --vs-* token contract", async () => {
  const contract = new Set([
    "--vs-surface",
    "--vs-ink",
    "--vs-accent",
    "--vs-on-accent",
    "--vs-border",
  ]);
  for (const { page } of trendStyles) {
    const html = await readFile(`${root}trend-style/${page}.html`, "utf8");
    if (!html.includes("trend-switcher.css")) continue;
    const dir = `${root}trend-style/assets/${page}/`;
    const files = (await readdir(dir)).filter((name) => name.endsWith(".css"));
    const css = (await Promise.all(files.map((name) => readFile(dir + name, "utf8")))).join("\n");
    const used = new Set(css.match(/--vs-[a-z-]+(?=\s*:)/g) ?? []);
    assert.ok(used.has("--vs-accent"), `${page} must set --vs-accent`);
    for (const token of used) assert.ok(contract.has(token), `${page} sets unknown ${token}`);
  }
});
