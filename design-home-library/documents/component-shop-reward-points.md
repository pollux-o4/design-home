```json
{
  "schemaVersion": 1,
  "id": "component-shop-reward-points",
  "title": "적립금 사용",
  "summary": "보유 포인트 중 사용할 금액을 슬라이더나 전액 사용 버튼으로 조절하는 결제 컨트롤",
  "kind": "component",
  "category": "commerce",
  "keywords": ["적립금", "포인트", "슬라이더", "결제", "reward", "points"],
  "useCases": ["주문·결제 페이지 할인 적용", "멤버십 포인트 차감", "예치금·캐시 사용"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-reward-points",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-reward-points\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "보유 적립금 및 사용 가능 한도 안내",
    "사용 금액 슬라이더와 '전액 사용' 버튼, 최종 결제 금액 미리보기"
  ],
  "interactions": ["슬라이더 조작 또는 '전액 사용' 클릭 시 차감 금액과 최종 결제액이 즉시 반영"],
  "constraints": [
    "최소 사용 단위(예: 100원 단위)나 결제 금액 대비 사용 한도(예: 최대 30%)가 있다면 조작 전에 미리 안내",
    "슬라이더만으로 정확한 숫자를 맞추기 어려울 수 있으므로 '전액 사용' 버튼이나 직접 입력을 함께 제공",
    "사용자가 명시적으로 선택하기 전에는 적립금을 임의로 자동 차감하지 않음"
  ]
}
```

## 적용

주문서 작성 단계에서 보유 포인트를 직관적으로 조절하고, 포인트 차감에 따른 최종 결제 금액 변화를 즉시 확인해야 할 때 사용합니다.
