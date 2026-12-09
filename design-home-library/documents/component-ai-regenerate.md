```json
{
  "schemaVersion": 1,
  "id": "component-ai-regenerate",
  "title": "다시 생성",
  "summary": "같은 질문에 대해 새로운 답변을 생성하고 이전 버전과 넘겨 비교하는 컨트롤",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["다시생성", "재생성", "버전", "비교", "regenerate", "retry", "ai"],
  "useCases": ["답변 품질이 아쉬울 때 재시도", "여러 초안 비교 선택", "오류 응답 복구"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-regenerate",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-regenerate\"]) .component-body",
    "parts": {}
  },
  "structure": ["다시 생성 아이콘 버튼", "이전/다음 버전 전환 화살표와 인덱스 표시(예: 2 / 3)"],
  "interactions": [
    "다시 생성 클릭 시 새 응답을 추가하고, 좌우 화살표로 이전 버전과 새 버전을 오가며 비교"
  ],
  "constraints": [
    "재생성 시 기존 답변을 덮어써서 날리지 말고 이전 버전을 보존해 사용자가 더 나은 버전을 선택할 수 있게 함",
    "현재 보고 있는 버전 번호(예: 1/2)를 명확히 표시해 혼동을 방지",
    "후속 대화가 이어진 상태에서 이전 버전을 바꾸면 대화 맥락이 달라질 수 있음을 안내하거나 분기 처리"
  ]
}
```

## 적용

확률적 생성 모델의 특성상 첫 번째 답변이 최선이 아닐 수 있으므로, 사용자가 질문을 다시 입력하지 않고도 대안을 탐색하고 이전 결과와 비교할 수 있게 합니다.
