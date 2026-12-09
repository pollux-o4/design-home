```json
{
  "schemaVersion": 1,
  "id": "component-ai-followups",
  "title": "이어 묻기 칩",
  "summary": "현재 답변 맥락에 맞춰 다음으로 물어볼 만한 후속 질문을 제안하는 칩 목록",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["후속질문", "추천질문", "칩", "탐색", "follow-up", "chips", "ai"],
  "useCases": [
    "대화형 검색 후속 탐색",
    "복잡한 주제 단계별 심화",
    "초보 사용자의 프롬프트 작성 보조"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-followups",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-followups\"]) .component-body",
    "parts": {}
  },
  "structure": ["답변 하단에 배치되는 2~4개의 제안 질문 칩 버튼"],
  "interactions": ["칩을 클릭하면 해당 질문이 즉시 전송되거나 입력창에 채워져 대화를 이어감"],
  "constraints": [
    "사용자가 무엇을 더 물어야 할지 막막할 때 탐색을 돕는 보조 수단이지, 대화를 특정 방향으로 유도하는 광고·다크 패턴으로 쓰지 않음",
    "칩 개수는 3개 내외로 제한하고 한 줄에 읽히는 간결한 질문 문장으로 작성",
    "응답 생성이 완전히 끝난 뒤에만 노출해 스트리밍 중 화면이 덜컹거리지 않게 함"
  ]
}
```

## 적용

답변을 읽은 사용자가 타이핑 없이도 관련 주제를 깊이 파고들거나 다른 관점으로 질문을 확장할 수 있도록 응답 맨 아래에 배치합니다.
