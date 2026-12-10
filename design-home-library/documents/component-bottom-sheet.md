```json
{
  "schemaVersion": 1,
  "id": "component-bottom-sheet",
  "title": "작업 선택 바텀시트",
  "summary": "화면 하단에서 현재 항목의 작업을 고르는 시트",
  "kind": "component",
  "category": "notifications-and-feedback",
  "keywords": ["바텀시트", "하단 시트", "더보기", "액션 시트", "bottom sheet", "action sheet"],
  "useCases": ["바텀시트", "더보기 메뉴"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/popups-and-layers.js",
    "ui-components/js/sample-definition.js",
    "ui-components/js/samples/layers.js",
    "ui-components/css/controls/layers.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=bottom-sheet",
  "tags": ["minimal", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": "dialog.sample-sheet",
    "openSelector": "[data-open-dialog]",
    "parts": {}
  },
  "structure": ["손잡이·제목·작업 목록·취소 버튼"],
  "interactions": [
    "작업을 고르면 시트를 닫고 결과를 알림으로 안내",
    "Escape·바깥 클릭·취소로 닫고 열기 버튼에 포커스 복귀"
  ],
  "constraints": ["작업은 3~5개로 제한", "삭제처럼 위험한 작업은 위험 색상과 마지막 순서로 배치"]
}
```

## 적용

모바일에서 손이 닿기 쉬운 하단에 작업을 모읍니다. 데스크톱의 설정 패널은 드로어를 사용합니다.
