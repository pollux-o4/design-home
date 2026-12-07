// Contract for the Patterns "commerce" topic: price displays react, count honestly and move: every sample reacts to input, announces it and moves.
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
const text = (p, sel) => p.locator(sel).textContent();
const won = (s) => Number(s.replace(/[^\d]/g, ""));

test("strikethrough price strikes the original and counts down to the sale price", () =>
  open("shop-strikethrough", async (p) => {
    await p.getByRole("button", { name: "할인 적용" }).click();
    await p.waitForFunction(
      () => document.querySelector("[data-shop-price]").textContent === "19,500원",
    );
    assert.equal(await p.locator("[data-shop-original].is-struck").count(), 1);
    assert.equal(await text(p, "[data-shop-rate]"), "50%");
  }));

test("discount badge pops when the product changes", () =>
  open("shop-discount-badge", async (p) => {
    const before = await text(p, "[data-shop-badge]");
    await p.getByRole("button", { name: "다음 상품" }).click();
    assert.notEqual(await text(p, "[data-shop-badge]"), before);
    assert.ok(await animates(p.locator("[data-shop-badge]")));
  }));

test("deadline countdown only moves forward", () =>
  open("shop-countdown", async (p) => {
    const first = await text(p, "[data-shop-timer]");
    await p.waitForTimeout(1200);
    const second = await text(p, "[data-shop-timer]");
    assert.ok(second < first, `${second} must be earlier than ${first}`);
  }));

test("coupon download lowers the total once", () =>
  open("shop-coupon", async (p) => {
    const before = won(await text(p, "[data-shop-total]"));
    const button = p.getByRole("button", { name: "쿠폰 받기" });
    await button.click();
    await p.waitForFunction(
      (b) =>
        Number(document.querySelector("[data-shop-total]").textContent.replace(/[^\d]/g, "")) ===
        b - 3000,
      before,
    );
    assert.equal(await p.locator("[data-shop-coupon]").getAttribute("aria-pressed"), "true");
    assert.equal(await p.locator("[data-shop-coupon]").isDisabled(), true);
  }));

test("bundle deal adds a free item without changing the price", () =>
  open("shop-bundle", async (p) => {
    const price = await text(p, "[data-shop-total]");
    await p.getByRole("button", { name: "1+1 담기" }).click();
    assert.equal(await text(p, "[data-shop-qty]"), "2");
    assert.equal(await text(p, "[data-shop-total]"), price);
  }));

test("low stock counts down with each purchase", () =>
  open("shop-low-stock", async (p) => {
    const before = Number(await text(p, "[data-shop-stock]"));
    await p.getByRole("button", { name: "구매하기" }).click();
    assert.equal(Number(await text(p, "[data-shop-stock]")), before - 1);
  }));

test("lowest price reveals its price history", () =>
  open("shop-lowest-price", async (p) => {
    assert.equal(await p.locator("[data-shop-history]").isVisible(), false);
    await p.getByRole("button", { name: "가격 추이 보기" }).click();
    await p.locator("[data-shop-history]").waitFor();
  }));

test("reward points slider lowers the payment", () =>
  open("shop-reward-points", async (p) => {
    const before = won(await text(p, "[data-shop-total]"));
    await p.getByRole("slider", { name: "사용할 적립금" }).fill("2000");
    await p.waitForFunction(
      (b) =>
        Number(document.querySelector("[data-shop-total]").textContent.replace(/[^\d]/g, "")) ===
        b - 2000,
      before,
    );
  }));

test("free shipping bar fills until the threshold is met", () =>
  open("shop-free-shipping", async (p) => {
    const add = p.getByRole("button", { name: "상품 추가" });
    for (let i = 0; i < 6 && !(await text(p, "[data-shop-remaining]")).includes("무료배송"); i++) {
      await add.click();
    }
    assert.match(await text(p, "[data-shop-remaining]"), /무료배송/);
  }));

test("commerce samples announce changes in the sample status", () =>
  open("shop-low-stock", async (p) => {
    await p.getByRole("button", { name: "구매하기" }).click();
    assert.notEqual((await p.locator(".sample-status").first().textContent()).trim(), "");
  }));
