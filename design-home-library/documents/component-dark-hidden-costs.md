```json
{
  "schemaVersion": 1,
  "id": "component-dark-hidden-costs",
  "title": "숨은 비용",
  "summary": "결제 직전에야 수수료가 드러나는 가격 표시",
  "kind": "component",
  "category": "dark-patterns",
  "keywords": ["수수료", "가격", "결제", "다크패턴", "hidden costs"],
  "useCases": ["수수료", "가격"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/dark-patterns.js",
    "ui-components/js/samples/dark-patterns.js",
    "ui-components/css/controls/dark-patterns.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=dark-hidden-costs",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"dark-hidden-costs\"]) .component-body",
    "parts": {}
  },
  "structure": ["숨은 비용(Hidden Costs) 다크 패턴과 정직한 설계의 비교 샘플"],
  "interactions": ["상단 토글로 다크 패턴과 정직한 설계를 전환"],
  "constraints": [
    "화면 스타일이 아닌 UX 흐름의 안티패턴",
    "적용 대상은 정직한 설계 쪽이며 다크 패턴은 피해야 할 반례"
  ]
}
```

## 적용

정직한 설계 쪽을 기준으로 삼고, 다크 패턴 쪽은 리뷰에서 걸러낼 반례로 사용합니다.
