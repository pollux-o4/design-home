```json
{
  "schemaVersion": 1,
  "id": "component-chart-progress-ring",
  "title": "진행 링",
  "summary": "목표 대비 완료 비율을 원형 링의 채움 길이와 중앙 퍼센트로 보여주는 진행률 표시",
  "kind": "component",
  "category": "data-viz",
  "keywords": [
    "진행링",
    "원형진행바",
    "달성률",
    "퍼센트",
    "progress",
    "ring",
    "data visualization"
  ],
  "useCases": ["온보딩·프로필 완성도", "일일 운동·학습 목표 달성률", "파일 업로드·작업 진행률"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-progress-ring",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-progress-ring\"]) .component-body",
    "parts": {}
  },
  "structure": ["배경 원형 트랙과 진행률 호(stroke-dashoffset)", "중앙 완료율(%) 또는 분수 텍스트"],
  "interactions": ["진행률이 변할 때 링이 시계 방향으로 채워지며 중앙 수치가 갱신"],
  "constraints": [
    "원형 링만으로는 정확한 비율을 가늠하기 어려우므로 중앙에 반드시 숫자(예: 75%)나 텍스트 요약을 표기",
    "100%를 초과할 수 있는 지표라면 초과 상태를 별도 색상과 라벨로 구분",
    "스크린 리더가 진행률을 읽을 수 있도록 role=\"progressbar\"와 aria-valuenow를 제공"
  ]
}
```

## 적용

카드나 위젯 안에서 단일 목표의 달성 정도를 컴팩트하게 보여줄 때 사용합니다.
