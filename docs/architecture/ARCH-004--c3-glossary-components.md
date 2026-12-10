# ARCH-004 · C3 용어집

상위 지도: ARCH-001. 경계: MOD-001. 검증: UX-001.

## 번역과 큐레이션

용어집은 Design Home의 학습 콘텐츠이며 적용 가이드의 기본 자료가 아니다. `glossary/js/localization.js`는 용어별 영문 설명과 체험 문구를 조립하고 `shared/js/text-localizer.js`를 통해 텍스트와 접근성 이름만 갱신한다. 입력값·이벤트·실행 상태는 유지하며, 동적으로 바뀐 체험 안내도 같은 번역 경로를 사용한다. `entry-messages-en.js`와 `messages-en.js`는 이 학습 프로젝트가 소유한다. `tests/glossary-localization.test.mjs`는 실제 EN/KO 전환·목록·상세·체험·새로고침을 검증한다.

용어집은 Patterns 샘플을 1:1로 모두 담는다. AI와 학습자가 이 목록 하나에서 패턴을 고르므로 빠진 샘플이 없어야 한다. `glossary/js/pattern-glossary.js`가 카탈로그를 한 번 순회해 샘플마다 용어를 만들고, 모듈별 분류(UI·UX·모션)와 기본 도식은 그 파일의 표가 정한다. 용어의 한 줄 정의(한·영)와 이름·도식 재정의는 `pattern-terms.js`가 Patterns id를 키로 소유하고, 샘플 안 문구의 영어는 `messages-en-patterns.js`가 원문 그대로를 키로 소유한다(정확 일치만, 부분 치환에서 제외). `catalog.js`는 용어집 고유 UX 원리와 모션 데모만 더한다. `createGlossarySource`가 용어집 소유 데모와 Patterns를 하나의 조회 원본으로 합치므로 고유 데모 id는 Patterns id와 겹치면 안 된다. `tests/glossary-contract.test.mjs`가 브라우저 없이 같은 조립을 실행해 빠진 샘플·정의·영문, 한글이 섞인 영문 용어, 중복 id를 커밋(관련 파일 변경 시)·푸시·CI에서 잡는다. 목록과 각 행은 이름·영문 용어·정의·Patterns id를 Markdown으로 복사한다(`term-clipboard.js`, 공용 `shared/js/clipboard.js`). 피츠·힉·근접성의 원리별 비교 실험만 `glossary/js/ux-demos.js`가 소유하며 같은 수명주기 scope로 해제한다.

## 경로·화면·모션 모듈

`route.js`의 해시 경로가 분류·용어 상세·검색의 원본이다. `app.js`는 접힌 UI/UX 분류, 세 열 표, 한 번에 하나의 행 내 체험, 고유 주소의 상세 화면을 조립한다. 검색은 두 분류를 함께 탐색한다. 도식은 `visual.js`, 반응형 표시와 체험 영역 스타일은 `css/glossary.css`가 소유한다. 체험을 바꾸거나 화면을 떠나면 이전 이벤트·타이머·레이어를 해제하고 BFCache 복원 시 다시 연결한다. 정적 호스트에서도 같은 상대 경로와 해시 주소를 사용한다.

용어집 app은 경로·상태·수명주기를 조립하고 list-view는 목록과 표를 표시한다. motion-definitions는 프레임·기본 용어, motion-demos는 조립을 소유한다.
