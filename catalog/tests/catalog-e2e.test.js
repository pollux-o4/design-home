import { test } from "node:test";
import assert from "node:assert/strict";
import { withSite } from "../../tests/support/site.mjs";
import { createCatalogServer } from "../server.js";
import { library } from "../home-library.js";

test("local guide runs on the live API: guide first, interactive preview, source context, safe errors", () =>
  withSite(
    async ({ browser, origin: base }) => {
      const page = await browser.newPage();
      const errors = [],
        apiRequests = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("request", (request) => {
        if (request.url().includes("/api/")) apiRequests.push(request.url());
      });
      await page.route("https://**/*", (route) => route.abort());
      await page.goto(`${base}/design-library/#/trends/material-design`);
      await page.locator("#title").filter({ hasText: "머티리얼 디자인" }).waitFor();
      assert.ok(apiRequests.some((url) => url.includes("/api/context?id=material-design")));
      assert.equal(await page.locator("#guide-panel").isVisible(), true);
      assert.equal(await page.locator("#preview-panel").isVisible(), false);
      await page.getByRole("button", { name: "미리보기", exact: true }).click();
      assert.match(page.url(), /view=preview/);
      const frame = page.frameLocator("#preview");
      await frame.locator(".theme-btn").nth(1).click();
      // The theme applies after the click handler runs; wait for the committed attribute.
      await frame.locator('body[data-theme*="v2"]').waitFor();
      await page.getByRole("button", { name: "모바일", exact: true }).click();
      await page.waitForFunction(() => document.querySelector("#preview").clientWidth === 390);
      const context = await (
        await page.request.get(`${base}/api/context?id=material-design`)
      ).json();
      assert.deepEqual(
        context,
        JSON.parse(JSON.stringify(await library.context("material-design"))),
      );
      assert.ok(context.sourceFiles.some((file) => file.role === "styles"));
      await page.goto(`${base}/design-library/#/trends/%3Cimg%20src%3Dx%3E`);
      await page.locator("#error").filter({ hasText: "없는 디자인 ID" }).waitFor();
      assert.equal(await page.locator("#error img").count(), 0);
      assert.equal((await page.request.get(`${base}/api/context?id=unknown`)).status(), 400);
      assert.deepEqual(errors, []);
    },
    { server: createCatalogServer() },
  ));
