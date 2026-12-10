```json
{
  "schemaVersion": 1,
  "id": "component-type-measure",
  "title": "행 길이 (Measure)",
  "summary": "한 줄에 들어가는 글자 수를 45~75자(ch) 범위로 제한해 눈의 피로 없이 다음 줄을 쉽게 찾게 하는 기준",
  "kind": "component",
  "category": "typography",
  "keywords": [
    "행 길이",
    "글자 수",
    "가독성",
    "measure",
    "line length",
    "ch",
    "max-width",
    "typography"
  ],
  "useCases": [
    "블로그·기술 문서 본문 컨테이너",
    "모달·사이드 패널 내 안내 문구",
    "넓은 데스크톱 화면의 읽기 영역"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-measure",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-measure\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "행 길이(ch) 조절 슬라이더(30ch~95ch)",
    "권장 구간(45~75ch) 표시 배지",
    "실시간으로 너비가 변하는 본문 단락"
  ],
  "interactions": ["슬라이더로 max-width를 ch 단위로 조절하며 줄바꿈과 시선 이동 거리를 체감"],
  "constraints": [
    "본문은 45~75ch 범위를 유지하며, 75ch를 넘기면 다음 줄의 시작점을 찾기 어려워짐",
    "35ch 미만으로 너무 좁아지면 줄바꿈이 잦아져 읽기 리듬이 끊김",
    "한글은 영문보다 글자 폭이 넓으므로 같은 ch 값에서도 체감 길이를 함께 확인"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units#ch",
    "https://www.w3.org/TR/css-values-4/#ch"
  ]
}
```

## 적용

화면이 넓다고 본문 컨테이너를 화면 끝까지 늘리지 말고 `max-width: 65ch`처럼 글자 폭 단위로 상한을 두어 편안한 읽기 폭을 보장합니다.
