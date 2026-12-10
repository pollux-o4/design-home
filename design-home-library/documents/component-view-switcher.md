```json
{
  "schemaVersion": 1,
  "id": "component-view-switcher",
  "title": "보기 전환",
  "summary": "동일한 데이터 항목을 목록·카드·타임라인·메이슨리 레이아웃으로 전환해 탐색하는 패턴",
  "kind": "component",
  "category": "inputs-and-controls",
  "keywords": ["보기전환", "목록", "카드", "타임라인", "메이슨리", "view switcher", "layout"],
  "useCases": ["콘텐츠 라이브러리 탐색", "프로젝트 일정 및 작업 목록", "미디어·문서 갤러리"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-patterns.js",
    "ui-components/js/samples/data-patterns.js",
    "ui-components/css/controls/data-patterns.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=view-switcher",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"view-switcher\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "보기 방식 선택 세그먼트 그룹",
    "레이아웃 속성이 바뀌는 단일 항목 컨테이너",
    "현재 보기 상태를 알리는 live region"
  ],
  "interactions": [
    "보기 전환 시 DOM 항목을 재생성하지 않고 컨테이너의 data-view 속성만 변경",
    "지원 브라우저에서는 View Transitions API로 레이아웃 이동을 부드럽게 연결"
  ],
  "constraints": [
    "prefers-reduced-motion 설정 시 전환 애니메이션을 생략하고 즉시 반영",
    "320px 좁은 화면에서도 카드·메이슨리 열이 가로로 넘치지 않도록 최소 열 너비를 제한"
  ]
}
```

## 적용

사용자의 탐색 목적(빠른 스캔, 시각 비교, 시간순 확인)에 따라 같은 데이터를 다른 밀도로 보여줄 때 사용합니다. 참고: [MDN View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), [Apple Human Interface Guidelines - Layout](https://developer.apple.com/design/human-interface-guidelines/layout).
