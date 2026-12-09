```json
{
  "schemaVersion": 1,
  "id": "component-hover-effects",
  "title": "호버 효과",
  "summary": "이미지 확대·교체·기울기·오버레이·버튼 채우기 등 마우스를 올렸을 때 답하는 9가지 호버 패턴",
  "kind": "component",
  "category": "motion",
  "keywords": [
    "호버",
    "마우스 오버",
    "이미지 확대",
    "오버레이",
    "기울기",
    "hover",
    "zoom",
    "overlay"
  ],
  "useCases": [
    "상품·숙소 카드 목록의 이미지 미리보기",
    "갤러리 썸네일의 설명 노출",
    "표·목록에서 현재 행 강조"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/pointer-effects.js",
    "ui-components/js/samples/pointer-effects.js",
    "ui-components/css/controls/pointer-effects.css",
    "ui-components/js/samples/pointer-track.js"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=hover-effects",
  "tags": ["motion", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"hover-effects\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "효과마다 미리보기와 이름을 담은 3×3 카드",
    ":hover와 :focus-visible이 같은 상태를 그리는 CSS",
    "기울기·돋보기만 포인터 좌표를 쓰는 전략 표"
  ],
  "interactions": [
    "마우스를 올리거나 키보드로 포커스하면 같은 효과가 나타남",
    "기울기와 돋보기는 포인터 위치를 따라 실시간으로 바뀜",
    "포인터가 떠나면 원래 상태로 돌아옴"
  ],
  "constraints": [
    "호버로만 드러나는 정보는 터치 화면에서도 볼 수 있는 다른 경로를 둠",
    "확대·기울기는 움직임 줄이기 설정에서 생략",
    "호버 중에도 레이아웃이 밀리지 않도록 transform만 사용"
  ]
}
```

## 적용

호버 효과는 '눌러도 된다'는 신호입니다. 카드 전체가 하나의 링크일 때 쓰고, 호버에만 숨긴 핵심 정보는 만들지 않습니다.
