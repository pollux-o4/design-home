// Contract for the Patterns "ai-interface" topic: answer controls stream, stop, revise and stay accountable: every sample reacts to input, announces it and moves.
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
const len = (p, sel) => p.locator(sel).evaluate((e) => e.textContent.length);

test("streaming reveals the answer progressively with a caret", () =>
  open("ai-streaming", async (p) => {
    await p.getByRole("button", { name: "답변 받기" }).click();
    await p.locator(".ai-caret").waitFor();
    const a = await len(p, "[data-ai-answer]");
    await p.waitForTimeout(300);
    assert.ok((await len(p, "[data-ai-answer]")) > a, "text must keep growing");
  }));

test("thinking indicator shows while waiting, then gives way to the answer", () =>
  open("ai-thinking", async (p) => {
    await p.getByRole("button", { name: "질문하기" }).click();
    await p.locator("[data-ai-thinking]").waitFor();
    await p.locator("[data-ai-thinking]").waitFor({ state: "hidden" });
    assert.ok((await len(p, "[data-ai-answer]")) > 0);
  }));

test("stop button halts the stream", () =>
  open("ai-stop", async (p) => {
    await p.getByRole("button", { name: "답변 받기" }).click();
    await p.waitForTimeout(200);
    await p.getByRole("button", { name: "멈춤" }).click();
    const a = await len(p, "[data-ai-answer]");
    await p.waitForTimeout(400);
    assert.equal(await len(p, "[data-ai-answer]"), a);
    assert.match(await p.locator(".sample-status").first().textContent(), /멈췄/);
  }));

test("regenerate produces a new version and keeps the old one", () =>
  open("ai-regenerate", async (p) => {
    const before = await p.locator("[data-ai-answer]").textContent();
    await p.getByRole("button", { name: "다시 생성" }).click();
    await p.waitForFunction(
      (b) =>
        document.querySelector("[data-ai-version]").textContent === "2 / 2" &&
        document.querySelector("[data-ai-answer]").textContent !== b,
      before,
    );
  }));

test("copy confirms without leaving the answer", () =>
  open("ai-copy", async (p) => {
    await p.getByRole("button", { name: "복사" }).click();
    await p.getByRole("button", { name: "복사됨" }).waitFor();
  }));

test("negative feedback asks for a reason", () =>
  open("ai-feedback", async (p) => {
    assert.equal(await p.locator("[data-ai-reasons]").isVisible(), false);
    const down = p.getByRole("button", { name: "싫어요" });
    await down.click();
    assert.equal(await down.getAttribute("aria-pressed"), "true");
    await p.locator("[data-ai-reasons]").waitFor();
  }));

test("citations open their source", () =>
  open("ai-citations", async (p) => {
    const cite = p.locator("[data-ai-cite]").first();
    await cite.click();
    assert.equal(await cite.getAttribute("aria-expanded"), "true");
    await p.locator("[data-ai-source]").waitFor();
  }));

test("follow-up chips continue the conversation", () =>
  open("ai-followups", async (p) => {
    const before = await p.locator(".ai-bubble-user").count();
    await p.locator("[data-ai-followups] button").first().click();
    assert.equal(await p.locator(".ai-bubble-user").count(), before + 1);
  }));

test("edit prompt rewrites the question and resends it", () =>
  open("ai-edit-prompt", async (p) => {
    await p.getByRole("button", { name: "질문 수정" }).click();
    await p.getByRole("textbox", { name: "질문" }).fill("겨울 여행지 추천해줘");
    await p.getByRole("button", { name: "다시 보내기" }).click();
    assert.equal(
      (await p.locator(".ai-bubble-user").last().textContent()).trim(),
      "겨울 여행지 추천해줘",
    );
  }));

test("reduced motion shows the full answer at once", async () => {
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  try {
    await page.goto(`${base}?view=specimen&component=ai-streaming`);
    await page.getByRole("button", { name: "답변 받기" }).click();
    const a = await page.locator("[data-ai-answer]").evaluate((e) => e.textContent.length);
    await page.waitForTimeout(300);
    assert.equal(await page.locator("[data-ai-answer]").evaluate((e) => e.textContent.length), a);
  } finally {
    await page.close();
  }
});
