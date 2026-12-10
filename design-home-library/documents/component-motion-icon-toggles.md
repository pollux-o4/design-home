```json
{
  "schemaVersion": 1,
  "id": "component-motion-icon-toggles",
  "title": "아이콘 토글",
  "summary": "좋아요·북마크·알림·음소거처럼 켜고 끄는 아이콘 버튼이 상태가 바뀔 때 짧게 반응하는 토글",
  "kind": "component",
  "category": "motion",
  "keywords": [
    "아이콘 토글",
    "좋아요",
    "북마크",
    "하트",
    "마이크로 인터랙션",
    "icon toggle",
    "like",
    "bookmark"
  ],
  "useCases": ["게시물 좋아요·저장", "알림 켜기·끄기", "음소거·카메라 켜기 같은 통화 조작"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/transitions.js",
    "ui-components/js/samples/transitions.js",
    "ui-components/css/controls/transitions.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=motion-icon-toggles",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"motion-icon-toggles\"]) .component-body",
    "parts": {}
  },
  "structure": ["켜짐·꺼짐 두 모양을 가진 아이콘 버튼", "aria-pressed로 상태를 표시하는 토글 버튼"],
  "interactions": [
    "누르면 채워진 모양으로 바뀌며 짧게 튀어 오름",
    "다시 누르면 비어 있는 모양으로 돌아옴"
  ],
  "constraints": [
    "켜짐 상태는 모양(채움)과 색 두 가지로 구분",
    "반응은 200ms 안팎으로 짧게",
    "실패 시 상태를 되돌리고 이유를 알림"
  ]
}
```

## 적용

아이콘 토글은 사용자의 작은 선택을 즉시 인정해 줍니다. 서버 응답을 기다리지 말고 먼저 바꾼 뒤 실패하면 되돌립니다.
