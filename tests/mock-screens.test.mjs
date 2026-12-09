// Contract for mock-screens: every mode shows one visible panel and announces, data-reply announces, search accepts text, no 320px overflow.
import assert from "node:assert/strict";
import { test } from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();

for (const id of ["outside-app", "web-hero", "screen-states"]) {
  test(`${id}: every mode shows one visible panel, announces, and has no 320px overflow`, () =>
    open(id, async (page, root) => {
      await page.setViewportSize({ width: 320, height: 720 });
      const buttons = root.locator("[data-mode-switch] [data-mode]");
      const count = await buttons.count();
      assert.equal(count, 9);

      for (let i = 0; i < count; i++) {
        const btn = buttons.nth(i);
        await btn.click();
        assert.equal(await btn.getAttribute("aria-pressed"), "true");
        const visible = root.locator(".mock-screen:not([hidden])");
        assert.equal(await visible.count(), 1);
        const mode = await btn.getAttribute("data-mode");
        assert.equal(await visible.getAttribute("data-mode-panel"), mode);
        if (i > 0) {
          const status = await root.locator("[data-status]").textContent();
          assert.ok(status.includes((await btn.textContent()).trim()));
        }
        const reply = visible.locator("[data-reply]").first();
        if ((await reply.count()) > 0) {
          await reply.click();
          assert.equal(
            await root.locator("[data-status]").textContent(),
            await reply.getAttribute("data-reply"),
          );
        }
      }

      const overflow = await root.evaluate((el) => el.scrollWidth > el.clientWidth);
      assert.equal(overflow, false);
    }));
}

test("web-hero: search input accepts text and carousel dots switch slides", () =>
  open("web-hero", async (_page, root) => {
    await root.locator('[data-mode="search"]').click();
    const input = root.locator('.mock-screen:not([hidden]) input[type="search"]');
    await input.fill("제주 오션뷰");
    assert.equal(await input.inputValue(), "제주 오션뷰");

    await root.locator('[data-mode="carousel"]').click();
    const dot2 = root.locator('[data-slide-dot="1"]');
    await dot2.click();
    assert.equal(await dot2.getAttribute("aria-pressed"), "true");
    assert.equal(await root.locator('[data-slide="1"]').evaluate((el) => el.hidden), false);
  }));
