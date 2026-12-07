```json
{
  "schemaVersion": 1,
  "id": "component-rate-half-star",
  "title": "반 별점",
  "summary": "0.5점 단위로 세밀한 평점을 표시하거나 입력하는 별점 컨트롤",
  "kind": "component",
  "category": "ratings",
  "keywords": ["반별점", "별점", "평점", "소수점", "half-star", "rating"],
  "useCases": ["평균 평점 시각화", "영화·도서·음식점 정밀 평가"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-half-star",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-half-star\"]) .component-body",
    "parts": {}
  },
  "structure": ["좌우 절반 영역이 구분된 5개의 별 아이콘과 0.5 단위 점수 표시"],
  "interactions": ["별의 왼쪽/오른쪽 절반 위치에 따라 0.5점 단위로 호버 및 선택"],
  "constraints": [
    "반 별점은 주로 여러 리뷰의 평균값을 시각적으로 표시할 때 사용",
    "직접 입력에 쓸 때는 터치 오작동이 잦으므로 좌우 히트 영역을 충분히 넓히거나 1~5 정수 별점을 우선 고려",
    "숫자 평점(예: 4.5)을 함께 표기해 시각적 오독을 방지"
  ]
}
```

## 적용

여러 사용자의 평점을 집계한 평균 점수(예: 4.3 → 4.5)를 직관적으로 보여주거나, 미식·콘텐츠 평론처럼 0.5점 단위 구분이 의미 있는 도메인에 사용합니다. 모바일 입력 폼에서는 정밀 터치가 어려우므로 읽기 전용 표시용으로 쓰는 편이 안전합니다.
