```json
{
  "schemaVersion": 1,
  "id": "component-login-methods",
  "title": "로그인 방식",
  "summary": "소셜, 인증번호, 매직 링크, 패스키, 얼굴, 지문, PIN, QR, 로그인 유지 9가지 로그인 방식 비교",
  "kind": "component",
  "category": "flows",
  "keywords": [
    "로그인",
    "인증번호",
    "OTP",
    "패스키",
    "생체 인증",
    "PIN",
    "QR 로그인",
    "sign in",
    "passkey"
  ],
  "useCases": [
    "서비스에 맞는 로그인 방식 고르기",
    "인증번호·PIN 입력 칸 설계",
    "비밀번호 없는 로그인 도입"
  ],
  "sourcePath": "ui-components/index.html",
  "sources": [
    "ui-components/js/components/sign-in.js",
    "ui-components/js/components/flow-markup.js",
    "ui-components/js/samples/flows.js",
    "ui-components/js/samples/cell-input.js",
    "ui-components/css/controls/flows.css"
  ],
  "previewPath": "/ui-components/index.html?view=specimen&component=login-methods",
  "tags": ["practical"],
  "viewport": {
    "width": 1024,
    "height": 900
  },
  "capture": {
    "selector": ".component-card:has([data-comp-id=\"login-methods\"]) .component-body",
    "parts": {}
  },
  "structure": [
    "같은 휴대폰 화면에서 방식만 바꾸는 모드 전환",
    "인증번호와 PIN이 함께 쓰는 숫자 칸 입력",
    "방식마다 확인 규칙을 가진 전략 표"
  ],
  "interactions": [
    "숫자를 입력하면 다음 칸으로, 빈 칸에서 백스페이스를 누르면 앞 칸으로 이동",
    "인증번호를 붙여넣으면 숫자만 골라 칸에 나눠 채움",
    "칸이 다 차지 않으면 로그인하지 않고 이유를 알림"
  ],
  "constraints": [
    "입력한 숫자는 저장하거나 출력하지 않음",
    "생체·패스키는 실패 시 다른 방식으로 넘어갈 길을 둠",
    "숫자 칸은 inputmode와 one-time-code 자동 완성을 지원"
  ]
}
```

## 적용

로그인 방식은 사용 빈도와 보안 요구에 맞춥니다. 자주 쓰는 앱은 생체·패스키로 마찰을 줄이고, 처음 쓰는 사람에게는 인증번호나 소셜처럼 익숙한 방식을 함께 둡니다.
