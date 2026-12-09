```json
{
  "schemaVersion": 1,
  "id": "component-dark-pre-checked",
  "title": "미리 체크된 동의",
  "summary": "선택 동의를 기본값으로 켜 두는 약관 화면",
  "kind": "component",
  "category": "dark-patterns",
  "keywords": ["동의", "약관", "체크박스", "다크패턴", "pre-checked consent"],
  "useCases": ["동의", "약관"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/dark-patterns.js",
    "ui-components/js/samples/dark-patterns.js",
    "ui-components/css/controls/dark-patterns.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=dark-pre-checked",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"dark-pre-checked\"]) .component-body",
    "parts": {}
  },
  "structure": ["미리 체크된 동의(Pre-checked Consent) 다크 패턴과 정직한 설계의 비교 샘플"],
  "interactions": ["상단 토글로 다크 패턴과 정직한 설계를 전환"],
  "constraints": [
    "화면 스타일이 아닌 UX 흐름의 안티패턴",
    "적용 대상은 정직한 설계 쪽이며 다크 패턴은 피해야 할 반례"
  ]
}
```

## 적용

정직한 설계 쪽을 기준으로 삼고, 다크 패턴 쪽은 리뷰에서 걸러낼 반례로 사용합니다.
