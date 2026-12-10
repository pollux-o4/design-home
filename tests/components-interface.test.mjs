import { test } from "node:test";
import assert from "node:assert/strict";
import { forEachConcurrent } from "./support/pool.mjs";
import { withSite } from "./support/site.mjs";

test("component browsing, full sample bounds, search recovery and official references", () =>
  withSite(async ({ browser, origin }) => {
    const errors = [];
    const url = `${origin}/ui-components/index.html`;
    const open = async (width, options = {}) => {
      const page = await browser.newPage({ viewport: { width, height: 900 }, ...options });
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(url);
      await page.locator(".pattern-topic-card").first().waitFor();
      return page;
    };
    // Widths are independent layouts, so each sweeps every category on its own page.
    await forEachConcurrent([320, 390, 768, 1440], 4, async (width) => {
      // Reduced motion settles each single-open panel synchronously, so no closing panel is measured.
      const page = await open(width, { reducedMotion: "reduce" });
      const categories = page.locator(".category-button");
      for (let i = 0; i < (await categories.count()); i++) {
        await categories.nth(i).click();
        assert.equal(await page.locator(".pattern-topic-header").count(), 1);
        // This sweep checks layout, so it opens groups directly; real clicks are covered below.
        const bounds = await page.evaluate(() => {
          const view = document.querySelector("main");
          const overflow = [];
          let measured = 0;
          for (const group of document.querySelectorAll("#canvas-grid .pattern-summary")) {
            group.click();
            for (const e of document.querySelectorAll(
              ".pattern-panel:not([hidden]) .component-body",
            )) {
              measured++;
              if (e.scrollWidth > e.clientWidth + 1)
                overflow.push(
                  `${e.closest(".component-card")?.querySelector("[data-sample-id]")?.dataset.sampleId}:${e.scrollWidth}>${e.clientWidth}`,
                );
            }
          }
          return {
            page: document.body.scrollWidth,
            width: innerWidth,
            view: view.scrollWidth,
            client: view.clientWidth,
            measured,
            overflow,
          };
        });
        assert.ok(bounds.measured > 0, `no samples measured at ${width}, category ${i}`);
        assert.ok(bounds.page <= bounds.width, JSON.stringify(bounds));
        assert.ok(bounds.view <= bounds.client + 1, JSON.stringify(bounds));
        assert.deepEqual(bounds.overflow, [], `sample overflow at ${width}, category ${i}`);
      }
      await page.close();
    });
    const page = await open(1440);
    // Cards render lazily; open the first group so references and terms exist.
    await page.locator(".category-button").first().click();
    await page.locator("#canvas-grid .pattern-summary").first().click();
    await page.locator("#search-input").fill("Accordion");
    assert.equal(await page.locator(".component-title").textContent(), "접이식 영역");
    assert.equal(await page.locator(".component-term").textContent(), "Accordion");
    assert.equal(await page.locator(".component-term").getAttribute("lang"), "en");
    await page.locator("#search-input").fill("접이식");
    assert.equal(
      await page
        .locator(".component-card:has([data-sample-id=accordion]) .component-term")
        .textContent(),
      "Accordion",
    );
    assert.ok(
      await page.evaluate(() =>
        Object.values(ComponentModules)
          .flatMap((m) => CanvasCatalog.create().components(m))
          .every((c) => typeof c.term === "string" && c.term.length > 0),
      ),
    );
    await page.locator("#search-input").fill("Toggle");
    assert.ok((await page.locator(".component-card").count()) > 0);
    await page.locator("#search-input").fill("no-matching-component-xyz");
    await page.locator("#reset-search").click();
    assert.equal(await page.locator("#search-input").inputValue(), "");
    await page.locator(".sidebar-accordion-header").click();
    assert.equal(
      await page.locator(".sidebar-accordion-header").getAttribute("aria-expanded"),
      "true",
    );
    const reference = page.locator(".component-reference").first();
    assert.equal(await reference.getAttribute("target"), "_blank");
    assert.match(
      await reference.getAttribute("href"),
      /^https:\/\/(developer\.mozilla\.org|developer\.apple\.com|www\.w3\.org|www\.deceptive\.design)\//,
    );
    assert.equal(await page.locator("#code-modal-overlay").count(), 0);
    assert.ok(
      await page.evaluate(() =>
        Object.values(ComponentModules)
          .flatMap((m) => CanvasCatalog.create().components(m))
          .every((c) => c.reference?.startsWith("https://")),
      ),
    );
    await page.goto(url + "?view=specimen&component=toggle-switch");
    await page.locator(".component-card").waitFor();
    assert.equal(await page.locator(".component-card").count(), 1);
    const toggle = page.locator(".ui-toggle");
    const input = toggle.locator("input");
    const before = await input.isChecked();
    await toggle.click();
    assert.notEqual(await input.isChecked(), before);
    assert.deepEqual(errors, []);
  }));
