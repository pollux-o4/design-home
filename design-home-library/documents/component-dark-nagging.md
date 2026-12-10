```json
{
  "schemaVersion": 1,
  "id": "component-dark-nagging",
  "title": "끝없는 권유",
  "summary": "거절해도 같은 요청을 반복하는 흐름",
  "kind": "component",
  "category": "dark-patterns",
  "keywords": ["권유", "알림", "반복", "다크패턴", "nagging"],
  "useCases": ["권유", "알림"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/dark-patterns.js",
    "ui-components/js/samples/dark-patterns.js",
    "ui-components/css/controls/dark-patterns.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=dark-nagging",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"dark-nagging\"]) .component-body",
    "parts": {}
  },
  "structure": ["끝없는 권유(Nagging) 다크 패턴과 정직한 설계의 비교 샘플"],
  "interactions": ["상단 토글로 다크 패턴과 정직한 설계를 전환"],
  "constraints": [
    "화면 스타일이 아닌 UX 흐름의 안티패턴",
    "적용 대상은 정직한 설계 쪽이며 다크 패턴은 피해야 할 반례"
  ]
}
```

## 적용

정직한 설계 쪽을 기준으로 삼고, 다크 패턴 쪽은 리뷰에서 걸러낼 반례로 사용합니다.
