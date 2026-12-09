```json
{
  "schemaVersion": 1,
  "id": "component-outside-app",
  "title": "앱 밖에 뜨는 화면",
  "summary": "홈·잠금화면 위젯, 라이브 액티비티, 다이나믹 아일랜드, 푸시, 빠른 메뉴, 공유 시트, 앱 클립, 워치 알림 9가지",
  "kind": "component",
  "category": "screens",
  "keywords": [
    "위젯",
    "잠금화면",
    "라이브 액티비티",
    "다이나믹 아일랜드",
    "푸시",
    "앱 클립",
    "widget",
    "live activity"
  ],
  "useCases": [
    "예약·배송 진행 상황을 앱을 열지 않고 보여주기",
    "자주 쓰는 작업을 아이콘 길게 누르기로 바로 실행",
    "설치 없이 QR로 한 가지 일을 끝내기"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/mock-screens.js",
    "ui-components/js/samples/mock-screens.js",
    "ui-components/css/controls/mock-screens.css",
    "ui-components/css/controls/mock-card.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=outside-app",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"outside-app\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "기기 프레임(휴대폰·잠금화면·워치) 위의 9가지 화면",
    "화면 종류를 고르는 모드 전환 버튼",
    "각 화면의 대표 행동 버튼과 결과 알림"
  ],
  "interactions": [
    "모드 버튼을 누르면 해당 화면과 기기 프레임으로 바뀜",
    "화면 안 행동 버튼을 누르면 결과를 상태 문구로 알림"
  ],
  "constraints": [
    "앱 밖 화면은 한눈에 읽혀야 하므로 정보 하나와 행동 하나로 제한",
    "실시간 정보는 갱신 시점과 끝나는 시점을 분명히 함",
    "알림은 사용자가 끄거나 줄일 수 있어야 함"
  ]
}
```

## 적용

앱 밖 화면은 사용자가 앱을 열기 전에 일을 끝내게 돕습니다. 지금 확인할 이유가 있는 정보만 올리고, 누르면 그 정보의 상세 화면으로 바로 이어지게 합니다.
