```json
{
  "schemaVersion": 1,
  "id": "component-chart-sparkline",
  "title": "스파크라인",
  "summary": "축과 라벨을 생략하고 텍스트나 카드 안에 인라인으로 넣는 초소형 추세선",
  "kind": "component",
  "category": "data-viz",
  "keywords": [
    "스파크라인",
    "미니차트",
    "추세",
    "인라인",
    "sparkline",
    "chart",
    "data visualization"
  ],
  "useCases": ["KPI 카드 내부 추세", "테이블 행별 지표 흐름", "종목·트렌드 리스트"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-sparkline",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-sparkline\"]) .component-body",
    "parts": {}
  },
  "structure": ["축·눈금 없이 흐름만 그리는 소형 SVG 선", "현재 수치와 증감 요약"],
  "interactions": ["정적 요약 또는 호버 시 시작·끝·최고점 수치를 간단히 확인"],
  "constraints": [
    "스파크라인은 방향성(상승/하락/변동)만 전달하므로 반드시 옆에 현재 수치와 기간 텍스트 요약을 함께 제공",
    "좁은 높이에 너무 많은 포인트를 넣으면 뭉개져 보이므로 적절한 간격으로 샘플링",
    "상승·하락 색상은 텍스트 증감 화살표(▲/▼)와 함께 써서 색각 이상자도 구분 가능하게 함"
  ]
}
```

## 적용

테이블 셀이나 KPI 카드처럼 공간이 제한된 곳에 숫자만 두지 않고 최근 흐름의 맥락을 덧붙일 때 사용합니다.
