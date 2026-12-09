```json
{
  "schemaVersion": 1,
  "id": "component-shop-strikethrough",
  "title": "취소선 가격",
  "summary": "종전 판매가 또는 정가에 취소선을 그어 현재 할인가와 대비시키는 가격 표기",
  "kind": "component",
  "category": "commerce",
  "keywords": ["취소선", "정가", "할인가", "앵커링", "가격", "strikethrough", "pricing"],
  "useCases": ["상품 상세 가격 영역", "타임딜·기획전 상품 카드", "구독 요금제 연간 할인 비교"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-strikethrough",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-strikethrough\"]) .component-body",
    "parts": {}
  },
  "structure": ["취소선이 적용된 기준 가격(종전가/정가)", "강조된 현재 판매가"],
  "interactions": ["옵션이나 수량 변경 시 기준가와 판매가가 함께 갱신"],
  "constraints": [
    "공정거래·표시광고 기준상 취소선 가격은 실제 상당 기간 판매했던 종전 가격 또는 제조사 권장소비자가격 등 객관적 근거가 있어야 함",
    "할인 효과를 부풀리기 위해 임의로 부풀린 허위 정가를 기재하는 행위는 기만적 표시광고에 해당",
    "스크린 리더가 '정가 50,000원, 할인가 35,000원'처럼 맥락을 구분해 읽을 수 있도록 숨김 라벨을 제공"
  ]
}
```

## 적용

실제 할인 전 가격을 앵커로 제시해 가격 혜택을 직관적으로 전달할 때 사용합니다. 시각적으로는 현재 판매가가 가장 크게 보이고 취소선 가격은 보조 톤으로 낮춰 시선 우선순위를 분명히 합니다.
