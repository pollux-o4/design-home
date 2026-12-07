// Contract for the Patterns "ratings" topic: every sample reacts to input, announces it and moves.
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
    await run(page);
  } finally {
    await page.close();
  }
}
const animates = (locator) =>
  locator.evaluate((e) => e.getAnimations({ subtree: true }).length > 0);
const value = (p) => p.locator("[data-rate-value]").textContent();

test("star rating selects by click and arrow keys", () =>
  open("rate-star", async (p) => {
    const stars = p.getByRole("radiogroup", { name: "별점" }).getByRole("radio");
    assert.equal(await stars.count(), 5);
    await stars.nth(3).click({ force: true });
    assert.equal(await value(p), "4");
    await p.keyboard.press("ArrowRight");
    assert.equal(await value(p), "5");
  }));

test("half-star rating offers half steps", () =>
  open("rate-half-star", async (p) => {
    const stars = p.getByRole("radiogroup", { name: "반 별점" }).getByRole("radio");
    assert.equal(await stars.count(), 10);
    await stars.nth(6).click({ force: true });
    assert.equal(await value(p), "3.5");
  }));

test("NPS score classifies the answer", () =>
  open("rate-nps", async (p) => {
    const scores = p.getByRole("group", { name: "추천 점수" }).getByRole("button");
    assert.equal(await scores.count(), 11);
    await scores.nth(9).click();
    assert.equal(await scores.nth(9).getAttribute("aria-pressed"), "true");
    assert.equal(await p.locator("[data-nps-group]").textContent(), "추천");
    await scores.nth(3).click();
    assert.equal(await p.locator("[data-nps-group]").textContent(), "비추천");
  }));

test("emoji rating animates the chosen face", () =>
  open("rate-emoji", async (p) => {
    const faces = p.getByRole("radiogroup", { name: "만족도" }).getByRole("radio");
    assert.equal(await faces.count(), 5);
    await faces.nth(4).click({ force: true });
    assert.ok(await animates(p.locator(".rate-emoji .is-selected")));
  }));

test("thumbs up and down are mutually exclusive toggles", () =>
  open("rate-thumbs", async (p) => {
    const up = p.getByRole("button", { name: "좋아요" }),
      down = p.getByRole("button", { name: "싫어요" });
    await up.click();
    assert.equal(await up.getAttribute("aria-pressed"), "true");
    await down.click();
    assert.equal(await up.getAttribute("aria-pressed"), "false");
    assert.equal(await down.getAttribute("aria-pressed"), "true");
  }));

test("rating slider reports a score out of ten", () =>
  open("rate-slider", async (p) => {
    await p.getByRole("slider", { name: "평점" }).fill("7");
    assert.equal(await value(p), "7 / 10");
  }));

test("rating summary recalculates the average with animated bars", () =>
  open("rate-summary", async (p) => {
    const before = await p.locator("[data-rate-average]").textContent();
    await p.getByRole("button", { name: "5점 리뷰 추가" }).click();
    await p.waitForFunction(
      (b) => document.querySelector("[data-rate-average]").textContent !== b,
      before,
    );
    assert.ok(await animates(p.locator(".rate-bars")));
  }));

test("rating tags appear after a star is chosen and toggle", () =>
  open("rate-tags", async (p) => {
    assert.equal(await p.locator("[data-rate-tags]").isVisible(), false);
    await p
      .getByRole("radiogroup", { name: "별점" })
      .getByRole("radio")
      .nth(4)
      .click({ force: true });
    await p.locator("[data-rate-tags]").waitFor();
    const tag = p.locator("[data-rate-tags] button").first();
    await tag.click();
    assert.equal(await tag.getAttribute("aria-pressed"), "true");
  }));

test("rating badge counts up to the refreshed score", () =>
  open("rate-badge", async (p) => {
    const before = await value(p);
    await p.getByRole("button", { name: "새 평가 반영" }).click();
    await p.waitForFunction(
      (b) => document.querySelector("[data-rate-value]").textContent !== b,
      before,
    );
  }));

test("rating samples announce changes in the sample status", () =>
  open("rate-thumbs", async (p) => {
    await p.getByRole("button", { name: "좋아요" }).click();
    assert.notEqual((await p.locator(".sample-status").first().textContent()).trim(), "");
  }));
