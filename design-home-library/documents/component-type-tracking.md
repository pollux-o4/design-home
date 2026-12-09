```json
{
  "schemaVersion": 1,
  "id": "component-type-tracking",
  "title": "자간과 대문자 (Tracking)",
  "summary": "대문자 라벨에는 자간을 넓히고 큰 제목에는 자간을 좁혀 글자 사이 밀도를 고르게 맞추는 기법",
  "kind": "component",
  "category": "typography",
  "keywords": ["자간", "대문자", "트래킹", "letter-spacing", "tracking", "uppercase", "typography"],
  "useCases": [
    "영문 대문자 배지·카테고리 라벨",
    "대형 히어로 제목의 밀도 보정",
    "표 헤더 및 메타 정보"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-tracking",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-tracking\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "letter-spacing(em) 조절 컨트롤",
    "작은 대문자 라벨(uppercase)과 대형 제목 비교 영역",
    "적용 전후 간격 차이 표시"
  ],
  "interactions": ["자간 값을 조절하며 대문자 라벨의 판독성과 큰 제목의 응집력을 확인"],
  "constraints": [
    "작은 영문 대문자(uppercase)에는 +0.05em~+0.1em의 양수 자간을 주어 글자가 뭉쳐 보이지 않게 함",
    "큰 디스플레이 제목은 기본 자간이 넓어 보이므로 -0.02em~-0.04em 정도로 살짝 조여 덩어리감을 살림",
    "소문자 본문이나 한글 본문에는 인위적인 자간 조정을 최소화해 기본 커닝과 리듬을 해치지 않음"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing",
    "https://www.w3.org/TR/css-text-3/#letter-spacing-property"
  ]
}
```

## 적용

대문자는 높이가 일정하고 곡선이 적어 기본 자간 그대로 두면 답답해 보이므로, 작은 라벨이나 버튼의 대문자 텍스트에는 반드시 자간을 넓혀줍니다.
