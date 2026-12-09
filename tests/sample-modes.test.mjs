// Contract for samples with a mode switch: each mode visibly changes the sample and is reachable by keyboard.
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
const modes = (card) => card.locator("[data-mode-switch] [data-mode]");
const visibleText = (card) => card.locator("[data-mode-panel]:visible").allInnerTexts();

// Shared contract: every mode is pressable, exclusive, changes visible panels, and arrows cycle.
async function eachModeChanges(card, page, min) {
  const buttons = modes(card);
  const n = await buttons.count();
  assert.ok(n >= min, `expected at least ${min} modes, got ${n}`);
  const seen = new Set();
  for (let i = 0; i < n; i++) {
    await buttons.nth(i).click();
    assert.equal(await buttons.nth(i).getAttribute("aria-pressed"), "true");
    assert.equal(await card.locator('[data-mode-switch] [aria-pressed="true"]').count(), 1);
    seen.add((await visibleText(card)).join("|"));
  }
  assert.equal(seen.size, n, "each mode shows different content");
  await buttons.nth(0).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await buttons.nth(1).getAttribute("aria-pressed"), "true");
  assert.equal(
    await page.evaluate(() => document.activeElement.dataset.mode),
    await buttons.nth(1).getAttribute("data-mode"),
  );
}

test("empty state covers first use, no results, offline, permission and all-done situations", () =>
  open("empty-state", async (p, card) => {
    await eachModeChanges(card, p, 6);
    await modes(card).first().click();
    const action = card.locator("[data-mode-panel]:visible button").first();
    await action.click();
    assert.match(await card.locator("[data-status]").textContent(), /\S/);
  }));

test("button states demonstrate default, loading, success, error, selected and disabled", () =>
  open("button-states", async (p, card) => {
    await eachModeChanges(card, p, 6);
    const target = card.locator("[data-state-target]");
    await card.locator('[data-mode="loading"]').click();
    assert.equal(await target.getAttribute("aria-busy"), "true");
    await card.locator('[data-mode="selected"]').click();
    assert.equal(await target.getAttribute("aria-pressed"), "true");
    await card.locator('[data-mode="disabled"]').click();
    assert.equal(await target.isDisabled(), true);
  }));

test("progress indicator switches between bar, ring, steps and indeterminate forms", () =>
  open("progress-bar", async (p, card) => {
    await eachModeChanges(card, p, 4);
    await card.locator('[data-mode="ring"]').click();
    await card.locator("[data-progress-run]").click();
    await p.waitForFunction(
      () =>
        document.querySelector('[data-sample-id="progress-bar"] output')?.textContent === "100%",
    );
  }));

test("view switcher lays the same items out as list, cards, timeline and masonry", () =>
  open("view-switcher", async (p, card) => {
    const items = card.locator("[data-view-item]");
    const count = await items.count();
    assert.ok(count >= 4);
    const layouts = new Set();
    for (const mode of ["list", "cards", "timeline", "masonry"]) {
      await card.locator(`[data-mode="${mode}"]`).click();
      assert.equal(await items.count(), count, "same items in every view");
      const box = await items.nth(1).boundingBox();
      layouts.add(`${Math.round(box.x)}:${Math.round(box.width)}`);
    }
    assert.ok(layouts.size >= 3, "views place items differently");
  }));

test("date picker offers date, time, range and quick-pick modes with a valid range", () =>
  open("date-picker", async (p, card) => {
    await eachModeChanges(card, p, 4);
    await card.locator('[data-mode="range"]').click();
    const [start, end] = [card.locator("[data-range-start]"), card.locator("[data-range-end]")];
    await start.fill("2026-12-20");
    await start.dispatchEvent("change");
    assert.equal(await end.getAttribute("min"), "2026-12-20");
    await card.locator('[data-mode="quick"]').click();
    await card.locator("[data-quick]").first().click();
    assert.match(await card.locator("[data-status]").textContent(), /\d/);
  }));
