// Single source for component categories: validation, search words and list grouping derive from it.
// Declaration order is the display order.
const definitions = [
  {
    id: "inputs-and-controls",
    label: "입력과 조작",
    aliases: ["입력", "조작", "폼", "input"],
  },
  {
    id: "popups-and-layers",
    label: "팝업과 레이어",
    aliases: ["팝업", "레이어", "popup"],
  },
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
  {
    id: "ai-interface",
    label: "AI 인터페이스",
    aliases: ["AI", "인공지능", "챗봇", "생성형", "답변", "LLM", "ai", "chat"],
  },
  {
    id: "data-viz",
    label: "데이터 시각화",
    aliases: ["차트", "그래프", "시각화", "대시보드", "chart", "graph", "data visualization"],
  },
  {
    id: "motion",
    label: "모션과 전환",
    aliases: [
      "모션",
      "애니메이션",
      "전환",
      "호버",
      "커서",
      "motion",
      "animation",
      "transition",
      "hover",
    ],
  },
  {
    id: "screens",
    label: "화면 구성",
    aliases: ["목업", "히어로", "위젯", "화면 상태", "mockup", "hero", "widget"],
  },
  {
    id: "flows",
    label: "흐름과 인증",
    aliases: [
      "온보딩",
      "첫 실행",
      "권한",
      "로그인",
      "인증",
      "onboarding",
      "permission",
      "login",
      "sign in",
    ],
  },
  {
    id: "typography",
    label: "타이포그래피",
    aliases: ["타이포", "서체", "글꼴", "행간", "자간", "typography", "type", "font"],
  },
];

const CATEGORIES = Object.freeze(
  Object.fromEntries(
    definitions.map((category, order) => [
      category.id,
      Object.freeze({
        ...category,
        order,
        aliases: Object.freeze(category.aliases),
      }),
    ]),
  ),
);

export const isCategory = (id) => Object.hasOwn(CATEGORIES, id);
export const categoryOf = (id) => CATEGORIES[id] ?? null;
