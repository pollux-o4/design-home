import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { library } from "../home-library.js";

// The library is the source of truth for how many cards the list shows.
const countOf = (kind) =>
  library.search("", undefined, undefined).results.filter((item) => item.kind === kind).length;
const trendCount = countOf("trend");
const componentCount = countOf("component");
import { createCatalogServer } from "../server.js";

test("mobile follows category → list → detail, restores the list and supports a direct detail shortcut", async () => {
  const server = createCatalogServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`,
    browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("https://**/*", (route) => route.abort());
  try {
    await page.goto(base);
    await page.locator(".library-invitation a").click();
    await page.getByRole("heading", { name: "Design System Library", exact: true }).waitFor();
    await page.getByRole("link", { name: /디자인 트렌드/ }).click();
    await page.getByRole("heading", { name: "디자인 트렌드", exact: true }).waitFor();
    await page.locator(".design-card").first().waitFor();
    assert.equal(await page.locator(".design-card").count(), trendCount);
    assert.equal(await page.locator("#detail").isVisible(), false);
    await page.getByRole("link", { name: "둘러보기", exact: true }).click();
    await page.locator('.feature-row[href="#/components"]').click();
    await page.getByRole("heading", { name: "컴포넌트", exact: true }).waitFor();
    const modal = page.locator('.design-card[data-id="component-modal"]');
    await modal.waitFor();
    assert.equal(await page.locator(".design-card").count(), componentCount);
    await modal.click();
    await page.locator("#title").filter({ hasText: "프로젝트 입력 모달" }).waitFor();
    await page.frameLocator("#preview").locator("#demo-modal").waitFor();
    assert.equal(await page.frameLocator("#preview").locator(".component-card").count(), 1);
    assert.match(page.url(), /#\/components\/component-modal/);
    assert.equal(await page.locator("#results").isVisible(), false);
    assert.equal(await page.locator("#search").isVisible(), false);
    assert.equal(await page.locator("#guide-panel").isVisible(), false);
    await page.getByRole("button", { name: "설명", exact: true }).click();
    assert.equal(await page.locator("#preview-panel").isVisible(), false);
    assert.equal(await page.locator("#guide-panel").isVisible(), true);
    await page.getByRole("button", { name: "목록으로", exact: true }).click();
    await modal.waitFor();
    assert.equal(await page.locator("#detail").isVisible(), false);
    assert.equal(await modal.evaluate((node) => node === document.activeElement), true);
    await page.goto(`${base}/design-library/#/components/component-modal`);
    await page.locator("#title").filter({ hasText: "프로젝트 입력 모달" }).waitFor();
    assert.equal(await page.locator("#results").isVisible(), false);
    await page.setViewportSize({ width: 1280, height: 900 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
    );
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
    );
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
