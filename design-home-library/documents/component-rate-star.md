```json
{
  "schemaVersion": 1,
  "id": "component-rate-star",
  "title": "별점",
  "summary": "1~5점 정수 단위로 만족도를 입력받는 기본 평점 컨트롤",
  "kind": "component",
  "category": "ratings",
  "keywords": ["별점", "평점", "리뷰", "후기", "star", "rating"],
  "useCases": ["상품 리뷰 작성", "콘텐츠 만족도 평가", "주문·배달 후기"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-star",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-star\"]) .component-body",
    "parts": {}
  },
  "structure": ["5개의 별 아이콘 버튼과 현재 선택 점수를 나타내는 라벨"],
  "interactions": ["호버 시 해당 별까지 미리보기 강조", "클릭 또는 키보드 방향키로 1~5점 선택"],
  "constraints": [
    "입력용 별점은 1~5 정수 단위가 기본이며 반 별점 입력은 조작 피로를 높임",
    "선택 전 기본값을 미리 채워두면 무의식적 5점 편향이 발생하므로 미선택 상태로 시작",
    "아이콘만 두지 말고 '만족', '보통' 등 점수 의미를 텍스트나 aria-label로 병기"
  ]
}
```

## 적용

상품 리뷰나 서비스 이용 후기처럼 가장 보편적인 5점 척도 입력에 사용합니다. 터치 영역은 최소 44px 이상을 확보하고, 모바일에서는 호버가 없으므로 탭 즉시 선택 상태와 점수 라벨이 명확히 바뀌어야 합니다.
