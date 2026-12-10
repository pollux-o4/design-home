```json
{
  "schemaVersion": 1,
  "id": "component-shop-coupon",
  "title": "쿠폰 받기",
  "summary": "상품 상세나 장바구니에서 할인 쿠폰을 즉시 발급받고 적용 상태를 확인하는 컨트롤",
  "kind": "component",
  "category": "commerce",
  "keywords": ["쿠폰", "할인", "발급", "다운로드", "coupon", "discount"],
  "useCases": ["상품 상세 쿠폰 다운로드", "장바구니 추가 할인 적용", "회원 등급별 혜택 발급"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-coupon",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-coupon\"]) .component-body",
    "parts": {}
  },
  "structure": ["쿠폰 금액·조건 요약 영역", "발급 전/발급 완료 상태를 나타내는 액션 버튼"],
  "interactions": [
    "클릭 시 쿠폰이 발급되며 버튼이 '발급 완료' 상태로 전환",
    "이미 받은 쿠폰은 재클릭 방지 또는 적용 안내 표시"
  ],
  "constraints": [
    "최소 주문 금액·최대 할인 한도·유효기간 등 핵심 사용 조건을 숨기지 않고 쿠폰 카드 안에 함께 표기",
    "발급 후 결제 단계에서 자동 적용되지 않는다면 '결제 시 선택 적용' 등 사용 경로를 명확히 안내",
    "선착순 수량 제한 쿠폰은 실제 잔여 수량 근거가 있을 때만 수량을 표시"
  ]
}
```

## 적용

사용자가 별도 이벤트 페이지로 이동하지 않고도 구매 맥락 안에서 바로 혜택을 챙길 수 있도록 상품 가격 아래에 배치합니다.
