// Captures every registered trend page at each review viewport, measures layout
// faults, and stitches one contact sheet per viewport for a single-glance review.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { createCatalogServer } from "../../catalog/server.js";
import { trendStyles } from "../../trend-style/assets/index/trend-registry.js";

const viewports = {
  mobile: [375, 812],
  tablet: [768, 1024],
  laptop: [890, 900],
  desktop: [1280, 800],
  wide: [1920, 1080],
};
const out = fileURLToPath(new URL("../../.shots/", import.meta.url));
const only = process.argv.slice(2);
const pages = trendStyles.filter(({ page }) => !only.length || only.some((q) => page.includes(q)));

// Runs in the page: O(n) over interactive elements, one layout read each.
function audit(width) {
  const doc = document.documentElement;
  const small = [
    ...document.querySelectorAll("button, a[href], select, input, [role=button]"),
  ].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && (r.height < 32 || r.width < 32);
  }).length;
  return { overflowX: doc.scrollWidth > width, height: doc.scrollHeight, smallTargets: small };
}

const server = createCatalogServer();
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const report = [];
try {
  for (const [name, [width, height]] of Object.entries(viewports)) {
    const dir = join(out, name);
    await mkdir(dir, { recursive: true });
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    await context.route("https://**/*", (route) => route.abort());
    const shots = await Promise.all(
      pages.map(async ({ page: slug }) => {
        const page = await context.newPage();
        await page.goto(`${base}/trend-style/${slug}.html`, { waitUntil: "load" });
        await page.evaluate(() => document.fonts.ready);
        const metrics = await page.evaluate(audit, width);
        const file = `${slug}.png`;
        await page.screenshot({ path: join(dir, file), animations: "disabled" });
        await page.close();
        report.push({ viewport: name, page: slug, ...metrics });
        return { slug, file, metrics };
      }),
    );
    await context.close();
    const cells = shots
      .map(({ slug, file, metrics }) => {
        const flag = metrics.overflowX ? " ⚠ overflow-x" : "";
        return `<figure><img src="${file}"><figcaption>${slug}${flag} · small:${metrics.smallTargets}</figcaption></figure>`;
      })
      .join("");
    const sheet = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#111;color:#eee;font:12px system-ui;display:grid;grid-template-columns:repeat(7,1fr);gap:6px;padding:6px}img{width:100%;display:block}figure{margin:0}</style>${cells}`;
    await writeFile(join(dir, "index.html"), sheet);
    const viewer = await browser.newPage({ viewport: { width: 2400, height: 800 } });
    await viewer.goto(`file://${join(dir, "index.html")}`);
    await viewer.waitForLoadState("load");
    await viewer.screenshot({ path: join(out, `${name}-sheet.png`), fullPage: true });
    await viewer.close();
  }
  await writeFile(join(out, "report.json"), JSON.stringify(report, null, 2));
  const faults = report.filter((r) => r.overflowX);
  console.log(
    `trend shots: ${pages.length} pages × ${Object.keys(viewports).length} viewports → ${out}`,
  );
  for (const f of faults) console.log(`overflow-x: ${f.page} @ ${f.viewport}`);
  process.exitCode = faults.length ? 1 : 0;
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
