import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { useSite } from "./support/site.mjs";

const site = useSite();

test("home learning cards use dark surfaces when the system is dark", async () => {
  const context = await site.browser.newContext({ colorScheme: "dark" });
  const page = await context.newPage();
  try {
    await page.goto(`${site.origin}/index.html`);
    const surfaces = await page.evaluate(() => {
      const color = (selector) =>
        getComputedStyle(document.querySelector(selector)).backgroundColor;
      return {
        card: color(".hub-card"),
        art: color(".learning-art--patterns"),
      };
    });
    assert.deepEqual(surfaces, {
      card: "rgb(32, 32, 36)",
      art: "rgb(48, 48, 53)",
    });
  } finally {
    await context.close();
  }
});

test("core dark-mode entry screens have no color contrast violations", async () => {
  const axe = await readFile(new URL(import.meta.resolve("axe-core/axe.min.js")), "utf8");
  const context = await site.browser.newContext({ colorScheme: "dark" });
  const page = await context.newPage();
  try {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto(`${site.origin}/index.html`);
    await page.addScriptTag({ content: axe });
    await page.locator("#dh-theme-toggle").click();
    assert.deepEqual(
      await page.evaluate(
        async () =>
          (
            await axe.run(document, {
              runOnly: { type: "rule", values: ["color-contrast", "label-content-name-mismatch"] },
            })
          ).violations,
      ),
      [],
      "light home contrast and visible labels",
    );
    await page.emulateMedia({ colorScheme: "dark" });
    for (const path of [
      "index.html",
      "design-library/#/trends/glassmorphism",
      "glossary/index.html",
      "libraries/index.html",
      "ui-components/index.html",
    ]) {
      await page.goto(`${site.origin}/${path}`);
      if (path === "index.html") await page.locator("#dh-theme-toggle").click();
      if (path === "glossary/index.html") {
        await page.locator("#category-ui").click();
        await page.locator(".term-row").first().hover();
      }
      // Measure contrast at rest: entry fades (content-arrive) dim text while they run.
      await page.waitForLoadState("networkidle");
      await page.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((a) => Number.isFinite(a.effect?.getComputedTiming().endTime))
            .map((a) => a.finished.catch(() => {})),
        ),
      );
      await page.addScriptTag({ content: axe });
      const violations = await page.evaluate(
        async () =>
          (await axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } }))
            .violations,
      );
      assert.deepEqual(violations, [], path);
    }
  } finally {
    await context.close();
  }
});
