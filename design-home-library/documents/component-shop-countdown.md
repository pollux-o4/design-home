```json
{
  "schemaVersion": 1,
  "id": "component-shop-countdown",
  "title": "마감 타이머",
  "summary": "실제 종료 시각이 정해진 프로모션이나 특가의 남은 시간을 표시하는 카운트다운",
  "kind": "component",
  "category": "commerce",
  "keywords": ["타이머", "카운트다운", "타임딜", "마감", "countdown", "timer"],
  "useCases": ["타임특가 종료 안내", "오늘 출발 배송 마감 시간", "사전 예약 마감"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/commerce.js",
    "ui-components/js/samples/commerce.js",
    "ui-components/css/controls/commerce.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=shop-countdown",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"shop-countdown\"]) .component-body",
    "parts": {}
  },
  "structure": ["시·분·초 단위의 고정폭 숫자(tabular-nums) 카운터", "종료 조건 설명 라벨"],
  "interactions": ["매초 남은 시간을 갱신하며 종료 시점에 만료 상태로 전환"],
  "constraints": [
    "실제 서버 기준 마감 시각이 있는 프로모션에만 사용해야 하며, 새로고침마다 초기화되는 가짜 마감 타이머는 대표적인 다크 패턴이자 허위·과장 표시광고에 해당",
    "숫자 폭이 변해 레이아웃이 흔들리지 않도록 tabular-nums를 적용",
    "만료 후에는 즉시 정상가 복귀 또는 종료 상태를 안내해 혼란을 방지"
  ]
}
```

## 적용

당일 배송 마감이나 실제 기간 한정 특가처럼 명확한 종료 시점이 있을 때만 사용합니다. 사용자가 마감 임박 압박보다 정확한 의사결정 정보를 얻을 수 있도록 종료 후 가격 변동 여부도 함께 알리는 것이 좋습니다.
