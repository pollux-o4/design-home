```json
{
  "schemaVersion": 1,
  "id": "component-rate-tags",
  "title": "평가 태그",
  "summary": "별점 선택 후 맥락에 맞는 키워드 칩을 추가로 고르는 다중 선택 평가",
  "kind": "component",
  "category": "ratings",
  "keywords": ["태그", "칩", "키워드", "리뷰", "후기", "tags", "rating"],
  "useCases": ["배달·택시 이용 후기", "상품 장점·아쉬운 점 빠른 선택", "모바일 간편 리뷰"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-tags",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-tags\"]) .component-body",
    "parts": {}
  },
  "structure": ["상단 별점 입력", "별점 선택 시 아래에 펼쳐지는 키워드 칩 목록"],
  "interactions": [
    "별점을 고르면 해당 점수대에 맞는 태그 칩이 나타남",
    "칩을 클릭해 여러 개를 토글 선택"
  ],
  "constraints": [
    "별점을 고르기 전부터 태그를 모두 펼쳐두면 화면이 복잡해지므로 단계적 공개(Progressive Disclosure)를 적용",
    "선택한 별점(예: 1~2점 vs 4~5점)에 따라 긍정/개선 태그 구성을 달리해 맥락에 맞는 응답을 유도",
    "태그는 6~8개 이내로 제한해 한눈에 스캔 가능하게 유지"
  ]
}
```

## 적용

서술형 리뷰 작성을 부담스러워하는 모바일 사용자로부터 구조화된 정성 데이터를 수집할 때 사용합니다. 별점 입력 직후 자연스럽게 태그 선택으로 이어지면 리뷰 작성 완료율이 크게 올라갑니다.
