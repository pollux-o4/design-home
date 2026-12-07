```json
{
  "schemaVersion": 1,
  "id": "component-bias-anchoring",
  "title": "앵커링",
  "summary": "처음 본 가격이 기준이 되어 할인가를 싸게 느끼게 하는 효과",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["가격", "할인", "기준가", "anchoring"],
  "useCases": ["가격", "할인"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-anchoring",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-anchoring\"]) .component-body",
    "parts": {}
  },
  "structure": ["앵커링(Anchoring) 체험 샘플"],
  "interactions": ["할인가 보기로 기준가에 취소선이 그어지고 가격이 줄어드는 애니메이션"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
