export default {
  id: "typography",
  title: "타이포그래피",
  term: "Typography",
  desc: "글자 크기 비율, 위계, 줄 길이·간격, 한글 줄바꿈과 유동 크기를 다룹니다.",
  descEn:
    "Type scale, hierarchy, measure, line height, pairing, tracking, Korean wrapping, and fluid sizing.",
  groups: [
    {
      id: "scale-hierarchy",
      title: "크기와 위계",
      desc: "글자 크기 비율과 시각적 위계, 컨테이너 기반 유동 크기를 비교합니다.",
      ids: ["type-scale", "type-hierarchy", "type-fluid"],
    },
    {
      id: "readability",
      title: "가독성과 리듬",
      desc: "한 줄 너비, 줄 간격, 자간을 조절해 읽기 편한 리듬을 맞춥니다.",
      ids: ["type-measure", "type-line-height", "type-tracking"],
    },
    {
      id: "text-flow",
      title: "글꼴과 줄바꿈",
      desc: "글꼴 조합, 한글 어절 줄바꿈, 제목 균형 배치를 확인합니다.",
      ids: ["type-pairing", "type-korean", "type-wrap"],
    },
    {
      id: "display-styles",
      title: "표현 글자 스타일",
      desc: "굵고 둥근 글자부터 픽셀 글자까지, 제목에 성격을 입히는 스타일.",
      ids: ["type-styles"],
    },
  ],
};
