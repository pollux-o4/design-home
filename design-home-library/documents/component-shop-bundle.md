```json
{
  "schemaVersion": 1,
  "id": "component-shop-bundle",
  "title": "묶음 할인",
  "summary": "1+1, 2개 이상 구매 시 추가 할인 등 수량·세트 구매 혜택을 선택하는 컨트롤",
  "kind": "component",
  "category": "commerce",
  "keywords": ["묶음", "번들", "1+1", "세트", "다구매", "bundle", "deal"],
  "useCases": ["생활용품 1+1/2+1 프로모션", "세트 상품 구성 선택", "다구매 단가 할인"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-bundle",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-bundle\"]) .component-body",
    "parts": {}
  },
  "structure": ["단품과 묶음 옵션을 비교하는 선택 카드 목록", "개당 단가 및 총 절약 금액 표시"],
  "interactions": ["묶음 옵션 클릭 시 선택 상태가 전환되고 총액과 개당 단가가 즉시 갱신"],
  "constraints": [
    "묶음 구매가 항상 저렴한 것처럼 오인시키지 않도록 개당 단가(예: 개당 9,900원)를 함께 계산해 표시",
    "단품 구매 옵션을 숨기거나 기본값을 가장 비싼 묶음으로 강제 선택해 두는 설계는 지양",
    "1+1 표기는 실제 동일 상품 2개 제공 또는 이에 준하는 구성일 때만 사용"
  ]
}
```

## 적용

소모품이나 반복 구매 상품에서 객단가를 높이면서도 사용자에게 명확한 단가 절감 이점을 보여줄 때 사용합니다.
