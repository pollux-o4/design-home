```json
{
  "schemaVersion": 1,
  "id": "component-motion-scale-in",
  "title": "확대하며 나타나기",
  "summary": "요소가 화면에 들어올 때 작게 시작해 제 크기로 커지며 나타나는 스크롤 등장 효과",
  "kind": "component",
  "category": "motion",
  "keywords": ["스케일 인", "등장", "스크롤 효과", "확대", "scale in", "reveal", "scroll"],
  "useCases": [
    "랜딩 페이지 섹션의 카드 등장",
    "대시보드 위젯이 처음 나타날 때",
    "갤러리 이미지의 순차 등장"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/motion-expressive.js",
    "ui-components/js/samples/motion-expressive.js",
    "ui-components/css/controls/motion-expressive.css",
    "ui-components/js/samples/scroll-effects.js"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=motion-scale-in",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"motion-scale-in\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "스크롤 영역 안의 카드 목록",
    "하나의 관찰자로 모든 카드의 진입을 감지하는 스크롤 엔진"
  ],
  "interactions": [
    "카드가 화면에 들어오면 한 번 확대하며 나타남",
    "이미 본 카드는 다시 스크롤해도 반복하지 않음"
  ],
  "constraints": [
    "처음부터 보이는 영역의 요소는 숨기지 않음",
    "확대 폭은 작게(0.9→1) 유지해 내용이 튀지 않게 함",
    "움직임 줄이기 설정에서는 바로 보여줌"
  ]
}
```

## 적용

등장 효과는 내용을 읽기 시작하는 순서를 만들어 줍니다. 한 화면에 한 가지 효과만 쓰고, 이미 읽은 내용이 다시 움직이지 않게 합니다.
