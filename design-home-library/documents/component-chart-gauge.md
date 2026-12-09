```json
{
  "schemaVersion": 1,
  "id": "component-chart-gauge",
  "title": "게이지 차트",
  "summary": "최소·최대 범위 안에서 현재 값이 어느 구간에 있는지 반원 눈금으로 보여주는 계기판",
  "kind": "component",
  "category": "data-viz",
  "keywords": ["게이지", "계기판", "목표달성", "임계치", "gauge", "chart", "data visualization"],
  "useCases": ["서버 CPU·메모리 사용률", "목표 달성률 계기판", "신용·위험도 점수"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-gauge",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-gauge\"]) .component-body",
    "parts": {}
  },
  "structure": ["반원형 트랙과 구간 표시", "현재 값을 가리키는 바늘/채움 호와 중앙 수치"],
  "interactions": ["값이 바뀔 때 채움 호 또는 바늘이 목표 각도까지 부드럽게 이동"],
  "constraints": [
    "상한선이 명확한 단일 지표(예: 0~100%)에만 사용하며, 여러 지표를 비교할 때는 막대 그래프가 훨씬 공간 효율적임",
    "안전·주의·위험 구간을 색으로만 나누지 말고 '정상', '주의' 같은 텍스트 상태 라벨을 함께 표기",
    "최소값(0)과 최대값(100) 눈금을 명시해 현재 위치의 맥락을 바로 읽을 수 있게 함"
  ]
}
```

## 적용

단일 핵심 지표가 정상 범위 안에 있는지, 임계치에 근접했는지 즉각 판별해야 하는 모니터링 화면에 사용합니다.
