import assert from "node:assert/strict";
import test from "node:test";
import { monthGrid } from "../ui-components/js/samples/calendar.js";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();

test("monthGrid(2026, 9) returns 42 cells starting on Sunday", () => {
  const cells = monthGrid(2026, 9);
  assert.equal(cells.length, 42);
  assert.equal(cells[0].date.getDay(), 0);
  assert.equal(cells.filter((c) => c.inMonth).length, 31);
});

test("date-pickers: calendar arrow keys, range highlight, wheel/slot announce, 320px no overflow", async () => {
  await open("date-pickers", async (page, root) => {
    const todayBtn = root.locator('[data-cal="single"] [data-date="2026-10-12"]');
    await todayBtn.focus();
    await page.keyboard.press("ArrowRight");
    await assert.doesNotReject(() =>
      root.locator('[data-cal="single"] [data-date="2026-10-13"][aria-selected="true"]').waitFor(),
    );

    await root.locator('[data-mode="range"]').click();
    const inRangeCount = await root.locator('[data-cal="range"] [data-in-range="true"]').count();
    assert.equal(inRangeCount, 4);

    await root.locator('[data-mode="wheel"]').click();
    await root.locator('[data-wheel="day"] [data-wheel-val="15"]').click();
    const statusText = await root.locator("[data-status]").textContent();
    assert.match(statusText ?? "", /15일/);

    await root.locator('[data-mode="slots"]').click();
    await root.locator('[data-slot="10:30"]').click();
    const slotStatus = await root.locator("[data-status]").textContent();
    assert.match(slotStatus ?? "", /10:30/);

    await page.setViewportSize({ width: 320, height: 640 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    assert.equal(overflow, false);
  });
});
