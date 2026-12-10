```json
{
  "schemaVersion": 1,
  "id": "component-coach-mark",
  "title": "기능 안내 코치마크",
  "summary": "처음 보는 기능을 순서대로 짚어 안내하는 온보딩",
  "kind": "component",
  "category": "notifications-and-feedback",
  "keywords": ["코치마크", "온보딩", "둘러보기", "가이드 투어", "coach mark", "onboarding"],
  "useCases": ["코치마크", "온보딩"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/states-and-feedback.js",
    "ui-components/js/sample-definition.js",
    "ui-components/js/samples/feedback.js",
    "ui-components/css/controls/feedback.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=coach-mark",
  "tags": ["minimal", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"coach-mark\"]) .component-body",
    "openSelector": "[data-coach-start]",
    "parts": {}
  },
  "structure": ["강조된 대상·말풍선·단계 표시·건너뛰기와 다음 버튼"],
  "interactions": [
    "다음으로 단계 이동, 마지막 단계는 완료",
    "건너뛰기·Escape로 종료하고 시작 버튼에 포커스 복귀"
  ],
  "constraints": ["3단계 이내로 제한", "언제든 건너뛸 수 있게 함"]
}
```

## 적용

새 기능이나 첫 방문 화면에서 핵심 위치만 짚습니다. 완료·건너뛰기 여부는 실제 서비스에서 저장해 다시 띄우지 않습니다.
