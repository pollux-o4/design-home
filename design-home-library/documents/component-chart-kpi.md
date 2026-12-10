```json
{
  "schemaVersion": 1,
  "id": "component-chart-kpi",
  "title": "KPI 카드",
  "summary": "핵심 지표의 현재 값, 전기 대비 증감률, 미니 추세를 한 카드에 모은 요약 모듈",
  "kind": "component",
  "category": "data-viz",
  "keywords": ["KPI", "지표", "대시보드", "요약카드", "증감", "kpi", "card", "data visualization"],
  "useCases": ["관리자 대시보드 최상단", "일일 매출·방문자 요약", "서비스 상태 모니터링"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-kpi",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-kpi\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "지표 이름",
    "큰 고정폭 숫자(tabular-nums)",
    "전기 대비 증감 배지(▲/▼ %)와 선택적 스파크라인"
  ],
  "interactions": ["기간 필터 변경 시 수치와 증감률이 함께 갱신"],
  "constraints": [
    "숫자만 크게 두지 말고 '전주 대비 +12.4%'처럼 비교 기준 기간을 반드시 병기해 해석 오류를 방지",
    "상승·하락을 초록·빨강 색으로만 구분하지 말고 ▲/▼ 아이콘과 +/- 부호를 함께 표기",
    "한 카드에 보조 지표를 2개 이상 넣지 않아 시선 분산을 막음"
  ]
}
```

## 적용

대시보드 첫 화면에서 의사결정자가 3초 안에 현재 상태와 변화 방향을 파악할 수 있도록 최상단 그리드에 배치합니다.
