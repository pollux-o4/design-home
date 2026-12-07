// Single source for component categories: validation, search words and list grouping derive from it.
// Declaration order is the display order.
const definitions = [
  { id: "inputs-and-controls", label: "입력과 조작", aliases: ["입력", "조작", "폼", "input"] },
  { id: "popups-and-layers", label: "팝업과 레이어", aliases: ["팝업", "레이어", "popup"] },
  {
    id: "notifications-and-feedback",
    label: "알림과 피드백",
    aliases: ["알림", "피드백", "안내", "notification", "feedback"],
  },
  { id: "navigation", label: "탐색", aliases: ["탐색", "이동", "navigation"] },
];

const CATEGORIES = Object.freeze(
  Object.fromEntries(
    definitions.map((category, order) => [
      category.id,
      Object.freeze({ ...category, order, aliases: Object.freeze(category.aliases) }),
    ]),
  ),
);

export const isCategory = (id) => Object.hasOwn(CATEGORIES, id);
export const categoryOf = (id) => CATEGORIES[id] ?? null;

// One pass, stable within a group; items without a category form one unlabeled group at the end.
export function groupByCategory(items) {
  const groups = new Map();
  for (const item of items) {
    const key = isCategory(item.category) ? item.category : null;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return [...groups]
    .map(([id, members]) => ({ category: categoryOf(id), items: members }))
    .sort((a, b) => (a.category?.order ?? Infinity) - (b.category?.order ?? Infinity));
}
