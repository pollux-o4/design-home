```json
{
  "schemaVersion": 1,
  "id": "component-tab-variants",
  "title": "탭 변형",
  "summary": "밑줄, 알약, 세그먼트, 아이콘, 배지, 스크롤 탭 등 같은 탭 구조의 여러 모양",
  "kind": "component",
  "category": "navigation",
  "keywords": ["탭", "세그먼트", "탭 메뉴", "tabs", "segmented control"],
  "useCases": ["같은 화면 안 내용 전환", "필터처럼 쓰는 세그먼트", "항목이 많은 가로 스크롤 탭"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/galleries.js",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=tab-variants",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"tab-variants\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "하나의 탭 동작에 모양만 바꾸는 모드 전환",
    "선택 탭과 패널의 연결",
    "좁은 폭에서 가로 스크롤"
  ],
  "interactions": ["탭을 누르면 패널 내용이 바뀌고 결과를 알림", "선택 표시는 하나만 유지"],
  "constraints": ["모양이 달라도 선택 상태는 aria로 같이 표시", "탭이 많으면 줄이지 말고 스크롤"]
}
```

## 적용

탭 모양은 화면 위계에 맞춥니다. 최상위 구분은 밑줄, 보조 필터는 알약·세그먼트가 어울립니다.
