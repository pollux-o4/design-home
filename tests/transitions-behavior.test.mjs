// Contract for screen transitions and icon morphs: every preset opens and reverses, every icon keeps its state in aria-pressed.
import assert from "node:assert/strict";
import { test } from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();
const leaves = async (locator) =>
  locator.page().waitForFunction((el) => el.hidden, await locator.elementHandle(), {
    timeout: 2000,
  });
const hidden = (locator) => locator.evaluate((el) => el.hidden);

for (const motion of ["no-preference", "reduce"])
  test(`every screen transition opens detail and plays back to the list (${motion})`, () =>
    open(
      "screen-transitions",
      async (_page, root) => {
        const modes = root.locator("[data-mode-switch] [data-mode]");
        const list = root.locator('[data-screen="list"]');
        const detail = root.locator('[data-screen="detail"]');
        for (let i = 0; i < (await modes.count()); i++) {
          await modes.nth(i).click();
          const row = list.locator("[data-open-detail]").nth(i % 3);
          await row.click();
          assert.equal(await hidden(detail), false);
          await leaves(list);
          assert.equal(await hidden(list), true, `list leaves after ${i}`);
          assert.equal(
            await detail.locator("[data-detail-title]").textContent(),
            await row.getAttribute("data-title"),
          );
          await detail.locator("[data-back]").click();
          await leaves(detail);
          assert.equal(await hidden(detail), true);
          assert.equal(await row.evaluate((el) => el === document.activeElement), true);
        }
      },
      motion,
    ));

test("every icon morph toggles aria-pressed, changes its drawing and announces", () =>
  open("icon-morphs", async (_page, root) => {
    const tiles = root.locator("[data-icon-toggle]");
    assert.equal(await tiles.count(), 9);
    for (let i = 0; i < 9; i++) {
      const tile = tiles.nth(i);
      const look = () =>
        tile.evaluate((el) =>
          [...el.querySelectorAll("svg *")]
            .map((n) => {
              const s = getComputedStyle(n);
              return `${s.opacity}|${s.transform}|${s.strokeDashoffset}|${s.animationName}`;
            })
            .join(),
        );
      const before = await look();
      await tile.click();
      assert.equal(await tile.getAttribute("aria-pressed"), "true");
      await tile.page().waitForTimeout(400);
      assert.notEqual(await look(), before, await tile.getAttribute("data-icon-toggle"));
      assert.equal(
        await root.locator("[data-status]").textContent(),
        await tile.getAttribute("data-say-on"),
      );
      await tile.click();
      assert.equal(await tile.getAttribute("aria-pressed"), "false");
    }
  }));

test("double tap or Enter on the photo wishes the item", () =>
  open("motion-icon-toggles", async (_page, root) => {
    const wish = root.locator('[data-icon-toggle="wish"]');
    await root.locator("[data-double-like]").dblclick();
    assert.equal(await wish.getAttribute("aria-pressed"), "true");
    await wish.click();
    await root.locator("[data-double-like]").press("Enter");
    assert.equal(await wish.getAttribute("aria-pressed"), "true");
    const bookmark = root.locator('[data-icon-toggle="bookmark"]');
    await bookmark.click();
    assert.equal(await bookmark.getAttribute("aria-pressed"), "true");
  }));
