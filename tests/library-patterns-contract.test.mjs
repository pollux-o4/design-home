import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { topics } from "../ui-components/js/pattern-taxonomy.js";

// Library component documents are guides for Patterns samples: every preview must resolve to a
// sample that a learning topic references and that its declared source defines.
const catalog = JSON.parse(readFileSync("design-library/data/catalog.json", "utf8"));
const referenced = new Set(topics.flatMap((topic) => topic.groups.flatMap((group) => group.ids)));

test("component documents preview samples that Patterns topics reference and sources define", () => {
  const components = catalog.designs.filter((design) => design.kind === "component");
  assert.ok(components.length > 0);
  for (const design of components) {
    for (const source of design.sources) assert.ok(existsSync(source), `${design.id}: ${source}`);
    const sampleId = new URL(design.previewPath, "http://local").searchParams.get("component");
    // Standalone component pages (no specimen parameter) are checked by their own page tests.
    if (!sampleId) continue;
    assert.ok(referenced.has(sampleId), `${design.id}: ${sampleId} is not in any Patterns topic`);
    const definitions = design.sources
      .filter((source) => source.startsWith("ui-components/js/components/"))
      .map((source) => readFileSync(source, "utf8"));
    assert.ok(
      definitions.some((text) => text.includes(`"${sampleId}"`)),
      `${design.id}: no declared component source defines ${sampleId}`,
    );
  }
});
// Ratchet: samples that predate the "every sample has a guide" rule. It only shrinks; new samples need a guide.
const undocumentedBeforeRatchet = new Set([
  "alert",
  "drawer",
  "popover",
  "stepper",
  "slider-range",
  "date-picker",
  "file-uploader",
  "checkbox",
  "radio",
  "segmented-control",
  "chip-tag",
  "skeleton-ui",
  "spinner",
  "progress-bar",
  "empty-state",
  "avatar",
  "gnb-bar",
  "lnb-sidebar",
  "breadcrumb-interactive",
  "integrated-nav-demo",
  "tab-bar",
  "carousel",
  "pagination",
  "infinite-scroll",
  "hover-focus-active",
  "disabled-state",
  "micro-interaction",
  "drag-drop-reorder",
  "motion-easing",
  "motion-stagger",
  "motion-spring",
  "motion-flip",
  "motion-crossfade",
  "motion-shared-element",
  "morph-action",
  "morph-island",
  "motion-scroll-reveal",
  "motion-scroll-progress",
  "motion-parallax",
  "motion-card-tilt",
  "motion-page-slide",
  "motion-swipe-stack",
  "motion-svg-draw",
  "motion-counter",
  "motion-text-reveal",
  "motion-gradient",
  "motion-orbit",
  "motion-success-burst",
  "motion-typewriter",
  "motion-scroll-snap",
  "motion-sticky-shrink",
  "motion-success-check",
  "layout-grid",
  "layout-stack",
  "layout-split",
  "layout-master-detail",
  "layout-adaptive-sidebar",
  "layout-dashboard",
  "layout-sticky-panel",
  "navigation-bottom-bar",
  "data-table",
  "data-sort-table",
  "data-tree",
  "form-field-group",
  "input-combobox",
  "form-stepper",
  "interaction-inline-edit",
  "interaction-bulk-select",
  "interaction-command-palette",
  "feedback-task-steps",
  "feedback-connection",
  "feedback-optimistic",
  "feedback-notification-center",
  "feedback-autosave",
  "a11y-skip-link",
  "a11y-multi-listbox",
  "a11y-text-scale",
  "a11y-color-scheme",
  "a11y-contrast",
]);
test("every Patterns sample has a library guide except the shrinking ratchet", () => {
  const documented = new Set(
    catalog.designs
      .filter((design) => design.kind === "component")
      .map((design) => new URL(design.previewPath, "http://local").searchParams.get("component")),
  );
  assert.deepEqual(
    [...referenced].filter((id) => !documented.has(id) && !undocumentedBeforeRatchet.has(id)),
    [],
    "new samples need a library guide",
  );
  assert.deepEqual(
    [...undocumentedBeforeRatchet].filter((id) => documented.has(id) || !referenced.has(id)),
    [],
    "remove documented or deleted samples from the ratchet",
  );
});
test("glossary loads every Patterns definition module so referenced samples resolve", async () => {
  const { readFile } = await import("node:fs/promises");
  const scripts = (html) =>
    [...html.matchAll(/ui-components\/js\/components\/[\w-]+\.js|js\/components\/[\w-]+\.js/g)].map(
      (m) => m[0].replace(/^.*components\//, ""),
    );
  const patterns = scripts(
    await readFile(new URL("../ui-components/index.html", import.meta.url), "utf8"),
  );
  const glossary = new Set(
    scripts(await readFile(new URL("../glossary/index.html", import.meta.url), "utf8")),
  );
  assert.deepEqual(
    patterns.filter((name) => !glossary.has(name)),
    [],
  );
});
