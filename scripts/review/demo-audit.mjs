// `pnpm review:demos [id or category ...]`: opens every glossary demo, plays it, captures a frame strip,
// measures it and writes a contact sheet ranked by quality gaps to .shots/demo-audit/.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { listen, launch } from "../../tests/support/site.mjs";
import { createStaticServer } from "../../tests/support/static-server.mjs";
import { loadGlossaryEntries } from "../glossary/entries.mjs";
import { judgeDemo } from "./demo-audit-rules.mjs";

const out = fileURLToPath(new URL("../../.shots/demo-audit/", import.meta.url));
const frames = [0, 0.25, 0.5, 0.75, 1];
const only = process.argv.slice(2);
const entries = (await loadGlossaryEntries()).filter(
  (entry) => !only.length || only.some((q) => entry.id.includes(q) || entry.category === q),
);

// Runs in the page. Plays the demo, then measures what a learner sees; O(nodes) per demo.
async function measure(motionExpected) {
  const stage = document.querySelector(".example-stage");
  const play = stage.querySelector("[data-play]");
  play?.click();
  // Autoplay grids start on visibility and a timer, so wait briefly for the first animation.
  const limit = stage.querySelector("[data-replay]") ? 2500 : 300;
  for (
    let waited = 0;
    waited < limit && !stage.getAnimations({ subtree: true }).length;
    waited += 100
  )
    await new Promise((resolve) => setTimeout(resolve, 100));
  // Shared chrome (play button, "what changes" toggle, live region) is not part of the scene being judged.
  const chrome = "[data-play], .motion-more, .sr-only, [role=status]";
  const visible = [...stage.querySelectorAll("*")].filter(
    (node) =>
      !node.closest(chrome) &&
      node.checkVisibility({ opacityProperty: true, visibilityProperty: true }),
  );
  const colors = new Set();
  for (const node of visible) {
    const style = getComputedStyle(node);
    for (const value of [style.backgroundColor, style.color, style.borderTopColor])
      if (!/rgba\(0, 0, 0, 0\)|transparent/u.test(value)) colors.add(value);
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
  const text = squash(stage.innerText).length - chromeText.length;
  return {
    motionExpected,
    textChars: Math.max(0, text),
    elements: visible.length,
    icons: visible.filter((node) => node.matches("svg, img, [class*=icon]")).length,
    controls:
      stage.querySelectorAll("button, input, select, a[href], [role=button], [tabindex='0']")
        .length - (play ? 1 : 0),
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
  const metrics = await page.evaluate(measure, entry.category === "motion");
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
    metrics,
    shots,
  });
  process.stdout.write(`${judged.score ? "!" : "."}`);
}
await browser.close();
await site.close();

report.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
await writeFile(join(out, "report.json"), JSON.stringify(report, null, 2));
const escape = (text) => String(text).replace(/[&<>"]/gu, (c) => `&#${c.charCodeAt(0)};`);
const card = (item) =>
  `<article data-score="${item.score}"><h2>${escape(item.title)} <small>${item.id} · ${escape(item.group ?? item.category)}</small></h2><p class="flags">${item.flags.map((flag) => `<b>${flag}</b>`).join(" ") || "ok"} <span>점수 ${item.score} · 글자 ${item.metrics.textChars} · 아이콘 ${item.metrics.icons} · 색 ${item.metrics.colors} · 애니메이션 ${item.metrics.animations} (${Math.round(item.metrics.longestMs)}ms)</span></p><div class="strip">${item.shots.map((shot) => `<img loading="lazy" src="${shot}" alt="">`).join("")}</div></article>`;
await writeFile(
  join(out, "index.html"),
  `<!doctype html><meta charset="utf-8"><title>Demo audit</title><style>body{font:13px system-ui;margin:24px;background:#f4f4f5}article{background:#fff;border-radius:12px;padding:12px 16px;margin:0 0 12px}h2{font-size:15px;margin:0}small{color:#888;font-weight:400}.flags b{background:#fee2e2;color:#991b1b;border-radius:6px;padding:1px 6px;margin-right:4px}.flags span{color:#666}.strip{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.strip img{width:100%;border:1px solid #eee;border-radius:6px}</style><h1>데모 품질 감사 (${report.length})</h1><p>점수 높은 순 · 프레임 0/25/50/75/100%</p>${report.map(card).join("")}`,
);
const flagged = report.filter((item) => item.score);
const counts = Object.entries(
  Object.groupBy(
    flagged.flatMap((item) => item.flags),
    (flag) => flag,
  ),
).map(([flag, list]) => `${flag} ${list.length}`);
console.log(
  `\n${flagged.length}/${report.length} flagged · ${counts.join(" · ")}\n${join(out, "index.html")}`,
);
