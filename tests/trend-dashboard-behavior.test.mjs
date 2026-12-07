// Dashboard trend pages share shared/js/dashboard-kit.js; this pins what users can do on each.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createStaticServer } from "./support/static-server.mjs";

const pages = {
  skeuomorphism: {
    opener: "#openModalBtn",
    closer: "#closeModalBtn",
    modal: ["#projectModal", "active"],
    drag: ".kpi-card",
  },
  "flat-design": {
    accordion: ".accordion-header",
    tabs: ".tab-btn",
    modal: ["#projectModal", "active"],
    dropdown: ["dateDropdown", "open"],
    drag: ".draggable-card",
  },
  "material-design": {
    accordion: ".nav-header",
    tabs: ".tab-btn",
    modal: ["#projectModal", "open"],
    dropdown: ["dateDropdown", "open"],
    drag: ".widget-card",
  },
  glassmorphism: {
    accordion: ".accordion-header",
    tabs: ".tab-btn",
    modal: ["#projectModal", "active"],
    dropdown: ["dateDropdown", "open"],
    drag: "#kpiGrid .kpi-card",
  },
  neumorphism: {
    accordion: ".accordion-header",
    tabs: ".tab-btn",
    modal: ["#newProjectModal", "open"],
    drag: "#kpiGrid .kpi-card",
  },
  neobrutalism: {
    accordion: ".accordion-header",
    tabs: ".tab-btn",
    modal: ["#projectModal", "active"],
    drag: ".kpi-card.draggable-card",
  },
  claymorphism: {
    accordion: ".nav-item-header",
    modal: ["#modal-overlay", "active"],
    dropdown: ["date-dropdown-wrapper", "active"],
    drag: ".kpi-card.draggable-widget",
  },
  "aurora-ui": { drag: '#kpiGrid [draggable="true"]' },
  brutalism: { drag: ".widget-card" },
  "isometric-ui": { drag: "#kpiGrid .kpi-card" },
};

let browser, server, base;
before(async () => {
  server = createStaticServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}/trend-style/`;
  browser = await chromium.launch();
});
after(async () => {
  await browser.close();
  await new Promise((r) => server.close(r));
});

const hasClass = (locator, name) => locator.evaluate((e, n) => e.classList.contains(n), name);
const itemClasses = (header) => header.evaluate((e) => e.parentElement.className);

for (const [name, c] of Object.entries(pages)) {
  test(`${name} dashboard controls respond to the user`, async () => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route(/https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    await page.clock.install();
    try {
      await page.goto(`${base}${name}.html`);
      await page.clock.runFor(5000);

      if (c.accordion) {
        const header = page.locator(c.accordion).nth(1);
        const closed = await itemClasses(header);
        await header.click();
        assert.notEqual(await itemClasses(header), closed, "accordion section must open");
        await header.click();
        assert.equal(await itemClasses(header), closed, "second click must close it");
      }

      if (c.dropdown) {
        const [id, open] = c.dropdown;
        const menu = page.locator(`#${id}`);
        const trigger = page.locator(`[onclick*="toggleDropdown('${id}')"]`);
        await trigger.click();
        assert.equal(await hasClass(menu, open), true, "dropdown must open");
        await trigger.click();
        assert.equal(await hasClass(menu, open), false, "dropdown must close");
      }

      if (c.tabs) {
        const tab = page.locator(`${c.tabs}:not(.active)`).first();
        const label = await tab.textContent();
        await tab.click();
        await page.clock.runFor(2000);
        assert.deepEqual(
          await page.locator(`${c.tabs}.active`).allTextContents(),
          [label],
          "exactly the clicked tab is active",
        );
      }

      if (c.modal) {
        const [modalSel, state] = c.modal;
        const modal = page.locator(modalSel);
        await page
          .locator(c.opener ?? '[onclick^="openModal("]')
          .first()
          .click();
        assert.equal(await hasClass(modal, state), true, "modal must open");
        await modal
          .locator(c.closer ?? '[onclick^="closeModal("]')
          .first()
          .click();
        assert.equal(await hasClass(modal, state), false, "modal must close");
      }

      const cards = page.locator(c.drag);
      const order = await cards.evaluateAll((els) =>
        els.map((e) => e.textContent.trim().slice(0, 30)),
      );
      // Drop on the neighbour's far quarter: past its midpoint on either axis, as a user would.
      const box = await cards.nth(1).boundingBox();
      await cards.first().dragTo(cards.nth(1), {
        targetPosition: { x: box.width * 0.75, y: box.height * 0.75 },
      });
      await page.clock.runFor(1000);
      const next = await cards.evaluateAll((els) =>
        els.map((e) => e.textContent.trim().slice(0, 30)),
      );
      assert.notDeepEqual(next, order, "dragging a card must reorder the cards");
      assert.deepEqual([...next].sort(), [...order].sort(), "reorder keeps every card");

      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
}
