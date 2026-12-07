```json
{
  "schemaVersion": 1,
  "id": "component-ai-copy",
  "title": "응답 복사",
  "summary": "AI 답변 전체 또는 코드 블록을 클립보드에 복사하고 완료 상태를 알리는 액션",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["복사", "클립보드", "내보내기", "copy", "clipboard", "ai"],
  "useCases": ["생성된 이메일·문서 초안 복사", "코드 스니펫 복사", "요약 결과 공유"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-copy",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-copy\"]) .component-body",
    "parts": {}
  },
  "structure": ["복사 아이콘 버튼", "복사 완료 시 일시적으로 바뀌는 체크 아이콘 및 '복사됨' 라벨"],
  "interactions": [
    "클릭 시 텍스트를 클립보드에 복사하고 2초간 완료 피드백을 표시한 뒤 원래 상태로 복귀"
  ],
  "constraints": [
    "응답이 아직 스트리밍 중일 때는 불완전한 내용이 복사되지 않도록 완료 후 활성화하거나 현재까지 내용임을 명확히 함",
    "마크다운 서식이나 불필요한 안내 문구 없이 사용자가 실제로 붙여넣을 본문 위주로 깔끔하게 복사",
    "클립보드 권한 오류 시 실패 안내와 수동 선택 가이드를 제공"
  ]
}
```

## 적용

사용자가 AI의 결과물을 외부 문서·에디터·메신저로 옮겨 쓰는 가장 빈번한 후속 작업을 한 번의 클릭으로 끝낼 수 있도록 응답 하단 액션 바에 배치합니다.
