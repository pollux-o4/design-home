```json
{
  "schemaVersion": 1,
  "id": "component-gesture-swipe",
  "title": "스와이프",
  "summary": "옆으로 밀어 다음 항목으로 넘기는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["캐러셀", "카드", "넘기기", "swipe"],
  "useCases": ["캐러셀", "카드"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-swipe",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-swipe\"]) .component-body",
    "parts": {}
  },
  "structure": ["스와이프(Swipe) 체험 샘플"],
  "interactions": ["끌어서 카드를 넘기고 놓으면 스냅, 인디케이터가 늘어남"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
