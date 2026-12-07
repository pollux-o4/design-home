```json
{
  "schemaVersion": 1,
  "id": "component-shop-low-stock",
  "title": "재고 표시",
  "summary": "실제 잔여 수량이 적을 때 품절 임박 상태를 알려 구매 결정을 돕는 안내",
  "kind": "component",
  "category": "commerce",
  "keywords": ["재고", "품절", "잔여", "수량", "stock", "scarcity"],
  "useCases": ["패션·한정판 잔여 수량 안내", "숙소·항공권 잔여 객실 표시", "옵션별 품절 임박 알림"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-low-stock",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-low-stock\"]) .component-body",
    "parts": {}
  },
  "structure": ["잔여 수량 텍스트(예: '남은 수량 3개')와 상태를 나타내는 점·바 인디케이터"],
  "interactions": ["옵션 선택 변경 시 해당 옵션의 실제 재고 수량에 맞춰 문구와 상태가 갱신"],
  "constraints": [
    "반드시 실시간 재고 데이터에 기반해야 하며, 재고가 충분한데도 '남은 수량 2개'처럼 허위 희소성을 연출하는 것은 기만적 표시광고(다크 패턴)에 해당",
    "재고가 0개일 때는 비활성화 처리와 함께 재입고 알림 등 대안 동선을 제공",
    "임계치(예: 5개 이하) 미만일 때만 노출해 불필요한 불안감을 줄임"
  ]
}
```

## 적용

사이즈·색상 등 특정 옵션의 재고가 실제로 얼마 남지 않았을 때, 사용자가 장바구니에 담아두고 놓치는 일을 방지하는 정보성 안내로 사용합니다.
