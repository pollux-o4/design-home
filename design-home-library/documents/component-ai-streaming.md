```json
{
  "schemaVersion": 1,
  "id": "component-ai-streaming",
  "title": "스트리밍 응답",
  "summary": "생성된 텍스트를 토큰 단위로 실시간 출력해 체감 대기 시간을 줄이는 응답 방식",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["스트리밍", "실시간", "타이핑", "생성", "LLM", "streaming", "ai"],
  "useCases": ["대화형 AI 답변 출력", "문서 초안 실시간 작성", "코드 생성 결과 표시"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-streaming",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-streaming\"]) .component-body",
    "parts": {}
  },
  "structure": ["실시간으로 이어지는 본문 영역", "진행 중임을 알리는 끝단 커서 및 자동 스크롤"],
  "interactions": [
    "응답 시작 시 토큰 단위로 텍스트가 추가되며, 사용자가 위로 스크롤하면 자동 스크롤을 멈춰 읽기 통제권을 유지"
  ],
  "constraints": [
    "사용자가 이전 내용을 읽으려 스크롤을 올렸는데도 강제로 맨 아래로 끌어내리면 통제권을 침해하므로 자동 스크롤을 즉시 해제",
    "스크린 리더 사용자에게는 토큰마다 알리지 말고 완료 시점이나 적절한 단위로만 live region을 갱신",
    "네트워크 끊김으로 스트리밍이 중단되면 불완전한 응답임을 알리고 이어받기 또는 재시도 액션을 제공"
  ]
}
```

## 적용

긴 답변을 기다리는 동안 시스템이 정상 작동 중임을 즉각 전달하고, 사용자가 완성 전에도 앞부분부터 읽을 수 있도록 돕습니다.
