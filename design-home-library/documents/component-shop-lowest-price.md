```json
{
  "schemaVersion": 1,
  "id": "component-shop-lowest-price",
  "title": "최저가 표시",
  "summary": "최근 가격 추이 그래프와 함께 현재 가격이 최저가 수준임을 보여주는 가격 투명성 모듈",
  "kind": "component",
  "category": "commerce",
  "keywords": ["최저가", "가격추이", "그래프", "비교", "lowest-price", "pricing"],
  "useCases": ["가격 비교 상품 상세", "가전·디지털 특가 검증", "장바구니 가격 변동 안내"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-lowest-price",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-lowest-price\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "최저가 배지 및 기준 기간",
    "최근 가격 변동을 보여주는 미니 추이 차트와 최고·평균·현재가 비교"
  ],
  "interactions": ["차트 지점 호버 또는 포커스 시 해당 날짜의 판매가를 툴팁으로 확인"],
  "constraints": [
    "'최저가' 표기는 비교 대상 범위와 기준 시점(예: 최근 30일 자사 기준, 주요 몰 비교 기준 등)을 명확히 밝혀야 객관성을 확보",
    "배송비나 필수 옵션 비용을 제외한 금액으로 최저가를 주장하면 소비자를 오인시킬 수 있으므로 총액 기준을 안내",
    "가격 추이 그래프의 Y축 범위를 과도하게 왜곡해 작은 가격 차이를 과장하지 않음"
  ]
}
```

## 적용

사용자가 "지금 사는 게 정말 이득인지" 의심하기 쉬운 고관여 상품에서, 최근 가격 이력을 투명하게 공개해 신뢰를 높일 때 사용합니다.
