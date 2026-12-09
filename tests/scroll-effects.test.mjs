import assert from "node:assert/strict";
import { test } from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();

test("motion-scale-in cards become is-in after scrolling", async () => {
  await open("motion-scale-in", async (_page, root) => {
    const scroller = root.locator("[data-scale-scroller]");
    const cards = root.locator("[data-reveal]");
    assert.equal(await cards.count(), 5);

    await scroller.evaluate((el) => {
      el.scrollTop = el.scrollHeight;
    });
    // The last card enters only after the scroll settles; wait for it instead of racing the observer.
    await cards.last().evaluate(
      (el) =>
        new Promise((resolve) => {
          const check = () =>
            el.classList.contains("is-in") ? resolve() : requestAnimationFrame(check);
          check();
        }),
    );
  });
});

test("motion-sticky-shrink header shrinks after scroll", async () => {
  await open("motion-sticky-shrink", async (_page, root) => {
    const scroller = root.locator("[data-shrink-scroller]");
    const header = root.locator("[data-shrink-header]");
    assert.equal(await header.evaluate((el) => el.classList.contains("is-shrunk")), false);

    await scroller.evaluate((el) => {
      el.scrollTop = 120;
    });
    await root
      .page()
      .waitForFunction(() =>
        document
          .querySelector("[data-sample-id='motion-sticky-shrink'] [data-shrink-header]")
          ?.classList.contains("is-shrunk"),
      );
    assert.equal(await header.evaluate((el) => el.classList.contains("is-shrunk")), true);
  });
});

test("motion-scale-in shows all cards immediately under reduced motion", async () => {
  await open(
    "motion-scale-in",
    async (_page, root) => {
      const cards = root.locator("[data-reveal]");
      const count = await cards.count();
      assert.equal(count, 5);
      const inCount = await root.locator("[data-reveal].is-in").count();
      assert.equal(inCount, 5);
    },
    "reduce",
  );
});
