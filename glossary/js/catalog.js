import { motionDemos } from "./motion-demos.js";
import { createPatternEntries } from "./pattern-glossary.js";
import english from "./entry-messages-en.js";
import { uxDemos } from "./ux-demos.js";
import { hasSketch } from "./visual.js";
import principles from "../../ui-components/js/pattern-principles.js";

// Patterns samples become terms 1:1 (pattern-glossary); this file adds only glossary-owned UX principles and demos.
const uxPreviews = {
  visibility: "progress",
  "real-world": "slider",
  control: "undo",
  consistency: "tabs",
  prevention: "check",
  recognition: "path",
  efficiency: "command",
  minimalism: "accordion",
  recovery: "undo",
  help: "tooltip",
  fitts: "target",
  hick: "choice",
  jakob: "tabs",
  proximity: "groups",
};
// Composite source: glossary-owned demos shadow Patterns ids; one Map makes each lookup O(1).
export function createGlossarySource(patterns) {
  const own = new Map([...uxDemos, ...motionDemos].map((item) => [item.id, item]));
  return { ...patterns, find: (id) => own.get(id) ?? patterns.find(id) };
}

export function createGlossary(catalog) {
  // Foundations first: within a category the list keeps this order, so basics precede Patterns terms.
  const entries = [...motionDemos];
  for (const section of principles) {
    for (const group of section.groups) {
      entries.push({
        ...group,
        category: "ux",
        group: { id: section.id, title: section.title },
        visual: uxPreviews[group.id],
        desc: group.desc.split(". ")[0].replace(/\.$/, "") + ".",
        samples: [
          ...(catalog.find(`ux-${group.id}`) ? [`ux-${group.id}`] : []),
          ...group.ids.slice(0, 2),
        ],
      });
    }
  }
  entries.push({
    id: "progressive-disclosure",
    category: "ux",
    group: { id: principles.at(-1).id, title: principles.at(-1).title },
    title: "점진적 공개",
    term: "Progressive Disclosure",
    desc: "지금 필요한 것부터 보여주고 나머지는 펼쳐 봅니다.",
    visual: "accordion",
    samples: ["accordion", "layout-master-detail"],
    reference: "https://www.nngroup.com/articles/progressive-disclosure/",
  });
  entries.push(...createPatternEntries(catalog));
  for (const entry of entries) {
    if (!hasSketch(entry.visual)) throw new Error(`Missing glossary sketch: ${entry.visual}`);
    for (const id of entry.samples) {
      if (!catalog.find(id)) throw new Error(`Missing glossary example: ${id}`);
    }
  }
  return entries.map((entry) => ({ ...entry, en: entry.en ?? english[entry.id] }));
}
export const categories = [
  { id: "ui", title: "UI 용어집", subtitle: "화면을 이루는 요소", mark: "UI" },
  {
    id: "ux",
    title: "UX 용어집",
    subtitle: "경험을 설계하는 원리",
    mark: "UX",
  },
  {
    id: "motion",
    title: "모션·효과 용어집",
    subtitle: "움직임과 시각 효과",
    mark: "M",
  },
];
