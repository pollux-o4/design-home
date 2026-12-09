```json
{
  "schemaVersion": 1,
  "id": "component-chart-heatmap",
  "title": "히트맵",
  "summary": "2차원 격자 셀의 명도·채도 농도로 빈도와 밀집 패턴을 시각화하는 차트",
  "kind": "component",
  "category": "data-viz",
  "keywords": ["히트맵", "잔디", "밀도", "패턴", "격자", "heatmap", "chart", "data visualization"],
  "useCases": ["요일·시간대별 접속량", "연간 활동 기록(커밋·출석)", "지역·구간별 발생 빈도"],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/data-viz.js",
    "ui-components/js/samples/data-viz.js",
    "ui-components/css/controls/data-viz.css",
    "ui-components/css/controls/mock-card.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=chart-heatmap",
  "tags": ["practical", "motion"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"chart-heatmap\"]) .component-body",
    "parts": {}
  },
  "structure": ["행·열 라벨이 있는 격자 셀", "값의 크기를 나타내는 색상 농도 범례(적음~많음)"],
  "interactions": [
    "셀 호버 또는 포커스 시 해당 좌표의 정확한 수치와 날짜·시간 정보를 툴팁으로 표시"
  ],
  "constraints": [
    "단순 색상 변화보다 명도(밝기) 단계가 뚜렷한 단일 색조 스케일을 써서 색각 이상자도 강약을 구분할 수 있게 함",
    "색상 농도만으로는 정확한 값을 알 수 없으므로 범례 구간과 셀별 툴팁·텍스트 요약을 제공",
    "무지개(Rainbow) 팔레트는 인접 구간 대비가 왜곡되므로 지양"
  ]
}
```

## 적용

요일과 시간대 조합처럼 두 축이 만나는 지점의 집중도나 반복 패턴을 한눈에 찾아내야 할 때 사용합니다.
