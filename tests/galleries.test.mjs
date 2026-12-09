import assert from "node:assert/strict";
import { test } from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();

async function assertModesSinglePanelAndAnnounce(root) {
  const buttons = root.locator("[data-mode-switch] [data-mode]");
  const count = await buttons.count();
  assert.equal(count, 9);
  for (let i = 0; i < count; i++) {
    const btn = buttons.nth(i);
    await btn.click();
    const visible = await root.locator("[data-mode-panel]:not([hidden])").count();
    assert.equal(visible, 1, `mode ${i} should show exactly 1 panel`);
    if (i > 0) {
      const status = (await root.locator("[data-status]").textContent())?.trim();
      assert.ok(status, `mode ${i} should announce`);
    }
  }
}

test("search-patterns: 9 modes, regex-safe highlight, 320px no overflow", async () => {
  await open("search-patterns", async (page, root) => {
    await assertModesSinglePanelAndAnnounce(root);

    await root.locator('[data-mode="autocomplete"]').click();
    await root.locator("#gl-search-input").fill("a+b");
    const markText = await root
      .locator('[data-mode-panel="autocomplete"] mark')
      .first()
      .textContent();
    assert.equal(markText, "a+b");

    await page.setViewportSize({ width: 320, height: 640 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    assert.equal(overflow, false);
  });
});

test("tab-variants: 9 modes and arrow-key roving", async () => {
  await open("tab-variants", async (_page, root) => {
    await assertModesSinglePanelAndAnnounce(root);

    await root.locator('[data-mode="underline"]').click();
    const firstTab = root.locator('[data-mode-panel="underline"] [role="tab"]').first();
    await firstTab.focus();
    await firstTab.press("ArrowRight");
    const secondTab = root.locator('[data-mode-panel="underline"] [role="tab"]').nth(1);
    assert.equal(await secondTab.getAttribute("aria-selected"), "true");
    assert.equal(await secondTab.getAttribute("tabindex"), "0");
    assert.equal(await firstTab.getAttribute("tabindex"), "-1");
  });
});

test("card-variants: 9 modes, expand and flip toggle aria", async () => {
  await open("card-variants", async (_page, root) => {
    await assertModesSinglePanelAndAnnounce(root);

    await root.locator('[data-mode="expand"]').click();
    const expBtn = root.locator("[data-gl-expand]").first();
    assert.equal(await expBtn.getAttribute("aria-expanded"), "false");
    await expBtn.click();
    assert.equal(await expBtn.getAttribute("aria-expanded"), "true");

    await root.locator('[data-mode="flip"]').click();
    const flipBtn = root.locator("[data-gl-flip]").first();
    assert.equal(await flipBtn.getAttribute("aria-pressed"), "false");
    await flipBtn.click();
    assert.equal(await flipBtn.getAttribute("aria-pressed"), "true");
  });
});

test("type-styles: 9 modes and input updates all 9 samples", async () => {
  await open("type-styles", async (_page, root) => {
    await assertModesSinglePanelAndAnnounce(root);

    await root.locator("#gl-type-input").fill("타이포");
    const texts = await root.locator("[data-gl-type-text]").allTextContents();
    assert.equal(texts.length, 9);
    assert.ok(texts.every((t) => t === "타이포"));
  });
});
