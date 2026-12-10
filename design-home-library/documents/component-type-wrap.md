```json
{
  "schemaVersion": 1,
  "id": "component-type-wrap",
  "title": "텍스트 줄바꿈 균형 (text-wrap)",
  "summary": "text-wrap: balance로 제목의 줄 길이를 고르게 맞추고, pretty로 본문 마지막 줄의 외톨이 단어를 줄이는 기법",
  "kind": "component",
  "category": "typography",
  "keywords": [
    "줄바꿈 균형",
    "외톨이 단어",
    "text-wrap",
    "balance",
    "pretty",
    "orphan",
    "typography"
  ],
  "useCases": [
    "히어로 섹션·카드 제목의 두 줄 균형",
    "모달·빈 상태 안내 문구",
    "긴 본문 단락의 끝줄 정리"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-wrap",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-wrap\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "text-wrap 모드 선택(wrap, balance, pretty)",
    "제목 영역과 본문 영역이 분리된 미리보기",
    "줄별 글자 수 균형과 마지막 줄 상태 비교"
  ],
  "interactions": ["모드를 전환하며 제목의 균형감과 본문 마지막 줄의 단어 배치 변화를 확인"],
  "constraints": [
    "text-wrap: balance는 연산 비용이 있으므로 4~6줄 이하의 짧은 제목·부제에만 적용",
    "긴 본문 단락에는 마지막 줄에 한 단어만 남는 현상을 막아주는 text-wrap: pretty를 사용",
    "지원하지 않는 구형 브라우저에서도 기본 wrap으로 안전하게 폴백되므로 점진적 향상으로 적용"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap",
    "https://www.w3.org/TR/css-text-4/#text-wrap-property"
  ]
}
```

## 적용

수동 `<br>` 태그로 줄바꿈을 강제하면 화면 너비가 달라질 때 어색해지므로, 제목에는 `text-wrap: balance`를, 본문에는 `text-wrap: pretty`를 선언해 자동으로 균형을 맞춥니다.
