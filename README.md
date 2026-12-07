# design_home

디자인 스킬/레퍼런스 모음.

Design Home은 디자인 학습 제품이다. 탐색 진입점은 Design Study(트렌드 스타일·Patterns)이고, 각 항목의 적용 가이드는 `catalog/`가 소유한다(ADR-0005). 설명 문서의 원본은 `design-home-library/documents/`다.

학습 화면의 구조는 `docs/architecture`에서 ARCH-001(C1·C2)부터 검색한다. Higgsfield 워크플로·영상 제작 자료는 `higgsfield-insights/`에서 확인한다.

## 로컬 서버 실행

저장소 루트에서 `mise run hub`로 실행한다. 처음 실행할 때는 `mise trust`로 설정을 신뢰한다.
Design Study 주소는 `http://127.0.0.1:4184/trend-style/index.html`이다. 종료는 실행한 터미널에서 `Ctrl+C`를 누른다.

- `impeccable/` — impeccable 디자인 스킬 (github: pbakaus/impeccable)
- `mengto-skills/` — MengTo Skills 모음 (github: MengTo/Skills)

## 탐색

- 학습 제품: Patterns · Glossary · Trends · Libraries · Higgsfield Insights. 구조는 `docs/architecture`의 ARCH- ID로 찾는다.
- 계약·선택: `docs/specs`의 MOD-001 · UX-001 · TOOL-001, `docs/decisions`의 `--current.md`.

개발·검증 명령은 각 package.json과 mise.toml이 원본이다. 모듈 경계를 바꾸면 MOD-001, 화면·효과를 바꾸면 UX-001 기준을 적용한다.

## 개발 도구

mise 설치 후 루트에서 `mise trust`, `mise install`, `mise run setup`을 실행한다. 학습 화면은 `mise run dev`, 카탈로그 검색까지 포함한 로컬 사이트는 `mise run hub`로 연다. `mise run check`는 빠른 검사, `mise run test`는 전체 검증, `mise run build`는 정적 배포물 생성이다.

설치·검사·실패 복구는 `docs/operations`의 OPS-001, 도구 계약은 `docs/specs`의 TOOL-001, 선택 이유는 ADR-0004를 검색한다.
