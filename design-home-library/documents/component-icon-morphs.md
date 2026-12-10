```json
{
  "schemaVersion": 1,
  "id": "component-icon-morphs",
  "title": "아이콘 모핑",
  "summary": "재생↔일시정지, 메뉴↔닫기, 더하기↔빼기처럼 두 상태를 하나의 아이콘이 변형하며 오가는 9가지 아이콘 모핑",
  "kind": "component",
  "category": "motion",
  "keywords": [
    "아이콘 모핑",
    "아이콘 애니메이션",
    "토글",
    "햄버거 메뉴",
    "icon morph",
    "toggle",
    "animated icon"
  ],
  "useCases": ["미디어 재생 버튼", "메뉴 열기·닫기 버튼", "펼치기·접기와 정렬 방향"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/transitions.js",
    "ui-components/js/samples/transitions.js",
    "ui-components/css/controls/transitions.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=icon-morphs",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"icon-morphs\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "두 상태 그림을 겹쳐 둔 아이콘 버튼 9개",
    "상태를 aria-pressed 하나에만 저장하고 CSS가 모양을 그림"
  ],
  "interactions": [
    "누를 때마다 두 상태 사이를 변형하며 오감",
    "스크린리더는 버튼 이름과 눌림 상태로 현재 상태를 읽음"
  ],
  "constraints": [
    "변형 중에도 두 상태 모두 알아볼 수 있는 모양을 유지",
    "상태를 아이콘 모양만으로 전하지 않고 접근 가능한 이름을 둠",
    "움직임 줄이기 설정에서는 즉시 바꿈"
  ]
}
```

## 적용

아이콘 모핑은 버튼이 같은 자리에서 반대 동작이 됐다는 것을 보여 줍니다. 서로 반대인 두 상태에만 쓰고, 셋 이상의 상태에는 쓰지 않습니다.
