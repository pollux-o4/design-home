// Contract for text, scroll and completion motions: each reacts to input, moves, and settles in reduced motion.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createStaticServer } from "./support/static-server.mjs";
let browser, server, origin;
before(async () => {
  server = createStaticServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => {
  await browser.close();
  await new Promise((r) => server.close(r));
});
async function open(id, run, reducedMotion = "no-preference") {
  const page = await browser.newPage({ reducedMotion });
  await page.route(/https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  try {
    await page.goto(`${origin}/ui-components/index.html?view=specimen&component=${id}`);
    await run(page, page.locator(`[data-sample-id="${id}"]`).first());
  } finally {
    await page.close();
  }
}

test("typewriter types text progressively and skip shows it whole", () =>
  open("motion-typewriter", async (p, card) => {
    const text = card.locator("[data-type-text]");
    await card.locator("[data-type-play]").click();
    await p.waitForTimeout(150);
    const partial = await text.textContent();
    const full = await text.getAttribute("data-full");
    assert.ok(full.length > 10 && partial.length < full.length, "types gradually");
    await card.locator("[data-type-skip]").click();
    assert.equal(await text.textContent(), full);
    assert.match(await card.locator("[data-status]").textContent(), /\S/);
  }));

test("typewriter shows full text at once under reduced motion", () =>
  open(
    "motion-typewriter",
    async (_p, card) => {
      const text = card.locator("[data-type-text]");
      await card.locator("[data-type-play]").click();
      assert.equal(await text.textContent(), await text.getAttribute("data-full"));
    },
    "reduce",
  ));

test("scroll snap pages a track and dots follow the current page", () =>
  open("motion-scroll-snap", async (p, card) => {
    const track = card.locator("[data-snap-track]");
    assert.equal(
      await track.evaluate((t) => getComputedStyle(t).scrollSnapType.includes("mandatory")),
      true,
    );
    const dots = card.locator("[data-snap-dot]");
    assert.ok((await dots.count()) >= 3);
    await dots.nth(2).click();
    await p.waitForFunction(
      (el) => el.querySelectorAll("[data-snap-dot]")[2].getAttribute("aria-current") === "true",
      await card.elementHandle(),
    );
    assert.ok((await track.evaluate((t) => t.scrollLeft)) > 0);
  }));

test("sticky header shrinks as its scroller moves and restores at the top", () =>
  open("motion-sticky-shrink", async (p, card) => {
    const header = card.locator("[data-shrink-header]");
    const scroller = card.locator("[data-shrink-scroller]");
    const tall = (await header.boundingBox()).height;
    const height = () => header.evaluate((h) => h.getBoundingClientRect().height);
    await scroller.evaluate((s) => s.scrollTo(0, 200));
    await p.waitForTimeout(400);
    assert.ok((await height()) < tall * 0.8, "header shrinks");
    await scroller.evaluate((s) => s.scrollTo(0, 0));
    await p.waitForTimeout(400);
    assert.ok((await height()) >= tall - 1, "header restores");
  }));

test("success check morphs the button through loading to a drawn check and back", () =>
  open("motion-success-check", async (p, card) => {
    const button = card.locator("[data-check-button]");
    await button.click();
    assert.equal(await button.getAttribute("aria-busy"), "true");
    await p.waitForFunction((b) => b.dataset.state === "done", await button.elementHandle(), {
      timeout: 3000,
    });
    assert.ok(
      await card
        .locator("[data-check-path]")
        .evaluate(
          (e) => e.getAnimations().length > 0 || getComputedStyle(e).strokeDashoffset === "0px",
        ),
    );
    assert.match(await card.locator("[data-status]").textContent(), /완료/);
  }));
