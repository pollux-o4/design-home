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

test("every registered trend id names its page, assets, preview, moods and English copy", async () => {
  const ids = new Set();
  for (const style of trendStyles) {
    assert.match(style.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `id must be a slug: ${style.id}`);
    assert.ok(!ids.has(style.id), `duplicate id ${style.id}`);
    ids.add(style.id);
    await access(`${root}trend-style/${style.id}.html`);
    await access(`${root}trend-style/assets/${style.id}`);
    await access(`${root}design-library/previews/${style.id}.png`);
    assert.ok(style.moods.length > 0 && style.moods.every((mood) => moods.has(mood)), style.id);
    assert.equal(typeof english[`trend_card_${style.id}`], "string", style.id);
  }
  const copyKeys = Object.keys(english).filter((key) =>
    /^trend_card_(?!(?:explore|guide)$)/.test(key),
  );
  assert.deepEqual(
    copyKeys.filter((key) => !ids.has(key.slice(11))),
    [],
    "orphan trend copy",
  );
});

test("every trend page is registered and new pages use the shared theme switcher", async () => {
  const files = (await readdir(`${root}trend-style`)).filter(
    (file) => file.endsWith(".html") && file !== "index.html",
  );
  const registered = new Set(trendStyles.map(({ id }) => `${id}.html`));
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
  for (const { id: page } of trendStyles) {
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

test("trend pages count metrics only through the shared reduced-motion aware count-up", async () => {
  const copies = [];
  for (const { id } of trendStyles) {
    const dir = `${root}trend-style/assets/${id}/`;
    for (const name of (await readdir(dir)).filter((file) => file.endsWith(".js"))) {
      const js = await readFile(dir + name, "utf8");
      if (/requestAnimationFrame/.test(js) && /\.(textContent|innerHTML|innerText)\s*=/.test(js))
        copies.push(`${id}/${name}`);
    }
  }
  assert.deepEqual(copies, [], "use window.dhCountUp from shared/js/count-up.js");
});

test("trend page lang matches the language of its visible copy", async () => {
  for (const { id } of trendStyles) {
    const html = await readFile(`${root}trend-style/${id}.html`, "utf8");
    const body = html
      .replace(/^[\s\S]*?<body[^>]*>/, "")
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
      .replace(/<[^>]+>/g, " ");
    const hangul = (body.match(/[가-힣]/g) ?? []).length;
    const latin = (body.match(/[A-Za-z]/g) ?? []).length;
    const expected = hangul * 2 >= latin ? "ko" : "en";
    assert.match(
      html,
      new RegExp(`<html[^>]*lang="${expected}"`),
      `${id} should be lang=${expected}`,
    );
  }
});
