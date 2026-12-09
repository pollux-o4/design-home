```json
{
  "schemaVersion": 1,
  "id": "component-type-pairing",
  "title": "서체 페어링",
  "summary": "제목과 본문에 서로 다른 성격의 시스템 서체를 조합해 대비와 조화를 만드는 방법",
  "kind": "component",
  "category": "typography",
  "keywords": [
    "서체 조합",
    "폰트 페어링",
    "세리프",
    "산세리프",
    "모노스페이스",
    "font pairing",
    "serif",
    "sans-serif",
    "typography"
  ],
  "useCases": [
    "에디토리얼·매거진 스타일 레이아웃",
    "개발자 문서의 본문과 코드 블록",
    "브랜드 개성을 살린 랜딩 페이지"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-pairing",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-pairing\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "페어링 프리셋 선택 버튼(Serif+Sans, Sans+Mono, 단일 Sans 등)",
    "제목·본문·코드/메타 영역이 포함된 샘플 카드",
    "적용된 시스템 폰트 스택 표시"
  ],
  "interactions": ["프리셋을 전환하며 서체 조합에 따라 달라지는 문서의 인상과 가독성을 비교"],
  "constraints": [
    "한 화면에서 서체 계열은 최대 2개(예: 제목 Serif + 본문 Sans, 또는 본문 Sans + 수치 Mono)로 제한",
    "비슷한 인상의 서체 두 개를 섞지 말고 구조가 뚜렷하게 다른 계열을 짝지어 대비를 만듦",
    "외부 웹폰트 없이 시스템 스택(ui-serif, system-ui, ui-monospace)만으로도 충분한 대비를 낼 수 있음"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/font-family",
    "https://www.w3.org/TR/css-fonts-4/#generic-font-families"
  ]
}
```

## 적용

제목에 세리프를 쓰고 본문에 산세리프를 쓰거나, UI 본문에 산세리프를 쓰고 수치·코드에 모노스페이스를 짝지어 역할 차이를 직관적으로 드러냅니다.
