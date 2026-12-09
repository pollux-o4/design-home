// Contract for pointer & hover effects: 18 cards, pointer CSS custom properties, hover/focus-visible, reduced motion.
import assert from "node:assert/strict";
import { test } from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();

const CURSOR_KEYS = [
  "lift",
  "magnetic",
  "cursorLabel",
  "spotlight",
  "follower",
  "hoverPreview",
  "tooltip",
  "grab",
  "underline",
];
const HOVER_KEYS = [
  "zoom",
  "swap",
  "tilt",
  "overlay",
  "fill",
  "iconSlide",
  "dimOthers",
  "magnifier",
  "rowHover",
];

async function movePointerAcross(page, card) {
  const box = await card.boundingBox();
  assert.ok(box, "card has bounding box");
  await page.mouse.move(box.x + 8, box.y + 8);
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.75);
  await page.waitForTimeout(80);
}

test("all 18 pointer and hover cards exist", async () => {
  await open("cursor-effects", async (_page, root) => {
    for (const key of CURSOR_KEYS) {
      assert.equal(await root.locator(`[data-pe-effect="${key}"]`).count(), 1, key);
    }
  });
  await open("hover-effects", async (_page, root) => {
    for (const key of HOVER_KEYS) {
      assert.equal(await root.locator(`[data-pe-effect="${key}"]`).count(), 1, key);
    }
  });
});

test("pointermove updates CSS custom properties on magnetic, spotlight, follower, tilt and magnifier", async () => {
  await open("cursor-effects", async (page, root) => {
    for (const key of ["magnetic", "spotlight", "follower"]) {
      const card = root.locator(`[data-pe-effect="${key}"]`);
      await movePointerAcross(page, card);
      const x = await card.evaluate((el) => el.style.getPropertyValue("--x"));
      assert.ok(x, `${key} sets --x`);
    }
  });
  await open("hover-effects", async (page, root) => {
    const tilt = root.locator('[data-pe-effect="tilt"]');
    await movePointerAcross(page, tilt);
    const rx = await tilt.evaluate((el) => el.style.getPropertyValue("--rx"));
    assert.ok(rx, "tilt sets --rx");

    const magnifier = root.locator('[data-pe-effect="magnifier"]');
    await movePointerAcross(page, magnifier);
    const mx = await magnifier.evaluate((el) => el.style.getPropertyValue("--x"));
    assert.ok(mx, "magnifier sets --x");
  });
});

test("hover-lift changes transform on hover and focus-visible applies active style", () =>
  open("cursor-effects", async (page, root) => {
    const lift = root.locator('[data-pe-effect="lift"]');
    const box = lift.locator(".pe-lift-box");
    const before = await box.evaluate((el) => getComputedStyle(el).transform);
    await lift.hover();
    await page.waitForTimeout(250);
    const afterHover = await box.evaluate((el) => getComputedStyle(el).transform);
    assert.notEqual(afterHover, before, "hover-lift changes transform");

    await page.mouse.move(0, 0);
    await lift.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await page.waitForTimeout(250);
    const afterFocus = await box.evaluate((el) => getComputedStyle(el).transform);
    assert.notEqual(afterFocus, before, "focus-visible applies active transform");
  }));

test("reduced motion leaves no transform on magnetic", () =>
  open(
    "cursor-effects",
    async (page, root) => {
      const magnetic = root.locator('[data-pe-effect="magnetic"]');
      await movePointerAcross(page, magnetic);
      const transform = await magnetic
        .locator(".pe-mag-btn")
        .evaluate((el) => getComputedStyle(el).transform);
      assert.equal(transform, "none");
    },
    "reduce",
  ));
