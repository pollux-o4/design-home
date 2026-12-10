```json
{
  "schemaVersion": 1,
  "id": "component-gesture-long-press",
  "title": "길게 누르기",
  "summary": "꾹 눌러 숨은 메뉴를 여는 제스처",
  "kind": "component",
  "category": "gestures",
  "keywords": ["길게", "메뉴", "컨텍스트", "long press"],
  "useCases": ["길게", "메뉴"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/gestures.js",
    "ui-components/js/samples/gestures.js",
    "ui-components/css/controls/gestures.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=gesture-long-press",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"gesture-long-press\"]) .component-body",
    "parts": {}
  },
  "structure": ["길게 누르기(Long Press) 체험 샘플"],
  "interactions": ["누르는 동안 원형 게이지가 차고 0.6초 뒤 메뉴가 떠오름"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

제스처에는 항상 눈에 보이는 버튼이나 키보드 대안을 함께 둡니다.
