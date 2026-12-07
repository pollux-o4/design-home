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
  {
    id: "gestures",
    label: "제스처",
    aliases: ["제스처", "터치", "손짓", "gesture", "touch"],
  },
  {
    id: "cognitive-biases",
    label: "심리와 편향",
    aliases: ["심리", "편향", "행동경제학", "UX", "bias", "psychology"],
  },
  {
    id: "dark-patterns",
    label: "다크 패턴",
    aliases: ["다크패턴", "기만", "속임수", "UX", "dark pattern", "deceptive"],
  },
  {
    id: "ratings",
    label: "평점과 리뷰",
    aliases: ["평점", "별점", "리뷰", "후기", "rating", "review"],
  },
  {
    id: "commerce",
    label: "커머스와 가격",
    aliases: ["커머스", "쇼핑", "가격", "할인", "쿠폰", "commerce", "pricing"],
  },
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
