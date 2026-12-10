```json
{
  "schemaVersion": 1,
  "id": "component-ai-citations",
  "title": "출처 인용",
  "summary": "AI 답변의 근거가 된 문서·웹 페이지를 인라인 번호와 하단 출처 목록으로 연결하는 검증 UI",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["출처", "인용", "근거", "검증", "RAG", "citations", "sources", "ai"],
  "useCases": ["검색 증강 생성(RAG) 답변 검증", "사내 문서·법률·의학 Q&A", "리서치 요약 보고서"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-citations",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-citations\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "문장 끝에 붙는 각주 번호 배지([1], [2])",
    "원문 제목·도메인·발췌문을 보여주는 하단 출처 카드 목록"
  ],
  "interactions": [
    "인라인 번호 클릭 또는 호버 시 해당 출처 카드가 강조되거나 원문 미리보기가 열림"
  ],
  "constraints": [
    "AI가 생성한 주장을 사용자가 직접 원문과 대조해 검증할 수 있어야 하므로, 출처 링크는 실제 참조한 문서와 정확히 일치해야 함",
    "근거가 부족하거나 출처 간 상충이 있을 때는 단정적 어조 대신 불확실성을 함께 표시",
    "출처 배지는 본문 읽기를 방해하지 않도록 작고 일관된 스타일을 유지하되 터치·클릭 영역은 충분히 확보"
  ]
}
```

## 적용

사실 확인이 중요한 검색형 AI나 사내 지식 기반 어시스턴트에서 환각 위험을 낮추고 사용자가 한 번의 클릭으로 원문을 검증할 수 있게 합니다.
