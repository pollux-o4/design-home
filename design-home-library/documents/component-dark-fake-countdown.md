```json
{
  "schemaVersion": 1,
  "id": "component-dark-fake-countdown",
  "title": "가짜 마감 시계",
  "summary": "실제 마감 없이 반복되는 카운트다운",
  "kind": "component",
  "category": "dark-patterns",
  "keywords": ["카운트다운", "마감", "타이머", "다크패턴", "fake countdown"],
  "useCases": ["카운트다운", "마감"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/dark-patterns.js",
    "ui-components/js/samples/dark-patterns.js",
    "ui-components/css/controls/dark-patterns.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=dark-fake-countdown",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"dark-fake-countdown\"]) .component-body",
    "parts": {}
  },
  "structure": ["가짜 마감 시계(Fake Countdown) 다크 패턴과 정직한 설계의 비교 샘플"],
  "interactions": ["상단 토글로 다크 패턴과 정직한 설계를 전환"],
  "constraints": [
    "화면 스타일이 아닌 UX 흐름의 안티패턴",
    "적용 대상은 정직한 설계 쪽이며 다크 패턴은 피해야 할 반례"
  ]
}
```

## 적용

정직한 설계 쪽을 기준으로 삼고, 다크 패턴 쪽은 리뷰에서 걸러낼 반례로 사용합니다.
