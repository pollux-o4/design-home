// `pnpm review:demos [id or category ...]`: opens every glossary demo, plays it, captures a frame strip,
// measures it and writes a contact sheet ranked by quality gaps to .shots/demo-audit/.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { listen, launch } from "../../tests/support/site.mjs";
import { createStaticServer } from "../../tests/support/static-server.mjs";
import { loadGlossaryEntries } from "../glossary/entries.mjs";
import { judgeDemo, mergeStates } from "./demo-audit-rules.mjs";
import { rankDemos, renderContactSheet, summarizeDemos } from "./demo-audit-report.mjs";

const out = fileURLToPath(new URL("../../.shots/demo-audit/", import.meta.url));
const frames = [0, 0.25, 0.5, 0.75, 1];
const only = process.argv.slice(2);
const entries = (await loadGlossaryEntries()).filter(
  (entry) => !only.length || only.some((q) => entry.id.includes(q) || entry.category === q),
);

// Runs in the page. Plays the demo, then measures what a learner sees; O(nodes) per demo.
async function measure({ motionExpected, play: shouldPlay }) {
  const stage = document.querySelector(".example-stage");
  const play = stage.querySelector("[data-play]");
  if (shouldPlay) play?.click();
  // Autoplay grids start on visibility and a timer, so wait briefly for the first animation.
  const limit = stage.querySelector("[data-replay]") ? 2500 : 300;
  for (
    let waited = 0;
    waited < limit && !stage.getAnimations({ subtree: true }).length;
    waited += 100
  )
    await new Promise((resolve) => setTimeout(resolve, 100));
  // Shared chrome (play button, "what changes" toggle, live region) is not part of the scene being judged.
  const chrome = "[data-play], .motion-more, .sr-only, [data-motion-status]";
  // Toasts and portals open outside the stage; count only nodes that appeared after the trigger.
  const before = window.__auditBefore;
  const ancestors = (node) => {
    const list = [];
    for (let el = node.parentElement; el && el !== document.body; el = el.parentElement)
      list.push(el);
    return list;
  };
  const outside = before
    ? [...document.body.querySelectorAll("*")].filter(
        (node) =>
          !before.has(node) &&
          !stage.contains(node) &&
          // Route re-renders also add nodes; overlays are the ones pinned to the viewport.
          [node, ...ancestors(node)].some(
            (el) => getComputedStyle(el).position === "fixed" && !el.matches("#dh-global-nav"),
          ),
      )
    : [];
  const entering = stage.getAnimations({ subtree: true }).map((a) => a.effect.target);
  const visible = [...stage.querySelectorAll("*"), ...outside].filter(
    (node) =>
      !node.closest(chrome) &&
      node.checkVisibility({ visibilityProperty: true }) &&
      // Entrances start at opacity 0; what is animating in counts as seen.
      (node.checkVisibility({ opacityProperty: true }) ||
        entering.some((target) => target.contains(node))),
  );
  const colors = new Set();
  for (const node of visible) {
    const style = getComputedStyle(node);
    // Native controls and icons take their colour from accent-color, fill and stroke.
    for (const value of [
      style.backgroundColor,
      style.color,
      style.borderTopColor,
      style.accentColor,
      style.fill,
      style.stroke,
    ])
      if (!/rgba\(0, 0, 0, 0\)|transparent|none|auto/u.test(value)) colors.add(value);
  }
  const animations = stage.getAnimations({ subtree: true });
  const timings = animations.map((animation) => animation.effect.getComputedTiming());
  const keyframes = animations.flatMap((animation) => animation.effect.getKeyframes?.() ?? []);
  const props = new Set(
    keyframes.flatMap((frame) =>
      Object.keys(frame).filter(
        (key) => !["offset", "easing", "composite", "computedOffset"].includes(key),
      ),
    ),
  );
  const squash = (text) => text.replace(/\s+/gu, "");
  const chromeText = [...stage.querySelectorAll(chrome)]
    .map((node) => squash(node.innerText))
    .join("");
  const outsideText = outside
    .filter((node) => !outside.includes(node.parentElement))
    .map((node) => squash(node.innerText ?? ""))
    .join("");
  const text = squash(stage.innerText).length + outsideText.length - chromeText.length;
  return {
    motionExpected,
    textChars: Math.max(0, text),
    elements: visible.length,
    icons: visible.filter((node) => node.matches("svg, img, [class*=icon]")).length,
    controls:
      stage.querySelectorAll(
        "button, input, select, textarea, [contenteditable], a[href], [role=button], [tabindex='0']",
      ).length - (play ? 1 : 0),
    colors: colors.size,
    animations: animations.length,
    transitions: visible.some((node) => getComputedStyle(node).transitionDuration !== "0s"),
    looping: timings.some((timing) => timing.iterations === Infinity),
    longestMs: Math.max(
      0,
      ...timings.map((timing) => (timing.delay ?? 0) + (timing.duration || 0)),
    ),
    linearAnimations: timings.filter((timing) => timing.easing === "linear").length,
    keyframeEasing: keyframes.some((frame) => frame.easing && frame.easing !== "linear"),
    animatedProps: [...props].map((prop) => prop.replace(/[A-Z]/gu, (c) => `-${c.toLowerCase()}`)),
    overflowX: stage.scrollWidth > stage.clientWidth + 1,
    // Scroll-driven demos move only when scrolled, so an idle capture shows no animation.
    scrollDriven: visible.some(
      (node) =>
        node.scrollHeight > node.clientHeight + 1 &&
        /auto|scroll/u.test(getComputedStyle(node).overflowY),
    ),
  };
}

// Opens a demo whose content waits behind its first trigger (dialog, toast, sheet, tooltip)
// with a real pointer, so hover- and focus-driven content opens too; the pointer stays on it.
async function openDemo(page) {
  await page.evaluate(() => {
    window.__auditBefore = new WeakSet(document.body.querySelectorAll("*"));
  });
  const found = await page.evaluate(() => {
    const trigger = [
      ...document.querySelectorAll(".example-stage :is(button, [role=button], summary)"),
    ].find(
      (node) =>
        !node.closest("[data-play], .motion-more") && !node.disabled && node.checkVisibility(),
    );
    trigger?.setAttribute("data-audit-trigger", "");
    return Boolean(trigger);
  });
  if (!found) return false;
  const trigger = page.locator("[data-audit-trigger]");
  await trigger.hover();
  await trigger.click();
  await page.waitForTimeout(400);
  return true;
}

// Pauses every animation at the same fraction of the longest one, so strips compare across demos.
function seek(fraction) {
  const animations = document.querySelector(".example-stage").getAnimations({ subtree: true });
  const end = Math.max(
    1,
    ...animations.map((animation) => {
      const timing = animation.effect.getComputedTiming();
      return timing.iterations === Infinity ? timing.duration : timing.endTime;
    }),
  );
  for (const animation of animations) {
    animation.pause();
    animation.currentTime = end * fraction;
  }
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const site = await listen(createStaticServer());
const browser = await launch();
const page = await browser.newPage({
  viewport: { width: 1100, height: 900 },
  reducedMotion: "no-preference",
});
let errors = 0;
page.on("pageerror", () => errors++);
const report = [];
for (const entry of entries) {
  errors = 0;
  await page.goto(`${site.origin}/glossary/index.html#/${entry.category}/${entry.id}`);
  const stage = page.locator(".example-stage");
  await stage.waitFor();
  // The fixed site navigation would cover the top of tall stages in element screenshots.
  await page.addStyleTag({ content: "#dh-global-nav{display:none!important}" });
  const motionExpected = entry.category === "motion";
  let metrics = await page.evaluate(measure, { motionExpected, play: true });
  // Sparse at rest often means the content opens on a click; judge the opened state too.
  const opened = judgeDemo(metrics).flags.includes("sparse") && (await openDemo(page));
  if (opened)
    metrics = mergeStates(metrics, await page.evaluate(measure, { motionExpected, play: false }));
  const shots = [];
  for (const fraction of frames) {
    await page.evaluate(seek, fraction);
    const file = `${entry.id}-${Math.round(fraction * 100)}.png`;
    await stage.screenshot({ path: join(out, file), animations: "allow" });
    shots.push(file);
  }
  const judged = judgeDemo({ ...metrics, errors });
  report.push({
    id: entry.id,
    category: entry.category,
    group: entry.group?.title,
    title: entry.title,
    ...judged,
    opened,
    metrics,
    shots,
  });
  process.stdout.write(`${judged.score ? "!" : "."}`);
}
await browser.close();
await site.close();

const ranked = rankDemos(report);
await writeFile(join(out, "report.json"), JSON.stringify(ranked, null, 2));
await writeFile(join(out, "index.html"), renderContactSheet(ranked, frames.length));
console.log(`\n${summarizeDemos(ranked)}\n${join(out, "index.html")}`);
