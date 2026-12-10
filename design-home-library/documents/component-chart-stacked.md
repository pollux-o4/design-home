```json
{
  "schemaVersion": 1,
  "id": "component-chart-stacked",
  "title": "누적 막대 그래프",
  "summary": "전체 합계와 그 안의 하위 범주 구성을 하나의 막대 안에 쌓아 비교하는 차트",
  "kind": "component",
  "category": "data-viz",
  "keywords": [
    "누적막대",
    "스택바",
    "구성비",
    "합계",
    "범례토글",
    "stacked",
    "bar",
    "data visualization"
  ],
  "useCases": ["월별 채널 유입 합계 및 구성", "팀별·유형별 처리 건수", "지출 항목별 총액 비교"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-stacked",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-stacked\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "0 기준선에서 시작하는 누적 막대",
    "하위 범주별 색상·패턴 구분",
    "토글 가능한 범례"
  ],
  "interactions": ["범례 항목 클릭 시 해당 범주를 숨기거나 표시해 나머지 항목과 합계를 재계산"],
  "constraints": [
    "위쪽 층에 쌓인 범주는 기준선이 달라져 크기 비교가 어려우므로 범주별 정밀 비교가 중요할 때는 그룹 막대(Grouped Bar)를 사용",
    "가장 중요한 범주를 맨 아래(0 기준선)에 배치해 비교 정확도를 높임",
    "범례 항목은 4~5개 이하로 유지하고, 색만으로 구분하지 않도록 호버 툴팁과 텍스트 요약을 제공"
  ]
}
```

## 적용

전체 합계의 변화와 각 세부 항목의 기여도를 동시에 보여주고 싶을 때 사용하며, 범례 토글을 통해 특정 항목만 떼어내어 비교할 수 있게 합니다.
