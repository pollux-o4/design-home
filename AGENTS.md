# Design Home 작업 기준

공통 규칙은 RULE ID로 참조한다(`RULE-CORE` 지침 계층). 이 파일에는 프로젝트 값과 진입점만 둔다. 공통 규칙 원본: `.init_rules/rules/`.

## 제품

- 한 줄 정의: 디자인 학습자가 트렌드·패턴·용어·적용 가이드를 보고 직접 조작하며 배우는 정적 학습 제품.
- 범위 밖: `impeccable/` · `mengto-skills/`(외부 스킬 원본), 비공개 제품 화면·브랜드 원본.

## 문서 지도

| 관심사      | 위치                             | 원본 범위        | 탐색 키                  |
| ----------- | -------------------------------- | ---------------- | ------------------------ |
| 구조        | `docs/architecture/`             | C1~C3            | `ARCH-` · `C1` · `C3`    |
| 계약        | `docs/specs/{behavior,quality}/` | 동작·품질        | `MOD-` · `UX-` · `TOOL-` |
| 선택 이유   | `docs/decisions/<관심사>/`       | ADR              | `--current.md`           |
| 운영        | `docs/operations/`               | 재사용 절차·출시 | `OPS-`                   |
| 학습 콘텐츠 | `design-home-library/documents/` | 적용 가이드 원본 | 문서 `id` · `category`   |

- 원본: 구현 값은 코드, 계약은 명세, 선택 이유는 ADR. 상위 문서가 바뀌면 하위 문서의 정합성을 확인한다.
- 문서를 바꾸면 `pnpm build:library`로 `design-library/` 정적 데이터를 갱신한다.

## 구조 경계

- 의존 방향: 학습 화면 → `shared/`, 학습 화면 → `catalog/web/guide-index.js` → `catalog/src`. 용어집 → Patterns 공개 정의.
- 강제 수단: `mod_001` 의존성 테스트 · `knip --cycles` · `tests/library-patterns-contract.test.mjs`.
- 상위 조립은 공개 계약만 연결하고 각 모듈은 상태·규칙·해제를 소유한다. 샘플 마크업에 인라인 핸들러·`style=`를 두지 않는다 → 샘플 접근성 테스트.
- 보류할 구체적 제약은 관련 코드에 `shortcut: 제약과 이유, 재검토 조건` 한 줄로 기록한다.

## 실행·검증

- 환경·실행: mise · `mise run dev`(학습 화면) · `mise run hub`(카탈로그 API 포함) · 1회 세팅: `mise trust && mise install && mise run setup`
- 용어 조회(에이전트용): `pnpm glossary [검색어] [--category ui|ux|motion] [--json] [--en]`
- 최소 검증: 경계 변경 `pnpm check` · 화면·모션 변경 관련 Playwright 테스트와 실제 브라우저 조작·수명주기·반응형(UX-001) · 설치·hook·CI·빌드 변경 TOOL-001·OPS-001
- 완료 전 검사: `pnpm test`
- 명세 ID ↔ 테스트 이름: 소문자·밑줄 접두어(MOD-001 → `mod_001`)
- 테스트 격리: 테스트 전용 정적 서버와 Playwright 브라우저 · 외부 요청 차단

## 승인·보안

- 승인 필요 작업: 배포·발행, 원격 push, 새 도구·패키지 설치
- 비밀값 위치: `.env*`(Git 제외) · 출력·문서·커밋 금지 · 커밋·푸시 hook이 Gitleaks로 검사

## Git

- 흐름: `dev` 직접 푸시(큰 작업은 `feat|fix|docs|chore/<주제>` → `dev` squash PR) → `main`(squash 출시 커밋 `release: Design Home <버전>`, Pages·Release) → `main`을 `dev`에 merge · ADR-0008 · 출시 절차 OPS-002
- 커밋: 기존 사용자 변경을 보존하며 관심사별 · 요청 없이 푸시하지 않음 · 출시 PR 제목·본문과 squash 제목·본문은 사용자 승인 후 사용
