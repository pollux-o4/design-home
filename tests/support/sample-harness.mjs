// Shared Playwright harness for sample contracts: one server and one browser per test file, external requests blocked.
import { useSite } from "./site.mjs";

export function useSampleHarness(path = "/ui-components/index.html") {
  const site = useSite();
  const state = {
    get base() {
      return `${site.origin}${path}`;
    },
    get browser() {
      return site.browser;
    },
  };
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
