```json
{
  "schemaVersion": 1,
  "id": "component-nav-fab",
  "title": "플로팅 버튼",
  "summary": "가장 중요한 행동을 화면 위에 띄워 두는 버튼",
  "kind": "component",
  "category": "navigation",
  "keywords": ["플로팅", "FAB", "주요 행동", "floating action button"],
  "useCases": ["플로팅", "FAB"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/screen-navigation.js",
    "ui-components/js/samples/screen-navigation.js",
    "ui-components/css/controls/screen-navigation.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=nav-fab",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"nav-fab\"]) .component-body",
    "parts": {}
  },
  "structure": ["플로팅 버튼(Floating Action Button) 체험 샘플"],
  "interactions": ["누르면 아이콘이 회전하며 관련 행동이 차례로 떠오르고, 아래로 스크롤하면 숨음"],
  "constraints": [
    "실제 제품의 화면 구조와 접근성 대안(키보드·포커스 복귀)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

스크롤과 화면 이동 중에도 사용자가 위치와 주요 행동을 잃지 않도록 배치합니다.
