```json
{
  "schemaVersion": 1,
  "id": "component-rate-badge",
  "title": "평점 배지",
  "summary": "상품 카드나 목록 위에 평균 평점을 간결하게 표시하는 소형 배지",
  "kind": "component",
  "category": "ratings",
  "keywords": ["배지", "평점", "카드", "요약", "badge", "rating"],
  "useCases": ["커머스 상품 카드", "숙소·맛집 리스트 썸네일", "콘텐츠 탐색 카드"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-badge",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-badge\"]) .component-body",
    "parts": {}
  },
  "structure": ["별 아이콘, 소수점 첫째 자리 평점(예: 4.8), 리뷰 건수를 담은 컴팩트 배지"],
  "interactions": ["평점 갱신 시 숫자가 부드럽게 카운트업되며 업데이트"],
  "constraints": [
    "상품 카드 위에서는 공간을 최소화하기 위해 별 1개 + 숫자 + 리뷰 수(예: ★ 4.8 (128)) 형태를 권장",
    "배경 이미지 위에 올릴 때는 반투명 배경이나 충분한 대비를 확보해 가독성을 유지",
    "카운트업 애니메이션은 상태 변화가 일어날 때만 짧게 실행해 목록 탐색을 방해하지 않음"
  ]
}
```

## 적용

검색 결과나 추천 피드의 카드 UI에서 사용자가 여러 항목을 빠르게 비교할 수 있도록 돕는 요약 지표로 사용합니다.
