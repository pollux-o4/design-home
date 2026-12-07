// Contract for the Patterns "data-viz" topic: charts animate, answer input and keep a text summary: every sample reacts to input, announces it and moves.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createStaticServer } from "./support/static-server.mjs";
let browser, server, base;
before(async () => {
  server = createStaticServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}/ui-components/index.html`;
  browser = await chromium.launch();
});
after(async () => {
  await browser.close();
  await new Promise((r) => server.close(r));
});
async function open(id, run) {
  const page = await browser.newPage();
  await page.route(/https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  try {
    await page.goto(`${base}?view=specimen&component=${id}`);
    await run(page);
  } finally {
    await page.close();
  }
}
const text = (p, sel) => p.locator(sel).first().textContent();
const ids = [
  "chart-bar",
  "chart-line",
  "chart-donut",
  "chart-sparkline",
  "chart-gauge",
  "chart-progress-ring",
  "chart-heatmap",
  "chart-kpi",
  "chart-stacked",
];

test("every chart keeps a text summary for assistive technology", async () => {
  for (const id of ids)
    await open(id, async (p) => {
      assert.ok((await text(p, "[data-chart-summary]")).trim().length > 5, `${id} needs a summary`);
    });
});

test("bar chart redraws when the period changes", () =>
  open("chart-bar", async (p) => {
    const bars = p.locator("[data-chart-bar]");
    assert.equal(await bars.count(), 5);
    const before = await bars.evaluateAll((b) => b.map((e) => e.dataset.value).join());
    await p.getByRole("button", { name: "기간 바꾸기" }).click();
    assert.notEqual(await bars.evaluateAll((b) => b.map((e) => e.dataset.value).join()), before);
  }));

test("line chart shows a tooltip for the focused point", () =>
  open("chart-line", async (p) => {
    await p.locator("[data-chart-point]").nth(2).focus();
    await p.locator("[data-chart-tooltip]").waitFor();
    assert.match(await text(p, "[data-chart-tooltip]"), /\d/);
  }));

test("donut legend selects a segment and updates the center", () =>
  open("chart-donut", async (p) => {
    const before = await text(p, "[data-chart-center]");
    await p.locator("[data-chart-legend] button").nth(1).click();
    assert.notEqual(await text(p, "[data-chart-center]"), before);
  }));

test("sparkline refreshes its trend delta", () =>
  open("chart-sparkline", async (p) => {
    const before = await text(p, "[data-chart-delta]");
    await p.getByRole("button", { name: "새 데이터" }).click();
    await p.waitForFunction(
      (b) => document.querySelector("[data-chart-delta]").textContent !== b,
      before,
    );
  }));

test("gauge follows the target slider", () =>
  open("chart-gauge", async (p) => {
    await p.getByRole("slider", { name: "목표 달성률" }).fill("80");
    await p.waitForFunction(
      () => document.querySelector("[data-chart-value]").textContent === "80%",
    );
  }));

test("progress ring counts up as work advances", () =>
  open("chart-progress-ring", async (p) => {
    const before = parseInt(await text(p, "[data-chart-value]"), 10);
    await p.getByRole("button", { name: "진행" }).click();
    await p.waitForFunction(
      (b) => parseInt(document.querySelector("[data-chart-value]").textContent, 10) > b,
      before,
    );
  }));

test("heatmap cell reveals its detail", () =>
  open("chart-heatmap", async (p) => {
    const cells = p.locator("[data-chart-cell]");
    assert.ok((await cells.count()) >= 21);
    await cells.nth(4).click();
    assert.match(await text(p, "[data-chart-detail]"), /\d/);
  }));

test("KPI card refreshes its value", () =>
  open("chart-kpi", async (p) => {
    const before = await text(p, "[data-chart-value]");
    await p.getByRole("button", { name: "새로고침" }).click();
    await p.waitForFunction(
      (b) => document.querySelector("[data-chart-value]").textContent !== b,
      before,
    );
  }));

test("stacked bar legend toggles a series", () =>
  open("chart-stacked", async (p) => {
    const toggle = p.locator("[data-chart-legend] button").first();
    await toggle.click();
    assert.equal(await toggle.getAttribute("aria-pressed"), "false");
    const series = await toggle.getAttribute("data-series");
    assert.equal(await p.locator(`[data-chart-series="${series}"]:visible`).count(), 0);
  }));
