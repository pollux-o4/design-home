```json
{
  "schemaVersion": 1,
  "id": "component-type-styles",
  "title": "글자 스타일",
  "summary": "같은 문구를 아홉 가지 표시 스타일로 바꿔 보는 디스플레이 타이포그래피 비교",
  "kind": "component",
  "category": "typography",
  "keywords": ["글자 스타일", "디스플레이 타이포", "타이포그래피", "type style", "display type"],
  "useCases": ["히어로·배너 제목", "브랜드 분위기 탐색", "제목 스타일 시안 비교"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/galleries.js",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-styles",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-styles\"]) .component-body",
    "parts": {}
  },
  "structure": ["견본 문구 입력과 스타일 모드 전환", "스타일은 CSS만으로 표현"],
  "interactions": [
    "문구를 입력하면 모든 스타일에 바로 반영",
    "모드를 바꾸면 같은 문구의 스타일만 바뀜"
  ],
  "constraints": ["장식 스타일은 짧은 제목에만 사용", "본문 가독성과 대비를 해치지 않음"]
}
```

## 적용

장식이 강한 글자 스타일은 한 화면에 하나만 씁니다. 본문과 보조 텍스트는 기본 서체로 둡니다.
