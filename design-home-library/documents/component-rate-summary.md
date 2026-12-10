```json
{
  "schemaVersion": 1,
  "id": "component-rate-summary",
  "title": "평점 요약",
  "summary": "평균 평점과 별점별 분포 막대를 함께 보여주는 리뷰 요약 카드",
  "kind": "component",
  "category": "ratings",
  "keywords": ["요약", "분포", "통계", "평균", "리뷰", "summary", "rating"],
  "useCases": ["상품 상세 리뷰 상단", "앱 스토어 평점 섹션", "숙박·맛집 리뷰 요약"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-summary",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-summary\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "평균 평점·총 리뷰 수 영역",
    "5점~1점 각 등급의 비율을 나타내는 수평 분포 막대 목록"
  ],
  "interactions": ["새 리뷰가 추가되면 평균 점수와 각 등급 분포 막대가 부드럽게 재계산"],
  "constraints": [
    "평균 숫자만 보여주면 양극화된 평가(5점과 1점이 반반인 경우)를 숨기므로 반드시 분포 막대를 함께 제공",
    "총 리뷰 수가 적을 때는(예: 5건 미만) 표본이 작음을 알 수 있도록 건수를 명확히 병기",
    "분포 막대의 수치와 비율이 스크린 리더에서도 읽히도록 텍스트 대안을 제공"
  ]
}
```

## 적용

구매·설치·예약 결정을 돕는 리뷰 섹션 최상단에 배치합니다. 사용자는 평균 점수뿐 아니라 1~2점 비율과 최신 리뷰 경향을 함께 보고 신뢰도를 판단하므로, 분포 막대는 필수 정보입니다.
