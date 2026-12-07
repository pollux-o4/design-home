import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { library } from "../home-library.js";
import { createCatalogServer } from "../server.js";

const documented = (kind) => library.designs().filter((design) => design.kind === kind);

test("design study owns entry: guides open from Study cards, return to the item and old lists redirect", async () => {
  const server = createCatalogServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`,
    browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("https://**/*", (route) => route.abort());
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  try {
    await page.goto(base);
    assert.equal(await page.locator('a[href*="design-library"]').count(), 0);
    await page.goto(`${base}/trend-style/index.html`);
    const guides = page.locator(".card-guide");
    await guides.first().waitFor();
    assert.equal(await guides.count(), documented("trend").length);
    // "편안" exists only in the biomorphic guide's intent aliases, never in the card copy.
    await page.locator("#style-search").fill("편안");
    assert.equal(await page.locator(".card:not([hidden])").count(), 1);
    await page.locator('.card[data-id="biomorphic-organic"] .card-guide').click();
    await page.locator("#title").waitFor();
    assert.match(page.url(), /#\/trends\/biomorphic-organic$/);
    assert.ok(await fits());
    await page.getByRole("link", { name: "트렌드 스타일에서 보기" }).click();
    await page.waitForURL(/trend-style\/biomorphic-organic\.html$/);

    await page.goto(`${base}/ui-components/index.html#/feedback/messages`);
    const banner = page.getByRole("link", { name: "정기 점검 배너 적용 가이드" });
    await banner.click();
    await page.locator("#title").filter({ hasText: "정기 점검 배너" }).waitFor();
    await page.getByRole("link", { name: "Patterns에서 보기" }).click();
    await page.waitForURL(/view=specimen&component=alert-banner/);
    await page.locator('[data-sample-id="alert-banner"]').waitFor();

    for (const [hash, target] of [
      ["", /trend-style\/index\.html$/],
      ["#/trends", /trend-style\/index\.html$/],
      ["#/components?q=모달", /ui-components\/index\.html$/],
    ]) {
      await page.goto(`${base}/design-library/${hash}`);
      await page.waitForURL(target);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
