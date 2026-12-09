```json
{
  "schemaVersion": 1,
  "id": "component-first-run-flow",
  "title": "첫 실행 흐름",
  "summary": "시작 화면, 소개 3장, 알림 요청, 약관 동의, 프로필, 관심사, 환영 화면으로 이어지는 첫 실행 9단계",
  "kind": "component",
  "category": "flows",
  "keywords": [
    "온보딩",
    "첫 실행",
    "약관 동의",
    "전체 동의",
    "관심사 선택",
    "onboarding",
    "first run",
    "terms"
  ],
  "useCases": ["새 앱의 첫 실행 경험 설계", "가입 직후 개인화 정보 수집", "약관 동의 화면"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/flows.js",
    "ui-components/js/samples/flows.js",
    "ui-components/css/controls/flows.css",
    "ui-components/js/components/flow-markup.js",
    "ui-components/js/samples/flow.js"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=first-run-flow",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"first-run-flow\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "휴대폰 화면과 9단계 단계 지도",
    "건너뛰기가 있는 소개 화면",
    "하위 항목에서 파생되는 '전체 동의'와 필수 항목 검사"
  ],
  "interactions": [
    "다음·건너뛰기·뒤로 버튼으로 단계 이동",
    "필수 약관을 모두 체크해야 다음으로 진행",
    "입력한 이름으로 환영 화면이 인사"
  ],
  "constraints": [
    "소개 화면은 언제든 건너뛸 수 있게 함",
    "'전체 동의'는 하위 항목의 상태에서 계산하고 선택 항목을 필수처럼 강요하지 않음",
    "첫 실행에서 묻는 것은 지금 꼭 필요한 정보로 제한"
  ]
}
```

## 적용

첫 실행은 사용자가 가치를 느끼기 전에 떠나기 쉬운 구간입니다. 단계 수를 줄이고, 건너뛸 수 있는 것은 건너뛰게 하며, 묻는 이유를 화면마다 한 줄로 밝힙니다.
