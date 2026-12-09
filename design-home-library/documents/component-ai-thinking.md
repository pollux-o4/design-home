```json
{
  "schemaVersion": 1,
  "id": "component-ai-thinking",
  "title": "생각 중 표시",
  "summary": "첫 토큰이 나오기 전 추론·검색·도구 실행 단계를 시각적으로 알리는 상태 표시",
  "kind": "component",
  "category": "ai-interface",
  "keywords": ["생각중", "추론", "로딩", "대기", "thinking", "reasoning", "ai"],
  "useCases": ["추론 모델 대기 화면", "외부 검색·도구 호출 진행 안내", "복잡한 분석 요청 처리"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/ai-interface.js",
    "ui-components/js/samples/ai-interface.js",
    "ui-components/css/controls/ai-interface.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=ai-thinking",
  "tags": ["feedback", "practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"ai-thinking\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "펄스 애니메이션 또는 단계 라벨('자료 검색 중…', '정리 중…')",
    "선택적으로 접고 펼 수 있는 추론 요약 영역"
  ],
  "interactions": [
    "처리 단계가 바뀔 때 상태 문구가 갱신되며, 응답이 시작되면 자연스럽게 본문으로 전환"
  ],
  "constraints": [
    "단순 스피너만 오래 돌리면 멈춘 것처럼 보이므로 현재 수행 중인 단계(검색, 분석 등)를 구체적으로 알려 불확실성을 낮춤",
    "내부 추론 과정이 길어질 때는 기본 접힘 상태로 두고 사용자가 원할 때만 펼쳐 볼 수 있게 구성",
    "실제 처리가 진행 중이지 않은데도 인위적인 지연이나 가짜 생각 중 애니메이션을 넣지 않음"
  ]
}
```

## 적용

응답 시작까지 몇 초 이상 걸리는 추론 작업이나 도구 호출이 포함된 요청에서 사용자의 이탈을 막고 진행 상황을 투명하게 공유할 때 사용합니다.
