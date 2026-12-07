```json
{
  "schemaVersion": 1,
  "id": "component-bias-zeigarnik",
  "title": "자이가르닉 효과",
  "summary": "끝내지 못한 일이 더 오래 기억에 남는 효과",
  "kind": "component",
  "category": "cognitive-biases",
  "keywords": ["진행률", "체크리스트", "온보딩", "zeigarnik effect"],
  "useCases": ["진행률", "체크리스트"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/cognitive-biases.js",
    "ui-components/js/samples/cognitive-biases.js",
    "ui-components/css/controls/cognitive-biases.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bias-zeigarnik",
  "tags": ["feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"bias-zeigarnik\"]) .component-body",
    "parts": {}
  },
  "structure": ["자이가르닉 효과(Zeigarnik Effect) 체험 샘플"],
  "interactions": ["체크할 때마다 진행률이 차고 남은 항목이 흔들리며 주의를 끔"],
  "constraints": [
    "실제 제품의 콘텐츠와 접근성 대안(키보드·버튼)에 맞춰 적용",
    "움직임 줄이기 설정에서는 모션을 생략"
  ]
}
```

## 적용

사용자에게 이득이 되는 방향으로만 활용하고, 속이는 데 쓰면 다크 패턴이 됩니다.
