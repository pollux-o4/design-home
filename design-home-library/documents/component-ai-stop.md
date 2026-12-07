```json
{
  "schemaVersion": 1,
  "id": "component-ai-stop",
  "title": "생성 멈춤",
  "summary": "진행 중인 AI 응답 생성을 사용자가 즉시 중단할 수 있는 제어 버튼",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["멈춤", "중단", "취소", "통제", "stop", "cancel", "ai"],
  "useCases": ["방향이 어긋난 답변 즉시 중단", "긴 응답 조기 종료", "새 질문 입력 전 초기화"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-stop",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-stop\"]) .component-body",
    "parts": {}
  },
  "structure": ["전송 버튼 위치에서 전환되는 정지(Stop) 아이콘 버튼", "중단됨 상태 안내"],
  "interactions": ["스트리밍 중 클릭하면 즉시 생성을 멈추고, 그때까지 출력된 텍스트는 화면에 보존"],
  "constraints": [
    "사람-AI 상호작용의 핵심 원칙인 사용자 통제권을 보장하기 위해 생성 중에는 언제든 즉시 중단할 수 있어야 함",
    "중단 시 이미 출력된 내용을 통째로 지우지 말고 보존해 사용자가 앞부분을 활용하거나 질문을 수정할 수 있게 함",
    "중단 직후 입력창을 바로 활성화해 대기 없이 다음 질문을 보낼 수 있어야 함"
  ]
}
```

## 적용

AI가 의도와 다른 방향으로 길게 답하거나 사용자가 원하는 정보를 이미 얻었을 때, 기다리지 않고 즉시 흐름을 되찾을 수 있도록 입력창 전송 버튼 자리에 배치합니다.
