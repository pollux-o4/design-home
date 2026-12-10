```json
{
  "schemaVersion": 1,
  "id": "component-date-pickers",
  "title": "날짜 선택 방식",
  "summary": "달력, 기간, 가로 날짜 띠, 휠, 빠른 선택, 요일 반복 등 날짜를 고르는 방식 비교",
  "kind": "component",
  "category": "inputs-and-controls",
  "keywords": ["날짜 선택", "달력", "기간 선택", "데이트 피커", "date picker", "calendar", "range"],
  "useCases": ["예약·일정의 날짜 입력", "체크인·체크아웃 같은 기간 선택", "반복 요일 설정"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/date-pickers.js",
    "ui-components/js/samples/date-pickers.js",
    "ui-components/css/controls/date-pickers.css",
    "ui-components/js/samples/date-pickers.js",
    "ui-components/js/samples/calendar.js",
    "ui-components/css/controls/date-pickers.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=date-pickers",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"date-pickers\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "같은 자리에서 방식만 바꾸는 모드 전환",
    "날짜 계산을 한 곳에 모은 달력 도우미",
    "오늘 이전 날짜를 막는 비활성 규칙"
  ],
  "interactions": [
    "방향키로 하루·한 주씩 이동",
    "기간은 시작과 끝을 차례로 골라 사이를 강조",
    "요일 버튼은 눌림 상태로 반복을 표시"
  ],
  "constraints": [
    "지난 날짜와 선택 불가 날짜를 시각과 상태 모두로 막음",
    "키보드만으로 날짜를 고를 수 있어야 함",
    "선택 결과를 문장으로 알림"
  ]
}
```

## 적용

가까운 날짜를 자주 고르면 날짜 띠나 빠른 선택이, 먼 날짜나 기간이면 달력이 맞습니다. 입력 빈도와 범위에 따라 방식을 고릅니다.
