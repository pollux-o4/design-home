export default {
  id: "data-viz",
  title: "데이터 시각화",
  term: "Data Visualization",
  desc: "막대·선·도넛·게이지·히트맵 등 핵심 차트와 접근성 요약 패턴을 다룹니다.",
  descEn: "Bar, line, donut, gauge, and heatmap charts with accessible text summaries.",
  groups: [
    {
      id: "comparison",
      title: "비교",
      desc: "범주 간 크기와 구성 비율을 나란히 비교합니다.",
      ids: ["chart-bar", "chart-stacked", "chart-heatmap"],
    },
    {
      id: "trend",
      title: "추세",
      desc: "시간에 따른 변화 방향과 핵심 지표의 증감을 보여줍니다.",
      ids: ["chart-line", "chart-sparkline", "chart-kpi"],
    },
    {
      id: "proportion",
      title: "비율과 목표",
      desc: "전체 대비 비중과 목표 달성도를 원호 형태로 표현합니다.",
      ids: ["chart-donut", "chart-gauge", "chart-progress-ring"],
    },
  ],
};
