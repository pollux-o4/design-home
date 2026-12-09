// Shared Playwright harness for sample contracts: one server and one browser per test file, external requests blocked.
import { before, after } from "node:test";
import { chromium } from "playwright";
import { createStaticServer } from "./static-server.mjs";

export function useSampleHarness(path = "/ui-components/index.html") {
  const state = {};
  before(async () => {
    state.server = createStaticServer();
    await new Promise((r) => state.server.listen(0, "127.0.0.1", r));
    state.base = `http://127.0.0.1:${state.server.address().port}${path}`;
    state.browser = await chromium.launch();
  });
  after(async () => {
    await state.browser?.close();
    await new Promise((r) => state.server.close(r));
  });
  async function page(run, url = state.base, options = {}) {
    const p = await state.browser.newPage(options);
    await p.route(/https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    try {
      await p.goto(url);
      return await run(p);
    } finally {
      await p.close();
    }
  }
  const open = (id, run, reducedMotion = "no-preference") =>
    page(
      (p) => run(p, p.locator(`[data-sample-id="${id}"]`).first()),
      `${state.base}?view=specimen&component=${id}`,
      { reducedMotion },
    );
  return { open, page, state };
}
