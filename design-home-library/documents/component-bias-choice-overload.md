```json
{
  "schemaVersion": 1,
  "id": "component-bias-choice-overload",
  "title": "선택 과부하",
  "summary": "선택지가 많을수록 고르기 어려워지는 현상",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["선택지", "힉의 법칙", "옵션", "choice overload"],
  "useCases": ["선택지", "힉의 법칙"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-choice-overload",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-choice-overload\"]) .component-body",
    "parts": {}
  },
  "structure": ["선택 과부하(Choice Overload) 체험 샘플"],
  "interactions": ["선택지 수 슬라이더에 따라 격자가 늘고 예상 결정 시간이 변화"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
