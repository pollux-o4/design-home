```json
{
  "schemaVersion": 1,
  "id": "component-rate-emoji",
  "title": "이모지 평가",
  "summary": "5단계 표정 이모지로 감정과 만족도를 직관적으로 표현하는 평가 컨트롤",
  "kind": "component",
  "category": "ratings",
  "keywords": ["이모지", "표정", "만족도", "피드백", "emoji", "rating"],
  "useCases": ["고객센터 상담 종료 후 평가", "문서·도움말 유용성 피드백", "간편 앱 만족도 조사"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ratings.js",
    "ui-components/js/samples/ratings.js",
    "ui-components/css/controls/ratings.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=rate-emoji",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"rate-emoji\"]) .component-body",
    "parts": {}
  },
  "structure": ["매우 불만족부터 매우 만족까지 5단계 표정 아이콘 버튼과 선택 상태 라벨"],
  "interactions": ["이모지 클릭 시 선택된 표정 강조 및 감정 라벨 표시"],
  "constraints": [
    "별점보다 감정적 공감이 빠르지만 문화권이나 개인에 따라 표정 해석이 다를 수 있음",
    "각 이모지에 '매우 아쉬움'~'최고예요' 같은 텍스트 라벨이나 툴팁을 반드시 병기",
    "5단계를 넘는 세분화는 표정 변별력을 떨어뜨리므로 피함"
  ]
}
```

## 적용

별점처럼 딱딱한 수치 평가보다 가벼운 감정 피드백을 받고 싶을 때(예: 챗봇 응대 종료, 배송 완료 알림, 도움말 하단) 사용합니다. 한 번의 탭으로 완료되므로 응답률을 높이는 데 유리합니다.
