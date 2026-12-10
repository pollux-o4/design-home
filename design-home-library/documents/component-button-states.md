```json
{
  "schemaVersion": 1,
  "id": "component-button-states",
  "title": "버튼 상태",
  "summary": "기본·로딩·성공·오류·선택·비활성 상태를 한 버튼의 속성과 시각 변화로 전달하는 패턴",
  "kind": "component",
  "category": "inputs-and-controls",
  "keywords": ["버튼", "상태", "로딩", "비활성", "선택", "button", "states", "aria-busy"],
  "useCases": ["폼 제출 진행 상태 표시", "토글 가능한 액션 버튼", "오류 후 재시도 유도"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/interactions.js",
    "ui-components/js/samples/feedback.js",
    "ui-components/css/controls/feedback.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=button-states",
  "tags": ["practical", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"button-states\"]) .component-body",
    "parts": {}
  },
  "structure": ["상태 전환 대상 버튼", "상태별 라벨 및 아이콘", "스크린리더 안내용 live region"],
  "interactions": [
    "상태 전환 시 aria-busy·aria-pressed·disabled 속성을 함께 갱신",
    "로딩 중 중복 클릭을 방지하고 완료 시 결과 상태를 안내"
  ],
  "constraints": [
    "색상만으로 상태를 구분하지 말고 텍스트 라벨과 ARIA 속성을 병기",
    "로딩·완료 전환 시 버튼 너비가 급격히 흔들리지 않도록 최소 너비를 유지",
    "비활성 사유가 중요할 때는 주변 안내 문구로 이유를 설명"
  ]
}
```

## 적용

폼 제출이나 비동기 액션처럼 즉각적인 피드백이 필요한 버튼에 적용합니다. 참고: [WAI-ARIA Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [MDN aria-busy](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-busy).
