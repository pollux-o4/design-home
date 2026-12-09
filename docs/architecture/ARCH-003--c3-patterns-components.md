# ARCH-003 · C3 Patterns

상위 지도: ARCH-001. 경계: MOD-001. 검증: UX-001.

## 샘플 정의와 동작

`ui-components/js/sample-definition.js`의 Definition Factory가 실제 HTML과 공식 문서 연결을 소유한다. 코드 복사 창과 별도 예제 생성 파이프라인은 두지 않는다. 카테고리 파일은 선언적 정의를 등록하고, `canvas-renderer.js`는 전달받은 `mount` 함수를 통해 조작을 연결한다. 표시 코드에 전역 핸들러나 인라인 스타일을 넣지 않는다.

`samples/runtime.js`의 Strategy 등록표는 폼·선택·탐색·레이어·피드백·순서 변경 동작을 연결한다. 각 동작은 샘플 루트와 수명주기 scope만 받는다. `lifecycle.js`는 이벤트 중단·타이머 취소·레이어 해제를 소유하며 카테고리 또는 검색 변경 시 렌더러가 이를 해제한다. 피드 로딩 상태는 인스턴스 내부에 있고, 기존 피드 호출 함수는 조립 진입점의 호환 Adapter로만 유지한다.

선택 Command는 탭·분할 선택·메뉴의 선택 상태와 본문 갱신을 한 곳에서 처리한다. 알림 Command는 표시·자동 닫기·실행 취소를 소유한다. 캐러셀·통합 메뉴·페이지네이션 데이터는 `samples/data.js`가 소유하며 표시와 상태를 별도로 복제하지 않는다. 샘플 스타일은 `css/controls/`에서 책임별로 나누고 의미별 색상은 공통 interface 토큰을 사용한다.

사이드바 샘플은 본문과 같은 레이아웃의 지속형 탐색 영역을 보여주고, 드로어 샘플은 열기·닫기·Escape가 있는 오버레이 패널을 보여준다. 사이드바의 모양·레이아웃과 드로어의 표시 방식이 구분되도록 시연 맥락을 제공한다.

## 탐색과 보기

`pattern-topics/`의 카테고리별 정의는 학습 분야와 세부 주제가 참조하는 원본 샘플 ID를 소유하고, `pattern-taxonomy.js`가 등록된 정의를 연결한다. 모션·접근성에서 기존 샘플을 다시 연결하지만 HTML·동작·스타일을 복제하지 않는다. `pattern-route.js`의 해시 경로가 분야·세부 주제·검색 상태의 단일 원본이다. `pattern-navigation.js`는 경로 검증과 세션별 마지막 세부 주제 복원을 소유하고 명시적인 URL로 반영한다. 브라우저 history 이벤트가 같은 URL을 중복 전달하면 다시 렌더링하지 않는다. 조립 진입점은 이 탐색 계약을 화면에 연결한다.

`pattern-tree.js`는 상위 분야와 세부 바로가기를, `pattern-overview.js`는 처음 표시되는 분야 목록을 소유한다. `disclosure.js`는 포커스·inert·열림 상태·중단 가능한 높이 전환·동작 줄이기를 처리한다. 호출자가 단계별 단일 선택을 결정한다. 렌더러는 같은 분야에서 세부 주제만 바뀌면 기존 샘플을 재생성하지 않으며, 분야 또는 검색 결과가 바뀔 때만 수명주기를 해제한다. 링크·키보드·뒤로가기·새로고침이 같은 탐색 상태를 사용한다.

`pattern-viewport.js`는 스크롤과 취소 가능한 포커스 인계를 담당한다. 렌더러가 제공하는 대상·전환 완료 계약만 사용하며 내부 DOM ID나 애니메이션 선택자를 알지 않는다. 아코디언은 다음 열림 상태를 콜백으로 전달하고 ARIA는 상태의 표시 결과로만 사용한다. 렌더러는 샘플 해제와 함께 전환을 취소한다. 검색 포커스 동작은 조립 지점에서 주입한다.

Patterns의 종류별 분류는 `pattern-topics/*`, UX 관점의 원칙 분류는 `pattern-principles.js`가 원본 샘플 ID를 참조한다. `pattern-taxonomy.js`는 두 탐색 투영을 같은 카탈로그에 연결한다. 보기 기준은 `pattern-route.js`의 `view`가 소유하고, `pattern-view-switcher.js`는 네이티브 라디오 선택을 URL에 전달한다. 트리·개요·검색·브레드크럼은 현재 보기 기준을 유지하며 예제의 마크업과 동작은 복제하지 않는다.

`pattern-taxonomy.js`의 `sections`가 분야를 상위 묶음 4개로 나누는 단일 원본이다. 분야 순서와 개수는 이 표에서 파생하며, 트리와 개요는 묶음이 바뀌는 지점에 제목만 넣는다. 원칙 보기는 묶음 없이 평면으로 둔다.

주제 선택 정책은 `pattern-route.js`의 `selectPatternGroup`이 소유하며 아코디언과 숏컷이 같은 선택 명령을 사용한다.

## 학습 분야별 모듈

모션 정의·동작·스타일은 원리와 전환(`motion-foundations`), 공간과 스크롤(`motion-spatial`), 감각적인 표현(`motion-expressive`)으로 나뉜다. 등록한 정의는 한 번만 존재하고 학습 분류에서 ID로 연결한다. `motion-controller.js`는 공통 WAAPI 재생·대상별 중단·완료·scope 해제와 동작 줄이기·숨김을 처리한다. 표시 효과가 생략되거나 취소되어도 최종 데이터와 상태 변경은 각 샘플이 보장한다. RAF 수치 보간과 스크롤·포인터 직접 조작은 해당 동작 모듈이 소유한다.

화면 구조와 탐색은 `layout-patterns`, 표와 복합 입력은 `data-patterns`, 직접 검증할 접근성 예제는 `accessibility-patterns`의 정의·동작·스타일이 소유한다. 업무 예제의 선언은 `components/workflow-patterns.js`, 동작의 공개 조립은 `samples/workflow-patterns.js`가 맡으며 내부 편집·선택·명령과 진행·저장·알림은 각각 `workflow-interactions.js`와 `workflow-feedback.js`로 나뉜다. 공통 scope와 의미별 토큰을 사용하고 상태를 DOM 외부의 전역 저장소에 복제하지 않는다.

같은 샘플을 여러 학습 분야에 연결할 때 카테고리별 원본 ID만 참조한다. 같은 카테고리에서는 한 번만 배치해 입력·레이어의 DOM ID를 중복 생성하지 않는다. 정의 helper는 이름 있는 객체로 Factory를 호출한다.

테이블은 네이티브 행·열 관계와 정렬 상태를 제공하고 좁은 컨테이너에서는 본문 안의 가로 스크롤과 안내를 사용한다. 계층 목록은 네이티브 details, 명령 팔레트는 네이티브 dialog와 실제 버튼 포커스를 사용한다. 저장·연결·비동기 작업은 명시적인 카드 내부 시뮬레이션이며 scope가 타이머를 해제한다. 자동 저장은 새 입력마다 이전 작업을 취소하고 버전을 검증한다. 적응형 사이드바는 화면 축소로 숨겨지는 포커스를 메뉴 버튼으로 복원한다.

상태 변형 예제는 `components/state-morphing.js`의 정의, `samples/state-morphing.js`의 상태·취소·포커스 처리, `controls/state-morphing.css`의 표현으로 나뉜다. 재생·전송은 명시적인 로컬 시뮬레이션이며 타이머는 기존 scope가 해제한다. 원칙별 그룹은 같은 카테고리 내 샘플 ID를 중복 배치하지 않아 캐시된 DOM의 ID와 동작을 격리한다.

목업 화면(`mock-screens`·`mock-surfaces`·`mock-heroes`), 포인터 효과(`pointer-effects`), 흐름(`flows`·`sign-in`), 변형 갤러리(`galleries`), 날짜 선택(`date-pickers`)도 같은 정의·동작·표현 3분할을 따르고 공용 샘플 엔진만 조합한다.

다크 패턴(`dark-patterns`)·심리와 편향(`cognitive-biases`)·제스처(`gestures`)는 각각 정의(`components/`)·Strategy 맵 동작(`samples/`)·표현(`css/controls/`)·분류(`pattern-topics/`)로 나뉜다. 한 동작 모듈이 샘플 ID로 전략을 고르고, 제스처는 단일 포인터 추적 Template과 키보드·버튼 대안을 함께 제공한다. 모든 모션은 동작 줄이기 설정에서 생략되며 최종 상태는 유지한다.

## 공용 샘플 엔진

여러 샘플이 같은 동작을 쓰면 엔진 하나와 데이터 표로 표현한다. 새 항목은 표에 행을 더하고, 엔진 코드는 바꾸지 않는다.

| 엔진        | 위치                                                     | 소유하는 규칙                                                                    |
| ----------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 정의 팩토리 | `sample-definition.js`                                   | 샘플 마크업 감싸기, 상태 알림 영역(`status: true`), 용어집·라이브러리 메타 전달  |
| 수명주기    | `samples/lifecycle.js`                                   | `on`·`later`·`every`·`own` 해제, `announce`                                      |
| 모드 전환   | `samples/sample-kit.js` `modeSwitch`                     | `[data-mode-switch]` 버튼의 `aria-pressed`·방향키, `data-mode-panel` 표시        |
| 클릭 위임   | `samples/sample-kit.js` `delegate`                       | 루트당 클릭 리스너 하나, 선택자→처리 표에서 첫 일치만 실행                       |
| 전환 프리셋 | `samples/motion-presets.js`                              | `flip`(측정→변경→역재생), 화면 전환 표(앞으로 열고 같은 표를 거꾸로 재생)        |
| 스크롤 관찰 | `samples/scroll-effects.js` `observeScroll`              | 등장은 IntersectionObserver 하나, 진행은 프레임당 한 번                          |
| 포인터      | `samples/pointer-track.js`, `samples/pointer-effects.js` | 끌기·가장자리 스와이프, 좌표 효과는 프레임당 한 번 쓰기와 캐시한 영역            |
| 장치 프레임 | `css/controls/mock-card.css` `.mock-phone`               | 휴대폰·브라우저·워치 화면을 겹쳐 그리는 공용 틀                                  |
| 흐름        | `samples/flow.js` `createFlow`                           | 상태 표 하나로 단계 지도·화면 레이어·`data-event` 이동, 맨 위 레이어만 조작 가능 |
| 숫자 칸     | `samples/cell-input.js` `cellInput`                      | 인증번호·PIN 칸 이동·지우기·붙여넣기 분배                                        |

아이콘 변신처럼 상태가 둘뿐인 표현은 `aria-pressed`를 유일한 상태로 두고 CSS가 두 모양과 전환을 그린다.

## 난이도·렌더링·수명주기

난이도 메타데이터는 Definition Factory, 공통 표시 이름은 `pattern-levels.js`가 소유한다. `pattern-level-view.js`는 펼친 주제의 Basic과 Advanced를 연속된 섹션으로 표시한다. 해당 난이도의 정의가 없으면 섹션을 만들지 않는다. 난이도 전환 탭이나 카드 숨김은 없으며, 카드 DOM은 한 번만 생성한다. 기존 level URL은 열 수 있지만 표시 순서는 Basic → Advanced다.

`canvas-renderer.js`는 화면 선택과 샘플 mount/dispose만 소유한다. 분야의 계층과 전환 계약은 `pattern-topic-view.js`, 검색 결과와 초기화 표시는 `pattern-search-view.js`, 카드 표시는 `sample-card.js`가 담당한다. 분야·검색·개별 표본은 같은 카드 Factory를 사용한다.

카테고리를 선택하면 주제 구조만 만든다. `pattern-level-view.js`는 실제로 펼친 주제의 카드만 생성하고 렌더러는 새 루트에만 동작을 연결한다. 처음 열었던 카드와 scope는 같은 카테고리 안에서 보관해 접고 다시 펼쳐도 상태를 잃지 않는다. 동일한 표본 또는 동일한 정규화 검색 경로는 재렌더링하지 않는다. `lifecycle.js`는 AbortSignal을 종료 상태의 원본으로 사용하고 중복 해제와 종료 후 비동기 작업 등록을 방지한다.
