```json
{
  "schemaVersion": 1,
  "id": "component-gesture-double-tap",
  "title": "두 번 탭",
  "summary": "빠르게 두 번 눌러 좋아요 등 빠른 행동을 하는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["좋아요", "더블탭", "하트", "double tap"],
  "useCases": ["좋아요", "더블탭"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-double-tap",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-double-tap\"]) .component-body",
    "parts": {}
  },
  "structure": ["두 번 탭(Double Tap) 체험 샘플"],
  "interactions": ["두 번 누르면 하트가 커졌다 사라지며 좋아요 수 증가"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
