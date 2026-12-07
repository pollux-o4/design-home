```json
{
  "schemaVersion": 1,
  "id": "component-bias-loss-aversion",
  "title": "손실 회피",
  "summary": "얻는 기쁨보다 잃는 아픔을 크게 느끼는 경향",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["손실", "적립금", "마감", "loss aversion"],
  "useCases": ["손실", "적립금"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-loss-aversion",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-loss-aversion\"]) .component-body",
    "parts": {}
  },
  "structure": ["손실 회피(Loss Aversion) 체험 샘플"],
  "interactions": ["실시간 카운트다운과 줄어드는 게이지, 얻는 말·잃는 말 전환"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
