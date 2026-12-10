import test from "node:test";
import assert from "node:assert/strict";
import { forEachConcurrent } from "../../tests/support/pool.mjs";
import { withSite } from "../../tests/support/site.mjs";
import { createStaticServer } from "../../tests/support/static-server.mjs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

test("Pages under a prefix: Study card → guide → preview deep link → every guide and recovery", () =>
  withSite(
    async ({ browser, origin }) => {
      const root = resolve(".");
      const base = `${origin}/design-home/`;
      // One context: pages share the HTTP cache and the error listeners.
      const context = await browser.newContext();
      const page = await context.newPage();
      page.setDefaultTimeout(5000);
      const errors = [],
        failures = [],
        apiRequests = [];
      context.on("weberror", (error) => errors.push(error.error().message));
      context.on("response", (response) => {
        if (response.url().startsWith(base) && response.status() >= 400)
          failures.push(response.url());
      });
      context.on("request", (request) => {
        if (new URL(request.url()).pathname.includes("/api/")) apiRequests.push(request.url());
      });
      await page.goto(base);
      await page.locator("#dh-study-toggle").click();
      await page.locator('#dh-study-panel a[href$="trend-style/index.html"]').click();
      await page.locator('.card[data-id="material-design"] .card-guide').click();
      await page.locator("#title").filter({ hasText: "머티리얼 디자인" }).waitFor();
      assert.match(await page.locator(".brand").textContent(), /적용 가이드/);
      await mkdir(resolve(root, ".legacy-review"), { recursive: true });
      await page.screenshot({
        path: resolve(root, ".legacy-review/design-guide-desktop.png"),
        fullPage: true,
      });
      const download = await page.request.get(await page.locator("#download").getAttribute("href"));
      const downloaded = await download.json();
      assert.equal(downloaded.id, "material-design");
      assert.ok(downloaded.sourceFiles.every((file) => !Object.hasOwn(file, "absolutePath")));
      await page.getByRole("button", { name: "미리보기", exact: true }).click();
      // The sample binds its controls on load; a click before that is lost, not delayed.
      await page.waitForFunction(() => {
        const frame = document.querySelector("#preview");
        return (
          frame.contentDocument?.readyState === "complete" &&
          frame.contentWindow.location.href === frame.src
        );
      });
      await page.frameLocator("#preview").locator(".theme-btn").nth(1).click();
      await page.waitForFunction(() =>
        /v2/.test(document.querySelector("#preview").contentDocument.body.dataset.theme ?? ""),
      );
      await page.reload();
      await page.locator("#title").filter({ hasText: "머티리얼 디자인" }).waitFor();
      assert.equal(await page.locator("#preview-panel").isVisible(), true);
      await page.goto(`${base}design-library/#/components/component-modal?view=preview`);
      await page.frameLocator("#preview").locator("#demo-modal").waitFor();
      assert.equal(await page.frameLocator("#preview").locator(".component-card").count(), 1);
      await page.setViewportSize({ width: 390, height: 844 });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
      );
      await page.screenshot({
        path: resolve(root, ".legacy-review/design-guide-mobile.png"),
        fullPage: true,
      });
      const catalog = await (
        await page.request.get(`${base}design-library/data/catalog.json`)
      ).json();
      const tabs = await Promise.all(Array.from({ length: 4 }, () => context.newPage()));
      await forEachConcurrent(catalog.designs, tabs.length, async (design, worker) => {
        const tab = tabs[worker];
        tab.setDefaultTimeout(10000);
        await tab.goto(
          `${base}design-library/#/${design.kind === "component" ? "components" : "trends"}/${design.id}?view=preview`,
        );
        await tab.locator("#title").filter({ hasText: design.title }).waitFor();
        await tab.frameLocator("#preview").locator("body").waitFor();
      });
      await page.goto(`${base}design-library/#/trends?q=우주선엔진`);
      await page.waitForURL(/trend-style\/index\.html$/);
      await page.goto(`${base}design-library/#/trends/unknown`);
      await page.locator("#error").filter({ hasText: "없는 디자인 ID" }).waitFor();
      await page.getByRole("link", { name: "Design Home", exact: true }).click();
      await page.locator(".hero-title").waitFor();
      assert.deepEqual(errors, []);
      assert.deepEqual(failures, []);
      assert.deepEqual(apiRequests, []);
    },
    { server: createStaticServer({ prefix: "/design-home/" }) },
  ));
