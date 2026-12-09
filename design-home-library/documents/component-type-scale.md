```json
{
  "schemaVersion": 1,
  "id": "component-type-scale",
  "title": "타입 스케일",
  "summary": "기준 크기와 배율(1.125~1.333)을 곱해 제목과 본문의 크기 위계를 일관되게 만드는 글자 크기 체계",
  "kind": "component",
  "category": "typography",
  "keywords": [
    "타입 스케일",
    "배율",
    "글자 크기",
    "비율",
    "type scale",
    "modular scale",
    "typography"
  ],
  "useCases": [
    "디자인 시스템 타이포 토큰 설계",
    "문서·블로그 제목 단계 구성",
    "랜딩 페이지와 앱 UI 위계 분리"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-scale",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-scale\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "배율 선택 컨트롤(Major Second 1.125 ~ Perfect Fourth 1.333)",
    "단계별 글자 크기(px/rem)와 미리보기 문장 목록",
    "각 단계의 역할을 나타내는 라벨(Display, H1~H3, Body, Caption)"
  ],
  "interactions": [
    "배율을 바꾸면 기준 크기(16px)를 중심으로 모든 단계의 크기와 비율이 즉시 재계산됨"
  ],
  "constraints": [
    "화면 목적이 UI 중심이면 1.125~1.200의 완만한 배율을, 에디토리얼·마케팅 중심이면 1.250~1.333의 뚜렷한 배율을 선택",
    "단계 간 차이가 2px 미만이면 위계가 흐려지므로 중간 단계를 건너뛰거나 배율을 높여 구분",
    "본문 기준 크기(16px) 아래로 너무 많은 단계를 두지 않아 가독성을 유지"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size",
    "https://www.w3.org/TR/css-fonts-4/"
  ]
}
```

## 적용

기준 크기에 일정한 배율을 거듭 곱해 크기를 정하면 임의의 숫자 조합보다 화면 전체의 리듬과 일관성이 자연스럽게 유지됩니다.
