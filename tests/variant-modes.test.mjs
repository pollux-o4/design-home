import assert from "node:assert/strict";
import test from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();

test("view-switcher: grid mode is visible and updates data-view", async () => {
  await open("view-switcher", async (_page, root) => {
    const gridBtn = root.locator('[data-mode="grid"]');
    assert.equal(await gridBtn.isVisible(), true);
    await gridBtn.click();
    // The switch applies inside a view transition, so wait for the committed state.
    await root.locator('[data-view-list][data-view="grid"]').waitFor();
  });
});

test("progress-bar: checklist and time-left modes work", async () => {
  await open("progress-bar", async (_page, root) => {
    await root.locator('[data-mode="checklist"]').click();
    const summary = root.locator("[data-checklist-summary]");
    assert.equal(await summary.textContent(), "2/4 완료");
    await root.locator("[data-check-item]").nth(2).click();
    assert.equal(await summary.textContent(), "3/4 완료");

    await root.locator('[data-mode="time-left"]').click();
    await root.locator("[data-timer-start]").click();
    await assert.doesNotReject(() =>
      root.locator("[data-time-left]", { hasText: "0초 남음" }).waitFor({ timeout: 3000 }),
    );
  });
});
