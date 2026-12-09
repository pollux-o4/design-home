```json
{
  "schemaVersion": 1,
  "id": "component-gesture-edge-swipe",
  "title": "가장자리 스와이프",
  "summary": "화면 가장자리에서 밀어 뒤로 가는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["뒤로가기", "내비게이션", "가장자리", "edge swipe"],
  "useCases": ["뒤로가기", "내비게이션"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-edge-swipe",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-edge-swipe\"]) .component-body",
    "parts": {}
  },
  "structure": ["가장자리 스와이프(Edge Swipe) 체험 샘플"],
  "interactions": ["왼쪽 끝에서 밀면 상세 화면이 따라오고 이전 화면이 드러남"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
