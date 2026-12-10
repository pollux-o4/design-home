```json
{
  "schemaVersion": 1,
  "id": "component-bias-social-proof",
  "title": "사회적 증거",
  "summary": "많은 사람이 고른 것을 따라 고르는 경향",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["후기", "참여자", "인기", "social proof"],
  "useCases": ["후기", "참여자"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-social-proof",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-social-proof\"]) .component-body",
    "parts": {}
  },
  "structure": ["사회적 증거(Social Proof) 체험 샘플"],
  "interactions": ["아바타가 차례로 나타나고 참여 인원이 올라가며 참여 시 숫자가 튀어오름"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
