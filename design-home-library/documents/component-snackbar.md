```json
{
  "schemaVersion": 1,
  "id": "component-snackbar",
  "title": "실행 취소 스낵바",
  "summary": "삭제 결과를 알리고 바로 되돌릴 수 있는 피드백",
  "kind": "component",
  "category": "notifications-and-feedback",
  "keywords": ["스낵바", "실행 취소", "되돌리기", "삭제 알림", "snackbar", "undo"],
  "useCases": ["스낵바", "실행 취소"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/popups-and-layers.js",
    "ui-components/js/sample-definition.js",
    "ui-components/js/samples/feedback.js",
    "ui-components/js/samples/notify.js",
    "ui-components/css/controls/feedback.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=snackbar",
  "tags": ["minimal", "feedback"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": "[data-sample-id=\"snackbar\"]",
    "parts": {}
  },
  "structure": ["삭제 대상·삭제 버튼·화면 하단 알림과 실행 취소 버튼"],
  "interactions": [
    "삭제하면 항목을 숨기고 알림을 표시",
    "실행 취소로 항목을 복원하고 삭제 버튼에 포커스 복귀",
    "포인터·포커스가 머무는 동안 자동 닫힘을 멈춤"
  ],
  "constraints": ["행동 버튼은 하나만 둠", "되돌릴 수 없는 작업에는 확인 대화상자를 사용"]
}
```

## 적용

토스트와 같은 위치·모양을 쓰되, 방금 한 작업을 되돌릴 수 있을 때 사용합니다. 실행 취소 시간 동안은 실제 삭제를 미루거나 복원 경로를 보장합니다.
