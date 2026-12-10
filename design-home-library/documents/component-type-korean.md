```json
{
  "schemaVersion": 1,
  "id": "component-type-korean",
  "title": "한글 줄바꿈 (keep-all)",
  "summary": "word-break: keep-all을 적용해 한글 단어가 음절 단위로 쪼개지지 않고 어절 단위로 자연스럽게 줄바꿈되게 하는 설정",
  "kind": "component",
  "category": "typography",
  "keywords": ["한글 줄바꿈", "어절", "word-break", "keep-all", "korean", "typography"],
  "useCases": [
    "모바일·좁은 카드 내 한글 제목과 본문",
    "버튼·배지·내비게이션 라벨",
    "반응형 웹의 한국어 타이포그래피 기본값"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/typography.js",
    "ui-components/js/samples/typography.js",
    "ui-components/css/controls/typography.css",
    "shared/css/interface.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=type-korean",
  "tags": ["typography", "practical", "precise"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"type-korean\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "word-break: normal 과 keep-all 전환 토글",
    "컨테이너 너비 조절 슬라이더",
    "한글·영문 혼합 문장의 줄바꿈 비교 영역"
  ],
  "interactions": ["normal과 keep-all을 전환하고 너비를 좁혀가며 단어 끊김 차이를 확인"],
  "constraints": [
    "한글 UI에서는 word-break: keep-all을 기본으로 두어 단어가 중간에 잘려 읽기가 끊기는 현상을 방지",
    "긴 영문 URL이나 연속 문자열이 좁은 화면(320px)을 넘치지 않도록 overflow-wrap: break-word를 함께 선언",
    "컨테이너가 매우 좁을 때 keep-all만 쓰면 오른쪽 여백이 울퉁불퉁해질 수 있으므로 여백과 폭을 함께 점검"
  ],
  "references": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/word-break",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap"
  ]
}
```

## 적용

브라우저 기본값(`normal`)에서는 한글이 한 글자씩 잘려 의미 파악이 어려워지므로 `word-break: keep-all; overflow-wrap: break-word;` 조합을 표준으로 사용합니다.
