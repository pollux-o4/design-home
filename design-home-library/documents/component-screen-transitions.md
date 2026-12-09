```json
{
  "schemaVersion": 1,
  "id": "component-screen-transitions",
  "title": "화면 전환",
  "summary": "밀기·덮기·확대·페이드·공유 요소·모달 등 화면이 바뀔 때의 방향과 관계를 보여주는 9가지 전환",
  "kind": "component",
  "category": "motion",
  "keywords": [
    "화면 전환",
    "페이지 전환",
    "트랜지션",
    "밀기",
    "공유 요소",
    "transition",
    "navigation",
    "shared element"
  ],
  "useCases": ["목록에서 상세로 들어가는 이동", "탭 사이 이동", "모달·시트처럼 위에 겹치는 화면"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/transitions.js",
    "ui-components/js/samples/transitions.js",
    "ui-components/css/controls/transitions.css",
    "ui-components/js/samples/motion-presets.js",
    "ui-components/css/controls/mock-card.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=screen-transitions",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"screen-transitions\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "휴대폰 프레임 안의 두 화면",
    "전환 종류를 고르는 모드 버튼과 앞으로·뒤로 버튼",
    "한 곳에 모은 전환 프리셋 표"
  ],
  "interactions": [
    "앞으로를 누르면 선택한 전환으로 다음 화면이 나타남",
    "뒤로를 누르면 같은 전환을 거꾸로 재생"
  ],
  "constraints": [
    "전환 방향은 화면의 위계(깊이·순서)와 일치시킴",
    "300ms 안팎으로 짧게 하고 연속 입력 시 앞선 전환을 취소",
    "움직임 줄이기 설정에서는 즉시 바꾸거나 짧은 페이드로 대체"
  ]
}
```

## 적용

전환은 사용자가 어디에서 와서 어디로 갔는지 알려 주는 지도입니다. 깊이로 들어가면 밀기, 위에 겹치면 덮기, 같은 대상을 키우면 공유 요소를 씁니다.
