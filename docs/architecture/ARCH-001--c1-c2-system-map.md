# ARCH-001 · C1·C2 시스템 지도

경계 계약: MOD-001. 선택 이유: ADR-0005.

## C1 · Context

- 학습자: 브라우저에서 트렌드·Patterns·용어집·라이브러리를 보고 직접 조작하며 배운다.
- 디자인 작업자·AI 에이전트: 적용 가이드(문서·검색 API)로 화면에 쓸 스타일·컴포넌트 근거를 찾는다.
- 외부 시스템: 없음. 공식 문서는 출처 URL로만 연결하고 런타임에 외부 라이브러리를 로드하지 않는다.

## C2 · Container

| 컨테이너    | 위치                                                                                                   | 책임                                        | 의존                        |
| ----------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------- | --------------------------- |
| 학습 화면   | `index.html` · `trend-style/` · `ui-components/` · `glossary/` · `libraries/` · `higgsfield-insights/` | 보고 조작하는 학습 경험                     | 공통 셸, 카탈로그 공개 계약 |
| 공통 셸     | `shared/`                                                                                              | 전역 탐색·테마·언어·스크롤바·접힘·문서 전환 | 없음                        |
| 카탈로그    | `catalog/`                                                                                             | 문서 해석·검색·적용 가이드 상세·로컬 API    | 디자인 문서                 |
| 디자인 문서 | `design-home-library/documents/` → `design-library/`                                                   | 적용 가이드 원본과 정적 내보내기            | 없음                        |

## 연결 흐름

- Patterns(`ui-components/`)가 샘플 정의·동작·수명주기의 원본이다.
- 용어집은 Patterns의 카탈로그·runtime·원칙 분류를 ID로 참조하고 예시를 복제하지 않는다.
- 문서는 `previewPath`의 `component` 값으로 Patterns 샘플과 연결된다. Study 화면은 `catalog/web/guide-index.js`로만 가이드를 찾는다.
- 의존 방향: 학습 화면 → 공통 셸, 학습 화면 → `catalog/web/guide-index.js` → `catalog/src`. `catalog/src`는 화면·서버에 의존하지 않는다.

## C3 지도

- 홈과 공통 셸: ARCH-002
- Patterns: ARCH-003
- 용어집: ARCH-004
- Libraries: ARCH-005
- 카탈로그: ARCH-006
