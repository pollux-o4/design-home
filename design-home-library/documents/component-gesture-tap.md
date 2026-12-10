```json
{
  "schemaVersion": 1,
  "id": "component-gesture-tap",
  "title": "탭",
  "summary": "한 번 짧게 눌러 선택하는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["탭", "클릭", "버튼", "tap"],
  "useCases": ["탭", "클릭"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-tap",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-tap\"]) .component-body",
    "parts": {}
  },
  "structure": ["탭(Tap) 체험 샘플"],
  "interactions": ["누른 자리에서 물결이 퍼지는 탭 피드백"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
