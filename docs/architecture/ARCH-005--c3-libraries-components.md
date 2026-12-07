# ARCH-005 · C3 Libraries

상위 지도: ARCH-001.

## 도구 탐색과 비교

`libraries/js/catalog/*`는 역할별 선택 기준·공식 링크의 원본이고 `catalog.js`는 이를 조립한다. 카테고리 ID는 각 역할 정의 한곳에만 두고 라이브러리의 분류 값을 여기서 파생한다. `route.js`는 URL의 검색·카테고리·최대 3개 비교 ID를 검증한다. `library-card.js`와 `comparison.js`는 같은 원본과 `elements.js`의 기준·링크 Factory를 사용한다. `app.js`는 상태를 URL에서 읽어 화면에 투영하고 이벤트를 조립한다. Patterns와 Libraries의 접힘 애니메이션은 `shared/js/disclosure.js`가 소유하며 기존 Patterns 진입점은 이를 다시 내보낸다. 외부 라이브러리를 설치하거나 페이지에 로드하지 않는다.

Libraries의 카테고리 투영·접힘 수명은 `category-view.js`, 카드와 비교 표의 표시 항목 스키마는 `fields.js`가 소유한다. `app.js`는 URL 전환·화면 조립·이벤트 연결만 맡는다. 상태 변형 버튼의 phase는 동작 모듈 안에 한 번만 존재하고 DOM 속성과 텍스트는 render 함수가 파생한다.
