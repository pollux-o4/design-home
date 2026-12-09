```json
{
  "schemaVersion": 1,
  "id": "component-gesture-swipe-delete",
  "title": "밀어서 삭제",
  "summary": "항목을 밀어 삭제 버튼을 드러내는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["삭제", "리스트", "밀기", "swipe to delete"],
  "useCases": ["삭제", "리스트"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-swipe-delete",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-swipe-delete\"]) .component-body",
    "parts": {}
  },
  "structure": ["밀어서 삭제(Swipe to Delete) 체험 샘플"],
  "interactions": ["왼쪽으로 밀면 삭제 버튼이 드러나고 멀리 밀면 행이 접히며 삭제"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
