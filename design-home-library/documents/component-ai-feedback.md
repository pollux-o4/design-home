```json
{
  "schemaVersion": 1,
  "id": "component-ai-feedback",
  "title": "AI 응답 피드백",
  "summary": "답변에 대한 좋아요·싫어요 평가와 구체적 사유를 수집하는 피드백 컨트롤",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["피드백", "좋아요", "싫어요", "오류신고", "feedback", "ai"],
  "useCases": [
    "환각(Hallucination) 및 부정확한 답변 신고",
    "유용한 답변 평가",
    "모델 품질 개선 데이터 수집"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-feedback",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-feedback\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "좋아요·싫어요 토글 버튼",
    "싫어요 선택 시 펼쳐지는 사유 칩(사실 오류, 지시 불이행, 불안전함 등)과 선택적 의견 입력"
  ],
  "interactions": ["부정 피드백 클릭 시 사유 선택 패널이 열리며, 제출 후 감사 메시지로 축소"],
  "constraints": [
    "단순 좋아요/싫어요만 받으면 개선 원인을 알 수 없으므로, 부정 피드백 직후에만 가벼운 사유 칩을 제시해 부담을 줄임",
    "사유 입력을 강제하지 않고 클릭 한 번으로도 기본 평가는 즉시 저장되게 설계",
    "피드백 제출이 사용자의 현재 대화 흐름을 가리거나 끊지 않도록 응답 카드 내부에서 인라인으로 처리"
  ]
}
```

## 적용

AI 응답의 오류나 만족도를 측정하고, 사용자가 잘못된 답변을 쉽게 지적할 수 있는 창구를 응답 하단에 제공합니다.
