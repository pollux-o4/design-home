export default {
  id: "ratings",
  title: "평점·리뷰",
  term: "Ratings & Reviews",
  desc: "별점, 추천 점수, 요약 막대 등 평가와 리뷰 UI 패턴을 다룹니다.",
  descEn: "Interactive rating inputs, NPS scoring, and review summary patterns.",
  groups: [
    {
      id: "input",
      title: "입력",
      desc: "사용자가 직접 점수와 만족도를 선택하는 입력 컨트롤입니다.",
      ids: ["rate-star", "rate-half-star", "rate-emoji", "rate-thumbs", "rate-slider"],
    },
    {
      id: "score",
      title: "점수",
      desc: "추천 의향을 수치화하고 응답자 그룹을 분류합니다.",
      ids: ["rate-nps"],
    },
    {
      id: "summary",
      title: "요약",
      desc: "수집된 리뷰 분포와 태그, 최신 평점을 요약해 보여줍니다.",
      ids: ["rate-summary", "rate-tags", "rate-badge"],
    },
  ],
};
