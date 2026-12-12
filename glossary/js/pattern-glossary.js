import terms from "./pattern-terms.js";
import { classify } from "./variants/kinds.js";

// Strategy tables: a Patterns module decides the glossary category and the fallback sketch of its terms.
const moduleCategory = {
  "motion-foundations": "motion",
  "motion-spatial": "motion",
  "motion-expressive": "motion",
  "state-morphing": "motion",
  transitions: "motion",
  "pointer-effects": "motion",
  gestures: "motion",
  "cognitive-biases": "ux",
  "dark-patterns": "ux",
  "accessibility-patterns": "ux",
};
const moduleVisual = {
  "popups-and-layers": "modal",
  "inputs-and-controls": "switch",
  "states-and-feedback": "progress",
  navigation: "tabs",
  interactions: "target",
  "motion-foundations": "motion-easing",
  "state-morphing": "motion-morph-action",
  "motion-spatial": "motion-shared",
  "motion-expressive": "motion-gradient",
  "layout-patterns": "grid",
  "data-patterns": "table",
  "workflow-patterns": "steps",
  "accessibility-patterns": "check",
  "dark-patterns": "choice",
  ratings: "slider",
  commerce: "badge",
  "ai-interface": "command",
  "data-viz": "progress",
  typography: "path",
  transitions: "motion-crossfade",
  "pointer-effects": "motion-magnetic",
  "mock-screens": "sheet",
  "date-pickers": "grid",
  flows: "steps",
  "sign-in": "otp",
  galleries: "grid",
  "cognitive-biases": "choice",
  gestures: "motion-swipe-stack",
  "screen-navigation": "bottombar",
};

/** One glossary entry per Patterns sample, O(n) over the catalog; a sample without a term fails. */
export function createPatternEntries(catalog) {
  return catalog.modules.flatMap((module) =>
    catalog.components(module).map((definition) => {
      const term = terms[definition.id];
      if (!term) throw new Error(`Missing glossary term: ${definition.id}`);
      const classified = classify(definition.render());
      return {
        ...definition,
        // A sample count ("9가지") names the demo, not the concept.
        title: term.title ?? definition.title.replace(/\s*\d+가지$/u, ""),
        term: term.term ?? definition.term,
        desc: term.desc,
        en: term.en,
        category: moduleCategory[module.id] ?? "ui",
        group: { id: module.id, title: module.title },
        aliases: term.aliases ?? [],
        visual: term.visual ?? moduleVisual[module.id],
        samples: [definition.id],
        variants: classified?.names ?? [],
        variantKind: classified?.kind ?? null,
      };
    }),
  );
}
