```json
{
  "schemaVersion": 1,
  "id": "component-screen-states",
  "title": "화면 상태",
  "summary": "처음 열 때·불러오는 중·일부만·비어 있음·오류·인터넷 끊김·권한 없음·성공·업데이트 필요 9가지 화면 상태",
  "kind": "component",
  "category": "screens",
  "keywords": [
    "빈 화면",
    "오류 화면",
    "로딩",
    "오프라인",
    "스켈레톤",
    "empty state",
    "error state",
    "loading"
  ],
  "useCases": [
    "목록 화면의 상태별 문구와 행동 설계",
    "네트워크가 불안정한 모바일 앱",
    "권한·업데이트가 필요한 기능 안내"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/mock-screens.js",
    "ui-components/js/samples/mock-screens.js",
    "ui-components/css/controls/mock-screens.css",
    "ui-components/css/controls/mock-card.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=screen-states",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"screen-states\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "같은 목록 화면을 9가지 상태로 바꿔 보는 휴대폰 프레임",
    "상태별 메시지와 회복 행동 버튼",
    "로딩은 스켈레톤, 오프라인은 상단 배너로 구분"
  ],
  "interactions": [
    "모드 버튼으로 상태를 바꿔 같은 화면이 어떻게 달라지는지 비교",
    "오류·비어 있음 화면의 행동 버튼을 누르면 결과를 알림"
  ],
  "constraints": [
    "모든 상태에 다음에 할 수 있는 행동을 하나 둠",
    "오류 문구는 원인과 해결 방법을 함께 말함",
    "불러오는 중과 비어 있음을 같은 모습으로 보여주지 않음"
  ]
}
```

## 적용

화면을 설계할 때 정상 상태만 그리지 말고 이 9가지 상태를 함께 정합니다. 특히 비어 있음과 오류 화면은 사용자를 다음 행동으로 이끄는 기회입니다.
