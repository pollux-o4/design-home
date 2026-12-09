```json
{
  "schemaVersion": 1,
  "id": "component-bias-scarcity",
  "title": "희소성",
  "summary": "얼마 남지 않은 것을 더 가치 있게 느끼는 경향",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["재고", "좌석", "한정", "scarcity"],
  "useCases": ["재고", "좌석"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-scarcity",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-scarcity\"]) .component-body",
    "parts": {}
  },
  "structure": ["희소성(Scarcity) 체험 샘플"],
  "interactions": ["남은 좌석이 숨 쉬듯 강조되고 고르면 줄어든 수량이 표시"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
