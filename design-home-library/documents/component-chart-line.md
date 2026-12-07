```json
{
  "schemaVersion": 1,
  "id": "component-chart-line",
  "title": "선 그래프",
  "summary": "시간이나 연속 구간에 따른 수치 변화 추세를 선과 포인트로 보여주는 차트",
  "kind": "component",
  "category": "data-viz",
  "keywords": ["선그래프", "라인차트", "추세", "시계열", "line", "chart", "data visualization"],
  "useCases": ["일별·주별 트래픽 추이", "주가·환율 변동", "목표 대비 실적 흐름"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-line",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-line\"]) .component-body",
    "parts": {}
  },
  "structure": ["연속된 데이터 포인트를 잇는 SVG 경로", "포인트 마커와 호버 툴팁"],
  "interactions": ["포인트 호버 또는 키보드 이동 시 해당 시점의 날짜와 수치를 툴팁으로 표시"],
  "constraints": [
    "시간 흐름이나 연속적 추세를 보여줄 때 사용하며, 독립된 범주 비교에는 막대 그래프가 적합",
    "여러 계열을 겹칠 때는 색만으로 구분하지 말고 실선·점선 패턴이나 직접 라벨을 병기",
    "서로 다른 단위를 억지로 묶는 이중축(Dual Axis)은 기울기 오독을 유발하므로 지양"
  ]
}
```

## 적용

지표의 상승·하락 방향과 변동 폭을 한눈에 파악해야 하는 시계열 분석 화면에 사용합니다.
