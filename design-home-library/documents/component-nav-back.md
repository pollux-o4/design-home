```json
{
  "schemaVersion": 1,
  "id": "component-nav-back",
  "title": "뒤로 가기",
  "summary": "들어온 길을 따라 이전 화면으로 돌아가는 이동",
  "kind": "component",
  "category": "navigation",
  "keywords": ["뒤로가기", "내비게이션", "화면 전환", "back navigation"],
  "useCases": ["뒤로가기", "내비게이션"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/screen-navigation.js",
    "ui-components/js/samples/screen-navigation.js",
    "ui-components/css/controls/screen-navigation.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=nav-back",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"nav-back\"]) .component-body",
    "parts": {}
  },
  "structure": ["뒤로 가기(Back Navigation) 체험 샘플"],
  "interactions": [
    "상세 화면이 오른쪽에서 밀려 들어오고 뒤로 버튼·Esc·가장자리 스와이프로 되돌아감"
  ],
  "constraints": [
    "실제 제품의 화면 구조와 접근성 대안(키보드·포커스 복귀)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

스크롤과 화면 이동 중에도 사용자가 위치와 주요 행동을 잃지 않도록 배치합니다.
