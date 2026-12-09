```json
{
  "schemaVersion": 1,
  "id": "component-bias-default-effect",
  "title": "기본값 효과",
  "summary": "미리 골라 둔 선택지를 그대로 따르는 경향",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["기본값", "추천", "요금제", "default effect"],
  "useCases": ["기본값", "추천"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-default-effect",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-default-effect\"]) .component-body",
    "parts": {}
  },
  "structure": ["기본값 효과(Default Effect) 체험 샘플"],
  "interactions": ["추천 플랜이 미리 선택되고 다음을 누르면 선택이 강조"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
