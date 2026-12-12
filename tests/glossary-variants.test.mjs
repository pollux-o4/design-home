import test from "node:test";
import assert from "node:assert/strict";
import { withSite } from "./support/site.mjs";
import { createStaticServer } from "./support/static-server.mjs";
import { loadGlossaryEntries } from "../scripts/glossary/entries.mjs";

// UX-001 한눈 비교: a term with variants shows every variant at once, labelled, replaying itself without input.
const withVariants = (await loadGlossaryEntries()).filter((entry) => entry.variants?.length > 1);
const plays = (page) =>
  page.$$eval(".variant-cell", (cells) => cells.map((cell) => Number(cell.dataset.plays ?? 0)));

async function open(page, origin, entry) {
  await page.goto(`${origin}/design-home/glossary/index.html#/${entry.category}`);
  await page.locator(`[data-expand="${entry.id}"]`).click();
  await page.locator(`#example-${entry.id} .variant-cell`).first().waitFor();
}

test("ux_001 glossary variants are compared at a glance and replay themselves", () =>
  withSite(
    async ({ browser, origin }) => {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      page.setDefaultTimeout(8000);
      const errors = [];
      page.on("pageerror", (error) => errors.push(`${error.message}`));
      for (const entry of withVariants) {
        await open(page, origin, entry);
        const cells = page.locator(`#example-${entry.id} .variant-cell`);
        // Every variant has its own labelled cell, in the order the sample lists them; nothing to press.
        assert.deepEqual(
          await cells.locator(".variant-name").allInnerTexts(),
          entry.variants,
          `${entry.id} cells`,
        );
        // Each cell also names its variant in English, as the term list does.
        const englishNames = await cells.evaluateAll((nodes) =>
          nodes.map(
            (cell) => cell.querySelector(".variant-english, small")?.textContent.trim() ?? "",
          ),
        );
        assert.deepEqual(
          englishNames.filter((name) => !name || /[가-힣]/u.test(name)),
          [],
          `${entry.id} English names`,
        );
        // A mode-switch cell already shows its own variant.
        for (const [index, name] of entry.variants.entries()) {
          const pressed = cells.nth(index).locator("[data-mode-switch] [aria-pressed=true]");
          if (await pressed.count())
            assert.equal((await pressed.innerText()).trim(), name, entry.id);
        }
        const ids = await page.$$eval("[id]", (nodes) => nodes.map((node) => node.id));
        assert.deepEqual(
          ids.filter((id, index) => ids.indexOf(id) !== index),
          [],
          `${entry.id} duplicate ids`,
        );
        // The sample owns what replays ([data-replay]); a still variant is compared as it is, never re-selected.
        assert.equal(
          await page.locator(`#example-${entry.id} .example`).getAttribute("data-autoplay"),
          entry.render().includes("data-replay") ? "running" : "static",
          entry.id,
        );
      }
      // Replays advance on their own while the term stays open.
      const transitions = withVariants.find((entry) => entry.id === "screen-transitions");
      await open(page, origin, transitions);
      const reset = page.locator(`#example-${transitions.id} .quiet-button`);
      await reset.focus();
      const before = await plays(page);
      await page.waitForTimeout(4500);
      // Replays never take focus from where the reader is.
      assert.equal(await reset.evaluate((node) => node === document.activeElement), true);
      const later = await plays(page);
      assert.ok(
        later.every((count, index) => count > before[index]),
        `replays ${before} -> ${later}`,
      );
      // Collapsing releases every cell.
      await page.locator(`[data-expand="${transitions.id}"]`).click();
      assert.equal(await page.locator(".variant-cell").count(), 0);
      assert.deepEqual(errors, []);
      await page.close();
    },
    { server: createStaticServer({ prefix: "/design-home/" }) },
  ));

test("ux_001 glossary variants hold still under reduced motion and fit a phone", () =>
  withSite(
    async ({ browser, origin }) => {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      page.setDefaultTimeout(8000);
      await page.emulateMedia({ reducedMotion: "reduce" });
      const entry = withVariants.find((item) => item.id === "screen-transitions");
      await open(page, origin, entry);
      assert.equal(
        await page.locator(`#example-${entry.id} .example`).getAttribute("data-autoplay"),
        "off",
      );
      const before = await plays(page);
      await page.waitForTimeout(3000);
      assert.deepEqual(await plays(page), before);
      assert.equal(await page.locator(".variant-cell").count(), entry.variants.length);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        "no horizontal overflow",
      );
      await page.close();
    },
    { server: createStaticServer({ prefix: "/design-home/" }) },
  ));

test("ux_001 a learner's progress inside a variant cell is never reset, and touching a cell pauses its replay", () =>
  withSite(
    async ({ browser, origin }) => {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      page.setDefaultTimeout(8000);
      const flow = withVariants.find((entry) => entry.id === "permission-flow");
      await open(page, origin, flow);
      const cell = page.locator(`#example-${flow.id} .variant-cell`).nth(1);
      const step = cell.locator("[data-flow-step]");
      const start = await step.innerText();
      await cell.locator(".fl-btn-primary:visible").first().click();
      const advanced = await step.innerText();
      assert.notEqual(advanced, start, "the flow advances");
      await page.waitForTimeout(4000);
      assert.equal(await step.innerText(), advanced, "progress survives while the term stays open");

      const transitions = withVariants.find((entry) => entry.id === "screen-transitions");
      await open(page, origin, transitions);
      const cells = page.locator(`#example-${transitions.id} .variant-cell`);
      await cells.nth(0).dispatchEvent("pointerdown");
      const before = await plays(page);
      await page.waitForTimeout(4000);
      const later = await plays(page);
      assert.equal(later[0], before[0], "the touched cell holds still");
      assert.ok(later[1] > before[1], "the other cells keep replaying");
      await page.close();
    },
    { server: createStaticServer({ prefix: "/design-home/" }) },
  ));
