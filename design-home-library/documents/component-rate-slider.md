```json
{
  "schemaVersion": 1,
  "id": "component-rate-slider",
  "title": "평점 슬라이더",
  "summary": "0~10점 연속 트랙을 드래그해 세밀한 점수를 입력하는 슬라이더 평가",
  "kind": "component",
  "category": "ratings",
  "keywords": ["슬라이더", "평점", "척도", "드래그", "slider", "rating"],
  "useCases": ["게임·영화 10점 만점 평가", "난이도·체감 속도 설문", "세부 항목별 점수 평가"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-slider",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-slider\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "0~10 범위 레인지 슬라이더",
    "현재 점수를 크게 보여주는 수치 표시와 양끝 앵커 라벨"
  ],
  "interactions": [
    "핸들 드래그 또는 트랙 클릭으로 0~10점 조절",
    "키보드 좌우 방향키로 1점 단위 이동"
  ],
  "constraints": [
    "초기값이 5점 등 중간에 놓여 있으면 사용자가 움직이지 않고 제출할 때 기본값 편향이 생김",
    "모바일 터치에서 정확한 숫자를 맞추기 어렵다면 1점 단위 스냅과 충분한 핸들 크기를 제공",
    "현재 선택된 점수를 손가락에 가리지 않는 위치에 실시간으로 표시"
  ]
}
```

## 적용

별점 5단계보다 세밀한 0~10점 스펙트럼이 필요하거나, "매우 쉬움~매우 어려움" 같은 연속적 체감 정도를 물을 때 사용합니다.
