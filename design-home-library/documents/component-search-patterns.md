```json
{
  "schemaVersion": 1,
  "id": "component-search-patterns",
  "title": "검색 패턴",
  "summary": "즉시 검색, 자동 완성, 최근 검색, 필터 칩, 하이라이트, 음성 입력 등 검색 방식 비교",
  "kind": "component",
  "category": "inputs-and-controls",
  "keywords": [
    "검색",
    "자동 완성",
    "최근 검색",
    "검색 필터",
    "search",
    "autocomplete",
    "suggestion"
  ],
  "useCases": ["목록이 많은 서비스의 검색창", "검색어 제안과 최근 기록", "결과 안 일치 부분 강조"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/galleries.js",
    "ui-components/js/samples/galleries.js",
    "ui-components/css/controls/galleries.css",
    "ui-components/js/samples/galleries.js",
    "ui-components/js/samples/galleries-search.js",
    "ui-components/css/controls/galleries.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=search-patterns",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"search-patterns\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "같은 데이터를 방식마다 다르게 걸러 보여 주는 모드 전환",
    "결과 목록과 결과 수 안내",
    "일치 글자 강조"
  ],
  "interactions": [
    "입력할 때마다 결과가 바로 바뀜",
    "제안을 누르면 검색어가 채워짐",
    "결과 수를 화면 읽기 프로그램에 알림"
  ],
  "constraints": [
    "검색창에는 보이는 라벨을 둠",
    "결과가 없을 때 다음 행동을 안내",
    "입력 값은 이스케이프해 마크업으로 해석하지 않음"
  ]
}
```

## 적용

데이터가 작으면 즉시 검색, 크거나 오타가 잦으면 자동 완성과 제안이 맞습니다. 결과 수와 빈 결과 안내는 방식과 관계없이 둡니다.
