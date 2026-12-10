```json
{
  "schemaVersion": 1,
  "id": "component-gesture-drag-drop",
  "title": "드래그",
  "summary": "항목을 끌어 원하는 자리에 놓는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["드래그", "순서", "재정렬", "drag and drop"],
  "useCases": ["드래그", "순서"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-drag-drop",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-drag-drop\"]) .component-body",
    "parts": {}
  },
  "structure": ["드래그(Drag and Drop) 체험 샘플"],
  "interactions": ["끄는 항목이 떠오르고 주변 항목이 FLIP 모션으로 자리를 비킴"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
