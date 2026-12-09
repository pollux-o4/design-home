// Flow samples: the state table drives panels and the step map; OTP/PIN cells; no 320px overflow.
import assert from "node:assert/strict";
import { test } from "node:test";
import { useSampleHarness } from "./support/sample-harness.mjs";

const { open } = useSampleHarness();
const current = (root) => root.locator('[data-flow-rail] [aria-current="step"]').textContent();
const visible = (root) => root.locator("[data-view]:not([hidden])").getAttribute("data-view");

test("permission flow walks deny, settings and re-request to granted, with the system prompt over the app", async () => {
  await open("permission-flow", async (_page, root) => {
    assert.equal(await root.locator("[data-flow-rail] li").count(), 9);
    assert.equal(await current(root), "기능 화면");
    await root.locator('[data-event="START"]').click();
    await root.locator('[data-view="preprompt"] [data-event="ALLOW"]').click();
    const dialog = root.locator('[data-view="system"]');
    assert.equal(await dialog.evaluate((el) => getComputedStyle(el).position), "absolute");
    assert.equal(
      await root.locator('[data-view="preprompt"]').isVisible(),
      true,
      "the app stays behind the prompt",
    );
    assert.equal(await root.locator('[data-view="preprompt"]').evaluate((el) => el.inert), true);
    await root.locator('[data-event="DENY"]').click();
    await root.locator('[data-event="GUIDE"]').click();
    await root.locator('[data-event="REPROMPT"]').click();
    await root.locator('[data-view="reprompt"] [data-event="ALLOW"]').click();
    await root.locator('[data-event="GRANT"]').click();
    assert.equal(await visible(root), "granted");
    assert.equal(await current(root), "허용");
    assert.match(await root.locator("[data-status]").textContent(), /허용 단계/);
  });
});

test("permission copy follows the chosen permission and resets the flow", async () => {
  await open("permission-flow", async (_page, root) => {
    await root.locator('[data-event="START"]').click();
    await root.locator('[data-mode="camera"]').click();
    assert.equal(await visible(root), "idle");
    assert.match(await root.locator('[data-view="idle"] .fl-title').textContent(), /QR/);
  });
});

test("first run derives 'all' from the terms, gates on required ones and greets by name", async () => {
  await open("first-run-flow", async (_page, root) => {
    assert.equal(await root.locator("[data-flow-rail] li").count(), 9);
    await root.locator('[data-event="START"]').click();
    await root.locator('[data-view="intro-1"] [data-event="NEXT"]').click();
    await root.locator('[data-view="intro-2"] [data-event="SKIP"]').click();
    await root.locator('[data-view="permission"] [data-event="NEXT"]').first().click();
    const next = root.locator('[data-view="terms"] [data-event="NEXT"]');
    assert.equal(await next.isDisabled(), true);
    const items = root.locator("[data-term-item]");
    await items.nth(0).check();
    await items.nth(1).check();
    assert.equal(await next.isDisabled(), false, "required terms are enough");
    assert.equal(await root.locator("[data-terms-all]").isChecked(), false);
    await root.locator("[data-terms-all]").check();
    assert.equal(await items.nth(2).isChecked(), true);
    await next.click();
    await root.locator("[data-profile-name]").fill("민지");
    await root.locator('[data-view="profile"] [data-event="NEXT"]').click();
    await root.locator(".fl-pick").first().click();
    assert.equal(await root.locator(".fl-pick").first().getAttribute("aria-pressed"), "true");
    await root.locator('[data-view="interests"] [data-event="NEXT"]').click();
    assert.equal(await visible(root), "welcome");
    assert.equal(await root.locator("[data-welcome-name]").textContent(), "민지");
  });
});

test("OTP cells take a pasted code, step back on Backspace and gate verification", async () => {
  await open("login-methods", async (page, root) => {
    await root.locator('[data-mode="otp"]').click();
    const cells = root.locator('[data-view="otp"] [data-cell]');
    await root.locator('[data-view="otp"] [data-verify]').click();
    assert.equal(await visible(root), "otp", "empty code does not log in");
    await cells.first().focus();
    await page.evaluate(() => {
      const data = new DataTransfer();
      data.setData("text/plain", "12-34 56");
      document.activeElement.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }),
      );
    });
    for (let i = 0; i < 6; i++) assert.equal(await cells.nth(i).inputValue(), String(i + 1));
    await cells.nth(5).fill("");
    await cells.nth(5).press("Backspace");
    assert.equal(
      await page.evaluate(() => document.activeElement.getAttribute("aria-label")),
      "5번째 숫자",
    );
    await cells.nth(4).type("5");
    await cells.nth(5).type("6");
    await root.locator('[data-view="otp"] [data-verify]').click();
    assert.equal(await visible(root), "success");
    await root.locator('[data-event="RESET"]').click();
    assert.equal(await cells.first().inputValue(), "", "values are cleared, never kept");
  });
});

test("every sign-in method reaches success", async () => {
  await open("login-methods", async (_page, root) => {
    const modes = await root
      .locator("[data-mode]")
      .evaluateAll((els) => els.map((el) => el.dataset.mode));
    assert.equal(modes.length, 9);
    for (const mode of modes.filter((m) => m !== "otp" && m !== "pin")) {
      await root.locator(`[data-mode="${mode}"]`).click();
      await root.locator(`[data-view="${mode}"] [data-verify]`).first().click();
      assert.equal(await visible(root), "success", mode);
      await root.locator('[data-event="RESET"]').click();
    }
  });
});

test("flows have no horizontal overflow at 320px", async () => {
  for (const id of ["permission-flow", "first-run-flow", "login-methods"]) {
    await open(id, async (page) => {
      await page.setViewportSize({ width: 320, height: 640 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      assert.equal(overflow, false, id);
    });
  }
});
