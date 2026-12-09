```json
{
  "schemaVersion": 1,
  "id": "component-card-variants",
  "title": "카드 변형",
  "summary": "기본, 가로형, 이미지 오버레이, 펼침, 뒤집기, 선택 카드 등 카드 구성 비교",
  "kind": "component",
  "category": "screens",
  "keywords": ["카드", "카드 UI", "펼침 카드", "card", "card layout"],
  "useCases": ["상품·숙소 목록", "요약과 상세를 함께 보여 주는 정보", "선택형 옵션 카드"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/galleries.js",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=card-variants",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"card-variants\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "같은 데이터를 여러 카드 모양으로 보여 주는 모드 전환",
    "펼침·뒤집기는 버튼의 상태로만 제어"
  ],
  "interactions": [
    "펼침 버튼으로 상세를 열고 닫음",
    "뒤집기 버튼으로 앞뒤 면 전환",
    "상태 변화를 알림"
  ],
  "constraints": ["카드 전체가 아니라 실제 버튼에 동작을 둠", "이미지 위 글자는 대비를 확보"]
}
```

## 적용

한 카드에 담을 정보량에 따라 고릅니다. 비교가 중요하면 기본·가로형, 탐색이 중요하면 이미지 중심 카드가 맞습니다.
