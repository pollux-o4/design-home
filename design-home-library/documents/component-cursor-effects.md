```json
{
  "schemaVersion": 1,
  "id": "component-cursor-effects",
  "title": "커서 효과",
  "summary": "포인터의 위치와 움직임에 따라 강조·끌림·라벨·빛·잡기 커서로 답하는 9가지 웹 커서 효과",
  "kind": "component",
  "category": "motion",
  "keywords": [
    "커서",
    "포인터",
    "호버",
    "자석 버튼",
    "스포트라이트",
    "cursor",
    "pointer",
    "magnetic"
  ],
  "useCases": [
    "포트폴리오·브랜드 사이트의 주요 링크 강조",
    "드래그 가능한 영역과 슬라이더 안내",
    "미디어 썸네일에 '보기' 라벨 붙이기"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/pointer-effects.js",
    "ui-components/js/samples/pointer-effects.js",
    "ui-components/css/controls/pointer-effects.css",
    "ui-components/js/samples/pointer-track.js"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=cursor-effects",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"cursor-effects\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "효과마다 미리보기와 이름을 담은 3×3 카드",
    "포인터 좌표를 CSS 사용자 속성(--x, --y)으로 넘기는 공용 포인터 엔진",
    "키보드로 조작하는 잡기 슬라이더"
  ],
  "interactions": [
    "포인터를 움직이면 한 프레임에 한 번만 좌표를 계산해 효과를 갱신",
    "포인터가 떠나면 효과를 원래 자리로 되돌림",
    "잡기 슬라이더는 드래그와 방향키 모두로 값이 바뀌고 결과를 알림"
  ],
  "constraints": [
    "터치 기기에는 커서가 없으므로 효과가 없어도 내용과 동작이 완전해야 함",
    "움직임 줄이기 설정에서는 끌림·기울기 같은 장식 움직임을 생략",
    "효과가 링크·버튼의 포커스 표시를 가리지 않게 함"
  ]
}
```

## 적용

커서 효과는 눈길을 한 곳으로 모으는 장식입니다. 주요 행동 한두 곳에만 쓰고, 터치와 키보드 사용자도 같은 정보를 받도록 합니다.
