```json
{
  "schemaVersion": 1,
  "id": "component-web-hero",
  "title": "웹 첫 화면 구성",
  "summary": "풀스크린·좌우 분할·가운데 정렬·검색 중심·영상·슬라이드·벤토·카드·스크롤 확장 9가지 웹 히어로 레이아웃",
  "kind": "component",
  "category": "screens",
  "keywords": [
    "히어로",
    "첫 화면",
    "랜딩",
    "벤토",
    "슬라이드",
    "hero",
    "landing",
    "above the fold"
  ],
  "useCases": [
    "서비스 소개 랜딩 페이지",
    "검색이 핵심인 예약·쇼핑 사이트 첫 화면",
    "여러 기능을 한 번에 보여주는 제품 소개"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/mock-screens.js",
    "ui-components/js/samples/mock-screens.js",
    "ui-components/css/controls/mock-screens.css",
    "ui-components/css/controls/mock-card.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=web-hero",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"web-hero\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "브라우저 프레임 안의 9가지 첫 화면 배치",
    "헤드라인·보조 문구·대표 행동 버튼",
    "검색 입력, 슬라이드 점, 스크롤 진행처럼 배치별 고유 요소"
  ],
  "interactions": [
    "모드 버튼으로 배치를 바꿔 비교",
    "검색 입력과 슬라이드 점을 직접 조작",
    "스크롤 확장은 스크롤 진행에 따라 미디어가 커짐"
  ],
  "constraints": [
    "첫 화면에서 무엇을 하는 곳인지와 다음 행동 하나가 보여야 함",
    "배경 이미지 위 글자는 대비를 확보하는 덮개를 둠",
    "자동 넘김 슬라이드는 멈춤 조작을 제공"
  ]
}
```

## 적용

첫 화면 배치는 사용자의 첫 목적에 맞춥니다. 찾을 것이 분명하면 검색 중심, 분위기가 중요하면 풀스크린, 기능이 많으면 벤토나 카드를 고릅니다.
