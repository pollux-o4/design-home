```json
{
  "schemaVersion": 1,
  "id": "component-gesture-pinch",
  "title": "핀치",
  "summary": "두 손가락을 벌리거나 모아 확대·축소하는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["확대", "축소", "지도", "pinch to zoom"],
  "useCases": ["확대", "축소"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-pinch",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-pinch\"]) .component-body",
    "parts": {}
  },
  "structure": ["핀치(Pinch to Zoom) 체험 샘플"],
  "interactions": ["두 손가락·Ctrl+휠·버튼으로 지도를 부드럽게 확대·축소"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
