```json
{
  "schemaVersion": 1,
  "id": "component-type-fluid",
  "title": "유동 타이포그래피 (clamp)",
  "summary": "clamp()와 컨테이너 단위(cqi)를 사용해 미디어 쿼리 없이도 화면이나 카드 크기에 맞춰 글자 크기를 부드럽게 조절하는 기법",
  "kind": "component",
  "category": "typography",
  "keywords": [
    "유동 타이포그래피",
    "반응형",
    "clamp",
    "컨테이너 쿼리",
    "fluid typography",
    "cqi",
    "typography"
  ],
  "useCases": [
    "모바일~데스크톱 반응형 히어로 제목",
    "사이드바와 메인 영역에 동시에 쓰이는 재사용 카드",
    "미디어 쿼리 없는 컴포넌트 단위 스케일링"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-fluid",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-fluid\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "컨테이너 너비 조절 슬라이더(320px~900px)",
    "clamp(최소, 선호, 최대) 계산식과 현재 계산된 글자 크기(px) 표시",
    "container-type: inline-size가 적용된 카드 미리보기"
  ],
  "interactions": [
    "슬라이더로 컨테이너 폭을 늘리고 줄이며 글자 크기가 최소·최대 한계 안에서 연속적으로 변하는 과정을 확인"
  ],
  "constraints": [
    "clamp()의 선호 값에 vw나 cqi만 쓰면 브라우저 확대(zoom)가 막힐 수 있으므로 1rem + 2cqi처럼 rem을 반드시 더함",
    "최소값(min)과 최대값(max)을 명확히 지정해 320px 모바일에서 너무 작아지거나 초대형 화면에서 과도하게 커지지 않게 제한",
    "페이지 전체가 아니라 재사용 카드 내부라면 뷰포트(vw) 대신 컨테이너 단위(cqi)를 사용해 배치 위치에 독립적으로 반응하게 함"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries"
  ]
}
```

## 적용

브레이크포인트마다 `font-size`를 따로 덮어쓰는 대신 `clamp(1.25rem, 1rem + 2.5cqi, 2.25rem)`처럼 상한·하한을 정해두면 어떤 너비에서도 자연스럽게 크기가 이어집니다.
