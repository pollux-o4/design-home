```json
{
  "schemaVersion": 1,
  "id": "component-rate-nps",
  "title": "NPS 점수",
  "summary": "0~10점 척도로 추천 의향을 묻는 순추천지수(Net Promoter Score) 평가",
  "kind": "component",
  "category": "ratings",
  "keywords": ["NPS", "순추천지수", "추천", "설문", "평점", "rating"],
  "useCases": ["서비스 충성도 조사", "결제·온보딩 완료 후 만족도 설문"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-nps",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-nps\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "0부터 10까지 11개의 숫자 버튼",
    "비추천(0~6)·중립(7~8)·추천(9~10) 구간 안내와 양끝 앵커 라벨"
  ],
  "interactions": ["숫자 버튼 클릭 시 해당 점수 선택 및 구간 배지/안내 갱신"],
  "constraints": [
    "NPS는 한 번에 한 질문만 제시해 응답 피로를 줄여야 함",
    "0~6(비추천), 7~8(중립), 9~10(추천) 구간 기준을 유지해야 지표 비교가 가능",
    "양끝(0: 전혀 추천하지 않음, 10: 매우 추천함) 라벨을 명시해 척도 해석 혼동을 방지"
  ]
}
```

## 적용

고객 충성도와 추천 의향을 측정하는 인앱 설문이나 완료 화면에 사용합니다. 점수 선택 직후에는 "그렇게 평가한 이유를 알려주세요" 같은 선택형 후속 입력을 가볍게 이어붙여 정성 피드백을 수집하는 흐름이 효과적입니다.
