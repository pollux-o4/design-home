```json
{
  "schemaVersion": 1,
  "id": "component-nav-sticky-header",
  "title": "고정 헤더",
  "summary": "스크롤해도 위에 남아 현재 위치를 알려주는 헤더",
  "kind": "component",
  "category": "navigation",
  "keywords": ["헤더", "스크롤", "고정", "sticky header"],
  "useCases": ["헤더", "스크롤"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/screen-navigation.js",
    "ui-components/js/samples/screen-navigation.js",
    "ui-components/css/controls/screen-navigation.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=nav-sticky-header",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"nav-sticky-header\"]) .component-body",
    "parts": {}
  },
  "structure": ["고정 헤더(Sticky Header) 체험 샘플"],
  "interactions": ["스크롤하면 헤더가 작아지며 그림자와 함께 고정되고 위로 올리면 펼쳐짐"],
  "constraints": [
    "실제 제품의 화면 구조와 접근성 대안(키보드·포커스 복귀)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

스크롤과 화면 이동 중에도 사용자가 위치와 주요 행동을 잃지 않도록 배치합니다.
