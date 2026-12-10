```json
{
  "schemaVersion": 1,
  "id": "component-tooltip",
  "title": "도움말 툴팁",
  "summary": "버튼의 의미를 짧게 보충하는 설명",
  "kind": "component",
  "category": "notifications-and-feedback",
  "keywords": ["툴팁", "도움말", "힌트", "설명", "tooltip"],
  "useCases": ["툴팁", "도움말"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/states-and-feedback.js",
    "ui-components/js/sample-definition.js",
    "ui-components/js/samples/feedback.js",
    "ui-components/css/controls/feedback.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=tooltip",
  "tags": ["minimal", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": "[data-sample-id=\"tooltip\"]",
    "parts": {}
  },
  "structure": ["트리거 버튼과 aria-describedby로 연결된 설명"],
  "interactions": ["마우스 호버와 키보드 포커스에서 표시"],
  "constraints": ["필수 정보나 조작 요소를 넣지 않음", "한 문장 이내로 작성"]
}
```

## 적용

아이콘 버튼이나 낯선 용어에 짧은 설명을 붙입니다. 터치 환경에서는 항상 보이는 보조 문구를 함께 고려합니다.
