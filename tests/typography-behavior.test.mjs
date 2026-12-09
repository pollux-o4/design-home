// Contract for the Patterns "typography" topic: each control visibly changes the type it governs and explains the result.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createStaticServer } from "./support/static-server.mjs";
let browser, server, base;
before(async () => {
  server = createStaticServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}/ui-components/index.html`;
  browser = await chromium.launch();
});
after(async () => {
  await browser.close();
  await new Promise((r) => server.close(r));
});
async function open(id, run) {
  const page = await browser.newPage();
  await page.route(/https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  try {
    await page.goto(`${base}?view=specimen&component=${id}`);
    await run(page, page.locator(`[data-sample-id="${id}"]`).first());
  } finally {
    await page.close();
  }
}
const style = (locator, prop) => locator.evaluate((e, p) => getComputedStyle(e)[p], prop);
const status = (card) => card.locator("[data-status]").textContent();
async function setRange(card, value) {
  await card.locator('input[type="range"]').evaluate((input, v) => {
    input.value = v;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }, String(value));
}
// Mode samples share the modeSwitch helper; pressing each mode must change `prop` on the target.
async function modesChange(card, prop) {
  const target = card.locator("[data-type-target]").first();
  const buttons = card.locator("[data-mode-switch] [data-mode]");
  const values = new Set();
  for (let i = 0; i < (await buttons.count()); i++) {
    await buttons.nth(i).click();
    values.add(await style(target, prop));
  }
  assert.ok(values.size >= 2, `${prop} changes across modes: ${[...values]}`);
}

test("type scale ratio resizes the heading ladder", () =>
  open("type-scale", async (_p, card) => {
    const h = card.locator("[data-type-target]").first();
    const before = parseFloat(await style(h, "fontSize"));
    await card.locator("[data-mode-switch] [data-mode]").last().click();
    assert.ok(parseFloat(await style(h, "fontSize")) > before);
    assert.match(await status(card), /\d/);
  }));

test("hierarchy compares flat and structured weight", () =>
  open("type-hierarchy", async (_p, card) => modesChange(card, "fontWeight")));

test("measure slider changes line length and judges readability", () =>
  open("type-measure", async (_p, card) => {
    const t = card.locator("[data-type-target]");
    await setRange(card, 40);
    const narrow = await style(t, "maxWidth");
    const ok = await status(card);
    await setRange(card, 100);
    assert.notEqual(await style(t, "maxWidth"), narrow);
    assert.notEqual(await status(card), ok);
  }));

test("line height slider changes leading", () =>
  open("type-line-height", async (_p, card) => {
    const t = card.locator("[data-type-target]");
    await setRange(card, 1);
    const tight = await style(t, "lineHeight");
    await setRange(card, 1.8);
    assert.notEqual(await style(t, "lineHeight"), tight);
    assert.match(await status(card), /\d/);
  }));

test("pairing swaps font families", () =>
  open("type-pairing", async (_p, card) => modesChange(card, "fontFamily")));

test("tracking slider changes letter spacing", () =>
  open("type-tracking", async (_p, card) => {
    const t = card.locator("[data-type-target]");
    await setRange(card, 0);
    const none = await style(t, "letterSpacing");
    await setRange(card, 0.12);
    assert.notEqual(await style(t, "letterSpacing"), none);
  }));

test("Korean line breaking compares word-break rules", () =>
  open("type-korean", async (_p, card) => modesChange(card, "wordBreak")));

test("text wrap compares balance and pretty", () =>
  open("type-wrap", async (_p, card) => modesChange(card, "textWrap")));

test("fluid type grows with its container", () =>
  open("type-fluid", async (_p, card) => {
    const t = card.locator("[data-type-target]");
    await setRange(card, 240);
    const small = parseFloat(await style(t, "fontSize"));
    await setRange(card, 400);
    assert.ok(parseFloat(await style(t, "fontSize")) > small);
    assert.match(await status(card), /px/);
  }));
