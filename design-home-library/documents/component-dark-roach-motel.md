```json
{
  "schemaVersion": 1,
  "id": "component-dark-roach-motel",
  "title": "숨은 해지",
  "summary": "가입은 쉽고 해지 경로는 깊이 숨기는 흐름",
  "kind": "component",
  "category": "dark-patterns",
  "keywords": ["해지", "구독", "탈퇴", "다크패턴", "roach motel"],
  "useCases": ["해지", "구독"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/dark-patterns.js",
    "ui-components/js/samples/dark-patterns.js",
    "ui-components/css/controls/dark-patterns.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=dark-roach-motel",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"dark-roach-motel\"]) .component-body",
    "parts": {}
  },
  "structure": ["숨은 해지(Roach Motel) 다크 패턴과 정직한 설계의 비교 샘플"],
  "interactions": ["상단 토글로 다크 패턴과 정직한 설계를 전환"],
  "constraints": [
    "화면 스타일이 아닌 UX 흐름의 안티패턴",
    "적용 대상은 정직한 설계 쪽이며 다크 패턴은 피해야 할 반례"
  ]
}
```

## 적용

정직한 설계 쪽을 기준으로 삼고, 다크 패턴 쪽은 리뷰에서 걸러낼 반례로 사용합니다.
