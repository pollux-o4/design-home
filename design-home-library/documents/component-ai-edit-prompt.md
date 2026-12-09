```json
{
  "schemaVersion": 1,
  "id": "component-ai-edit-prompt",
  "title": "질문 수정",
  "summary": "이미 보낸 프롬프트를 인라인으로 고쳐 다시 실행하고 분기 대화를 관리하는 컨트롤",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["질문수정", "프롬프트", "편집", "재실행", "edit", "prompt", "ai"],
  "useCases": ["오타·조건 누락 수정 후 재질문", "프롬프트 튜닝 비교", "대화 맥락 교정"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-edit-prompt",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-edit-prompt\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "사용자 말풍선 옆 수정 버튼",
    "인라인 텍스트 에디터와 저장/취소 버튼, 분기 버전 네비게이션"
  ],
  "interactions": [
    "수정 클릭 시 말풍선이 입력창으로 전환되며, 저장하면 수정된 질문으로 새 응답을 생성하고 취소 시 원문을 유지"
  ],
  "constraints": [
    "질문을 수정해 다시 실행하더라도 이전 질문과 그에 따른 답변 분기를 보존해 사용자가 언제든 되돌아갈 수 있게 함",
    "수정 중 실수로 벗어나도 내용이 날아가지 않도록 취소 버튼을 명확히 분리하고 확인 흐름을 둠",
    "수정 후 재실행하면 해당 지점 이후의 대화 맥락이 새로 분기됨을 버전 표시로 알림"
  ]
}
```

## 적용

프롬프트에 조건을 하나 빼먹었거나 표현을 다듬어 더 나은 답변을 얻고 싶을 때, 새 대화를 열지 않고도 같은 자리에서 빠르게 실험할 수 있게 합니다.
