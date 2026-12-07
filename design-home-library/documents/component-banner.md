```json
{
  "schemaVersion": 1,
  "id": "component-banner",
  "title": "정기 점검 배너",
  "summary": "화면 상단에서 지속되는 중요 안내를 읽고 닫는 배너",
  "kind": "component",
  "category": "notifications-and-feedback",
  "keywords": ["배너", "공지", "점검", "안내", "banner", "callout"],
  "useCases": ["배너", "공지"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/states-and-feedback.js",
    "ui-components/js/sample-definition.js",
    "ui-components/js/samples/feedback.js",
    "ui-components/css/controls/feedback.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=alert-banner",
  "tags": ["minimal", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": "[data-sample-id=\"alert-banner\"]",
    "parts": {}
  },
  "structure": ["아이콘·제목·설명·닫기 버튼"],
  "interactions": ["닫기 버튼으로 배너를 숨기고 상태 문구로 결과를 안내"],
  "constraints": ["색상과 함께 아이콘·텍스트로 의미를 전달", "작업을 막지 않는 안내에만 사용"]
}
```

## 적용

토스트처럼 사라지지 않아야 하는 안내에 사용합니다. 사용자가 읽은 뒤 직접 닫고, 닫은 상태는 실제 서비스에서 저장합니다.
