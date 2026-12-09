```json
{
  "schemaVersion": 1,
  "id": "component-chart-donut",
  "title": "도넛 차트",
  "summary": "전체 대비 각 부분의 구성 비율을 원형 고리와 중앙 요약 수치로 보여주는 차트",
  "kind": "component",
  "category": "data-viz",
  "keywords": [
    "도넛차트",
    "원형",
    "비율",
    "점유율",
    "범례",
    "donut",
    "chart",
    "data visualization"
  ],
  "useCases": ["유입 채널별 비율", "예산·비용 구성비", "설문 응답 점유율"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-donut",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-donut\"]) .component-body",
    "parts": {}
  },
  "structure": ["비율에 따라 분할된 원형 고리", "중앙 총합/선택 항목 표시", "범례 목록"],
  "interactions": ["범례 항목이나 조각을 클릭·호버하면 해당 조각이 강조되고 중앙 수치가 갱신"],
  "constraints": [
    "조각이 5개를 넘어가면 각도 비교가 어려워지므로 상위 4개 + '기타'로 묶어 5개 이하를 유지",
    "정확한 수치 비교가 목적이라면 도넛 대신 막대 그래프를 사용",
    "색상으로만 조각을 구분하지 말고 범례에 수치(%)와 라벨을 함께 표기"
  ]
}
```

## 적용

전체 100% 안에서 주요 항목 몇 가지가 차지하는 비중을 개략적으로 보여줄 때 사용합니다. 중앙 빈 공간에는 총합이나 선택된 항목의 비율을 배치해 공간 효율을 높입니다.
