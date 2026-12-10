import principles from "./pattern-principles.js";
import components from "./pattern-topics/components.js";
import layoutNavigation from "./pattern-topics/layout-navigation.js";
import interaction from "./pattern-topics/interaction.js";
import feedback from "./pattern-topics/feedback.js";
import motion from "./pattern-topics/motion.js";
import accessibility from "./pattern-topics/accessibility.js";
import darkPatterns from "./pattern-topics/dark-patterns.js";
import ratings from "./pattern-topics/ratings.js";
import commerce from "./pattern-topics/commerce.js";
import aiInterface from "./pattern-topics/ai-interface.js";
import dataViz from "./pattern-topics/data-viz.js";
import typography from "./pattern-topics/typography.js";
import cognitiveBiases from "./pattern-topics/cognitive-biases.js";
import gestures from "./pattern-topics/gestures.js";

// Sections keep the top level within working memory (4±1); topic order is derived from them.
export const sections = [
  {
    id: "basics",
    title: "기본 조작",
    term: "Controls",
    topics: [components, interaction, gestures, accessibility],
  },
  {
    id: "screens",
    title: "화면과 흐름",
    term: "Screens & Flows",
    topics: [layoutNavigation, feedback],
  },
  {
    id: "expression",
    title: "움직임과 표현",
    term: "Motion & Expression",
    topics: [motion, typography, dataViz],
  },
  {
    id: "domains",
    title: "도메인과 심리",
    term: "Domains & Behavior",
    topics: [commerce, ratings, aiInterface, cognitiveBiases, darkPatterns],
  },
];
// Learning topics reference canonical samples; markup and behavior are never duplicated.
export const topics = sections.flatMap((section) => section.topics);
const sectionOf = new Map(
  sections.flatMap(({ topics: members, ...section }) =>
    members.map((topic) => [topic.id, section]),
  ),
);

export function createPatternModel(catalog) {
  const resolve = (definitions) =>
    definitions.map((topic) => ({
      ...topic,
      section: sectionOf.get(topic.id),
      groups: topic.groups.map((group) => ({
        ...group,
        components: group.ids.map((id) => {
          const definition = catalog.find(id);
          if (!definition) throw new Error(`Unknown pattern: ${id}`);
          return definition;
        }),
      })),
    }));
  const resolved = resolve(topics),
    principleTopics = resolve(principles);
  const topicsFor = (view) => {
    const source = view === "purpose" ? principleTopics : resolved;
    if (globalThis.document?.documentElement.lang !== "en") return source;
    // shortcut: 세부 그룹과 체험 예제는 번역 자료가 없어 한국어 유지, 콘텐츠별 영문 검수가 준비되면 확장.
    return source.map((topic) => ({
      ...topic,
      title: topic.term,
      term: topic.title,
      section: topic.section && { ...topic.section, title: topic.section.term },
      desc: topic.descEn ?? topic.desc,
      groups: topic.groups.map((group) => ({ ...group, title: group.term || group.title })),
    }));
  };
  return {
    topics: resolved,
    topicsFor,
    find: (id, view) => topicsFor(view).find((topic) => topic.id === id),
    search: (query, view) =>
      topicsFor(view).filter((topic) =>
        [topic.title, topic.term, ...topic.groups.flatMap((group) => [group.title, group.term])]
          .filter(Boolean)
          .some((text) => text.toLowerCase().includes(query.toLowerCase())),
      ),
  };
}
