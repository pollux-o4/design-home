```json
{
  "schemaVersion": 1,
  "id": "component-permission-flow",
  "title": "권한 요청 흐름",
  "summary": "기능 화면에서 먼저 이유를 설명하고 시스템 요청, 허용·이번만·거절, 설정 안내와 재요청까지 이어지는 권한 요청 9단계",
  "kind": "component",
  "category": "flows",
  "keywords": [
    "권한 요청",
    "사전 안내",
    "프리 프롬프트",
    "알림 권한",
    "위치 권한",
    "카메라 권한",
    "permission",
    "pre-prompt"
  ],
  "useCases": [
    "알림·위치·카메라처럼 운영체제가 묻는 권한",
    "거절한 사용자를 설정 화면으로 안내",
    "기능을 처음 쓰는 순간에 권한 묻기"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/flows.js",
    "ui-components/js/samples/flows.js",
    "ui-components/css/controls/flows.css",
    "ui-components/js/components/flow-markup.js",
    "ui-components/js/samples/flow.js"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=permission-flow",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"permission-flow\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "휴대폰 화면과 9단계 단계 지도",
    "앱 화면 위를 덮는 시스템 대화상자",
    "알림·위치·카메라 문구만 바꾸는 하나의 상태 표"
  ],
  "interactions": [
    "버튼을 누르면 상태 표에 따라 다음 단계로 이동하고 단계 지도가 갱신됨",
    "시스템 요청 중에는 뒤의 앱 화면을 조작할 수 없음",
    "권한 종류를 바꾸면 처음 단계로 돌아감"
  ],
  "constraints": [
    "시스템 요청 전에 왜 필요한지 앱 화면에서 먼저 설명",
    "거절해도 핵심 기능을 쓸 다른 길을 안내",
    "앱 시작 직후가 아니라 기능을 쓰는 순간에 요청"
  ]
}
```

## 적용

운영체제의 권한 요청은 대부분 한 번만 뜹니다. 먼저 앱 화면에서 이유를 말하고, 사용자가 '계속'을 고른 경우에만 시스템 요청을 띄웁니다.
