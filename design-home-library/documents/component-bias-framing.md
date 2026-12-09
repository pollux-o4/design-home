```json
{
  "schemaVersion": 1,
  "id": "component-bias-framing",
  "title": "프레이밍",
  "summary": "같은 사실도 말하는 틀에 따라 다르게 받아들이는 효과",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["프레임", "문구", "만족도", "framing effect"],
  "useCases": ["프레임", "문구"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-framing",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-framing\"]) .component-body",
    "parts": {}
  },
  "structure": ["프레이밍(Framing Effect) 체험 샘플"],
  "interactions": ["틀 바꾸기로 카드가 뒤집히며 80% 만족과 20% 불만족이 전환"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
