import { test } from "node:test";
import assert from "node:assert/strict";
import { useSite } from "./support/site.mjs";

const site = useSite();

test("renderer reports teardown failures and mounts the replacement content", async () => {
  const page = await site.browser.newPage();
  try {
    await page.goto(`${site.origin}/ui-components/index.html`);
    const result = await page.evaluate(async () => {
      const { createRenderer } = await import("/ui-components/js/canvas-renderer.js");
      const canvasGrid = document.createElement("div");
      const disposed = [];
      const reported = [];
      const definitions = new Map(
        ["first", "second"].map((id) => [
          id,
          {
            id,
            title: id,
            term: id,
            desc: "",
            level: "basic",
            reference: "#",
            render: () => `<div data-sample-id="${id}"></div>`,
          },
        ]),
      );
      const renderer = createRenderer({
        canvasGrid,
        catalog: { find: (id) => definitions.get(id) },
        model: {},
        mount: (sample) => () => {
          disposed.push(sample.dataset.sampleId);
          if (sample.dataset.sampleId === "first") throw new Error("first cleanup failed");
        },
        navigate() {},
        focusSearch() {},
        onError: (error) => reported.push(error),
      });
      renderer.render({ componentId: "first" });
      renderer.render({ componentId: "second" });
      const replacementMounted = Boolean(canvasGrid.querySelector('[data-sample-id="second"]'));
      renderer.reset();
      return {
        replacementMounted,
        disposed,
        reportedCount: reported.length,
        errorCount: reported[0]?.errors.length,
      };
    });
    assert.equal(result.replacementMounted, true);
    assert.deepEqual(result.disposed, ["first", "second"]);
    assert.equal(result.reportedCount, 1);
    assert.equal(result.errorCount, 1);
  } finally {
    await page.close();
  }
});
