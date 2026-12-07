```json
{
  "schemaVersion": 1,
  "id": "component-shop-free-shipping",
  "title": "무료배송 바",
  "summary": "무료배송 기준 금액까지 남은 금액을 진행 막대로 보여주는 장바구니 피드백",
  "kind": "component",
  "category": "commerce",
  "keywords": ["무료배송", "배송비", "진행바", "장바구니", "free-shipping", "threshold"],
  "useCases": ["장바구니 상단 배송비 안내", "미니 카트 드로어", "추가 상품 추천 섹션 상단"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-free-shipping",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-free-shipping\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "남은 금액 안내 문구(예: '8,000원 더 담으면 무료배송')",
    "달성 비율을 채우는 진행 막대"
  ],
  "interactions": [
    "장바구니 금액 증감에 따라 진행 막대가 채워지며, 기준 달성 시 완료 메시지로 전환"
  ],
  "constraints": [
    "무료배송 기준 금액은 쿠폰·적립금 적용 전후 중 어느 금액 기준인지 명확히 안내해 결제 단계에서의 혼선을 방지",
    "도서산간 추가 배송비나 묶음배송 불가 상품 등 예외 조건이 있다면 함께 고지",
    "이미 기준을 달성했을 때는 과도한 추가 구매 유도 대신 '무료배송 적용됨' 상태를 명확히 피드백"
  ]
}
```

## 적용

장바구니나 미니 카트 상단에 배치해 사용자가 배송비 절약까지 얼마나 남았는지 한눈에 파악하고 합리적으로 수량을 조절할 수 있게 돕습니다.
