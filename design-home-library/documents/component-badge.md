```json
{
  "schemaVersion": 1,
  "id": "component-badge",
  "title": "상태·개수 배지",
  "summary": "짧은 상태와 확인하지 않은 개수를 표시하는 배지",
  "kind": "component",
  "category": "notifications-and-feedback",
  "keywords": ["배지", "뱃지", "알림 개수", "상태 표시", "badge"],
  "useCases": ["배지", "알림 개수"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/states-and-feedback.js",
    "ui-components/js/sample-definition.js",
    "ui-components/js/samples/feedback.js",
    "ui-components/css/controls/feedback.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=badge",
  "tags": ["minimal", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": "[data-sample-id=\"badge\"]",
    "parts": {}
  },
  "structure": ["아이콘 버튼 위 개수 배지와 의미 색상의 상태 배지"],
  "interactions": ["개수는 버튼의 접근성 이름에 포함"],
  "constraints": ["색상과 텍스트를 함께 사용", "개수가 많으면 99+처럼 축약"]
}
```

## 적용

목록 항목의 상태나 새 알림 개수를 짧게 보여줍니다. 숫자는 시각 표시와 접근성 이름이 같은 값을 갖도록 연결합니다.
