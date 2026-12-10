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
const fontHosts = new Set(["fonts.googleapis.com", "fonts.gstatic.com"]);
const out = fileURLToPath(new URL("../../.shots/", import.meta.url));
const only = process.argv.slice(2);
const pages = trendStyles.filter(({ id }) => !only.length || only.some((q) => id.includes(q)));

// Runs in the page: O(n) over interactive elements, one layout read each.
// Targets follow --dh-tap-min (44px under 600px) and WCAG 2.5.8 (24px) above it;
// links inside running text are exempt, as WCAG allows.
function audit(width) {
  const doc = document.documentElement;
  const min = width < 600 ? 44 : 24;
  const inText = (el) =>
    (el.matches("a") && getComputedStyle(el).display === "inline" && el.closest("p, figcaption")) ||
    (el.matches("input[type=checkbox], input[type=radio]") &&
      el.closest("label")?.getBoundingClientRect().height >= min);
  const small = [...document.querySelectorAll("button, a[href], select, input, [role=button]")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return (
        el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
        r.width > 0 &&
        r.height > 0 &&
        (r.height < min - 0.5 || r.width < min - 0.5) &&
        !inText(el)
      );
    })
    .map((el) => {
      const r = el.getBoundingClientRect();
      const name =
        el.className && typeof el.className === "string"
          ? `.${el.className.trim().split(/\s+/)[0]}`
          : "";
      return `${el.tagName.toLowerCase()}${name} ${Math.round(r.width)}x${Math.round(r.height)}`;
    });
  // A control whose centre is hit by an unrelated fixed layer (e.g. the theme switcher) cannot be clicked.
  const fixedAncestor = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement)
      if (getComputedStyle(n).position === "fixed") return n;
    return null;
  };
  const covered = [
    ...document.querySelectorAll("button, a[href], select, input, [role=button], [onclick]"),
  ]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      if (r.width === 0 || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
      const hit = document.elementFromPoint(x, y);
      const layer = hit && fixedAncestor(hit);
      return layer && !layer.contains(el) && !el.contains(hit) && !fixedAncestor(el);
    })
    .map((el) => `${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 24)}"`);
  return {
    overflowX: doc.scrollWidth > width,
    height: doc.scrollHeight,
    smallTargets: small,
    covered,
  };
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
    // Pages ship with Google Fonts, so shots load them to show real typography; every other remote request is blocked.
    await context.route("https://**/*", (route) =>
      fontHosts.has(new URL(route.request().url()).host) ? route.continue() : route.abort(),
    );
    const shots = await Promise.all(
      pages.map(async ({ id: slug }) => {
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
        return `<figure><img src="${file}"><figcaption>${slug}${flag} · small:${metrics.smallTargets.length}</figcaption></figure>`;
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
  const faults = report.filter((r) => r.overflowX || r.smallTargets.length || r.covered.length);
  console.log(
    `trend shots: ${pages.length} pages × ${Object.keys(viewports).length} viewports → ${out}`,
  );
  for (const f of faults) {
    if (f.overflowX) console.log(`overflow-x: ${f.page} @ ${f.viewport}`);
    for (const target of f.smallTargets)
      console.log(`small target: ${f.page} @ ${f.viewport}: ${target}`);
    for (const target of f.covered) console.log(`covered: ${f.page} @ ${f.viewport}: ${target}`);
  }
  process.exitCode = faults.length ? 1 : 0;
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
