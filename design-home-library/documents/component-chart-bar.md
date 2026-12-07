```json
{
  "schemaVersion": 1,
  "id": "component-chart-bar",
  "title": "막대 그래프",
  "summary": "범주별 수치 크기를 막대 길이로 직관적으로 비교하는 기본 차트",
  "kind": "component",
  "category": "data-viz",
  "keywords": ["막대그래프", "바차트", "비교", "대시보드", "bar", "chart", "data visualization"],
  "useCases": ["카테고리별 매출 비교", "월별·분기별 실적 비교", "설문 응답 분포"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-bar",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-bar\"]) .component-body",
    "parts": {}
  },
  "structure": ["축 눈금과 격자선", "범주별 수직/수평 막대와 수치 툴팁"],
  "interactions": ["막대 호버 또는 포커스 시 정확한 수치 툴팁을 표시하고 해당 막대를 강조"],
  "constraints": [
    "막대 길이로 크기를 비교하므로 값 축은 반드시 0 기준선에서 시작해야 비율 왜곡이 없음",
    "범주 간 크기 비교에는 막대 그래프를 쓰고, 연속된 시간 추세에는 선 그래프를 우선 고려",
    "3D 입체 막대는 원근감으로 길이를 왜곡하므로 지양하고, 차트 전체 요약 텍스트(aria-label 또는 캡션)를 제공"
  ]
}
```

## 적용

서로 다른 항목의 크기를 정확하게 비교해야 하는 대시보드나 리포트에 사용합니다. 항목 이름이 길 때는 가로 막대(Horizontal Bar)로 전환해 라벨이 겹치거나 잘리지 않게 합니다.
