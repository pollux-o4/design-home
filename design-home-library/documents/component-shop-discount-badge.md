```json
{
  "schemaVersion": 1,
  "id": "component-shop-discount-badge",
  "title": "할인율 배지",
  "summary": "정가 대비 할인 비율을 강조해 가격 혜택을 한눈에 전달하는 배지",
  "kind": "component",
  "category": "commerce",
  "keywords": ["할인율", "배지", "세일", "프로모션", "discount", "badge"],
  "useCases": ["상품 목록 카드", "장바구니 가격 요약", "프로모션 배너"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-discount-badge",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-discount-badge\"]) .component-body",
    "parts": {}
  },
  "structure": ["할인율(%) 또는 할인 금액을 담은 고대비 배지", "함께 배치되는 판매가"],
  "interactions": ["쿠폰 적용이나 등급 할인 반영 시 할인율 수치가 동적으로 재계산"],
  "constraints": [
    "표시된 할인율은 취소선 가격과 실제 결제 가능 가격을 기준으로 정확히 산출되어야 하며, 최대 할인율만 크게 적고 적용 조건을 숨기면 오인 소지가 큼",
    "배지 색상은 경고·오류 색상과 혼동되지 않도록 브랜드 강조색이나 프로모션 전용 토큰을 사용",
    "할인율이 5% 미만처럼 체감 효과가 낮은 경우에는 배지 남발을 피하고 다른 혜택을 강조"
  ]
}
```

## 적용

탐색 목록에서 할인 상품을 빠르게 스캔할 수 있도록 가격 바로 옆이나 썸네일 모서리에 배치합니다. 최종 결제 조건(예: 카드 즉시할인 포함 여부)이 다를 때는 배지 주변에 기준을 명시합니다.
