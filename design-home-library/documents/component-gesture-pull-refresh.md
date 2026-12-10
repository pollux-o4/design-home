```json
{
  "schemaVersion": 1,
  "id": "component-gesture-pull-refresh",
  "title": "당겨서 새로고침",
  "summary": "목록을 당겼다 놓아 새로 불러오는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["새로고침", "목록", "로딩", "pull to refresh"],
  "useCases": ["새로고침", "목록"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-pull-refresh",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-pull-refresh\"]) .component-body",
    "parts": {}
  },
  "structure": ["당겨서 새로고침(Pull to Refresh) 체험 샘플"],
  "interactions": ["당기는 만큼 고무줄처럼 늘고 스피너가 회전, 놓으면 새 항목 등장"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
