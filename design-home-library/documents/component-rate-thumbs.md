```json
{
  "schemaVersion": 1,
  "id": "component-rate-thumbs",
  "title": "좋아요·싫어요",
  "summary": "긍정과 부정을 상호 배타적으로 토글하는 이진 평가 컨트롤",
  "kind": "component",
  "category": "ratings",
  "keywords": ["좋아요", "싫어요", "추천", "비추천", "thumbs", "rating"],
  "useCases": ["AI 응답·검색 결과 품질 평가", "리뷰 도움됨 투표", "동영상·게시글 반응"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-thumbs",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-thumbs\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "좋아요(Thumbs Up) 버튼과 싫어요(Thumbs Down) 버튼 쌍",
    "선택 시 카운트 또는 상태 표시"
  ],
  "interactions": [
    "한쪽 클릭 시 활성화되며 반대쪽은 자동 해제",
    "활성화된 버튼을 다시 클릭하면 선택 취소"
  ],
  "constraints": [
    "두 상태는 반드시 상호 배타적이어야 하며, 재클릭으로 취소할 수 있어야 함",
    "중립이나 세밀한 점수 차이를 수집해야 하는 맥락에는 부적합",
    "아이콘 색상뿐 아니라 aria-pressed 상태와 시각적 채움으로 선택 여부를 명확히 구분"
  ]
}
```

## 적용

사용자의 인지 부담 없이 빠른 이진 신호(유용함/유용하지 않음)를 수집할 때 사용합니다. 특히 AI 생성 결과, 검색 정확도, 고객 리뷰의 도움 여부처럼 판단 기준이 단순한 지점에 적합합니다.
