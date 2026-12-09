# m06 흐름 상태 기계 (첫 실행 · 권한 · 로그인)

덮는 세트: 첫 화면 9(#2), 권한 9(#6), 로그인 9(#11).

## 인터페이스

- `flow.js`: `createFlow(scope, root, { initial, states, on })`. `states = { name: { view, next: { event: target } } }` 표(State 패턴). 화면은 `data-view` 패널 표시만 바꾸고, 전이마다 `announce`.
- 권한 흐름 하나로 9개를 덮는다: `idle → preprompt → system → (granted | limited | denied) → denied → settings → reprompt`. 알림·위치·카메라는 같은 기계에 **문구 데이터만** 다르다.
- 로그인: `method` 표(social, otp, magic, passkey, face, touch, pin, qr, remember)마다 `{ view, verify }` 전략. OTP·PIN은 공통 "칸 입력" 컴포넌트 하나(자동 다음 칸, 붙여넣기 분배, 백스페이스 이전 칸).
- 첫 실행: splash → onboarding(캐러셀 재사용) → permission(위 기계 재사용) → terms(전체 동의 = 하위 체크 파생) → profile → welcome(success-burst 재사용).

## 안전

- 실제 권한 API·생체 인증·인증번호 발송은 호출하지 않는다(시뮬레이션). 화면에 "학습용 예시" 표기.
- 비밀번호·OTP 값은 저장·출력하지 않는다.

## 복잡도

- 전이는 표 조회 O(1). 패널은 정의 시 1회 생성.
