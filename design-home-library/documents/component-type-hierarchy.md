```json
{
  "schemaVersion": 1,
  "id": "component-type-hierarchy",
  "title": "시각적 위계",
  "summary": "크기·굵기·색상 대비를 조합해 사용자가 제목, 부제, 본문, 메타 정보를 순서대로 읽게 만드는 구조",
  "kind": "component",
  "category": "typography",
  "keywords": [
    "시각적 위계",
    "정보 구조",
    "굵기",
    "대비",
    "hierarchy",
    "weight",
    "contrast",
    "typography"
  ],
  "useCases": [
    "뉴스·아티클 카드 레이아웃",
    "설정 화면의 섹션 구분",
    "제품 상세 페이지 정보 우선순위 정리"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-hierarchy",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-hierarchy\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "위계 적용 전후 비교 또는 단계별 강조 토글",
    "카테고리 라벨·제목·요약·메타 정보로 구성된 아티클 미리보기",
    "크기, 굵기(font-weight), 색상 대비를 조절하는 컨트롤"
  ],
  "interactions": ["강조 요소를 켜고 끄며 시선 흐름과 정보 스캔 속도의 차이를 확인"],
  "constraints": [
    "한 화면에서 핵심 위계는 3단계(제목·본문·보조 정보) 이내로 제한해 시선 분산을 막음",
    "크기만 키우지 말고 굵기(600~700)와 색상 명도 차이를 함께 조합해 구분력을 높임",
    "보조 정보도 최소 명도 대비 기준을 지켜 읽을 수 있는 상태를 유지"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight",
    "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
  ]
}
```

## 적용

모든 요소가 같은 크기와 굵기면 사용자는 어디부터 읽어야 할지 몰라 이탈하므로, 가장 중요한 문장만 먼저 눈에 띄도록 대비를 설계합니다.
