```json
{
  "schemaVersion": 1,
  "id": "component-type-line-height",
  "title": "행간 (Line Height)",
  "summary": "글자 크기와 역할에 맞춰 줄 사이 간격을 조절해 겹침과 흩어짐을 막는 수직 리듬 기준",
  "kind": "component",
  "category": "typography",
  "keywords": ["행간", "줄간격", "수직 리듬", "line-height", "leading", "typography"],
  "useCases": [
    "긴 본문 아티클 가독성 개선",
    "큰 제목(Display)의 뭉침 방지",
    "좁은 카드 내 다중 줄 텍스트"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-line-height",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-line-height\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "제목과 본문의 line-height를 각각 조절하는 컨트롤",
    "단위 없는 비율(1.1~1.8) 표시",
    "제목·본문이 함께 배치된 미리보기 영역"
  ],
  "interactions": ["행간 값을 바꾸며 큰 제목의 촘촘함과 본문의 숨통 트임을 비교"],
  "constraints": [
    "line-height에는 px 대신 단위 없는 숫자(예: 1.5)를 사용해 글자 크기 변화에 비례하게 만듦",
    "본문은 1.5~1.7, 큰 제목은 1.1~1.25처럼 글자가 커질수록 행간 비율을 줄여 덩어리감을 유지",
    "한글은 영문보다 네모틀 밀도가 높아 같은 크기에서도 본문 행간을 1.55 이상으로 넉넉히 두는 편이 안정적"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/line-height",
    "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html"
  ]
}
```

## 적용

본문에 너무 좁은 행간을 쓰면 윗줄과 아랫줄이 엉켜 보이고, 반대로 제목에 본문용 행간을 쓰면 한 문장이 두 동강 나 보이므로 역할에 맞게 분리합니다.
