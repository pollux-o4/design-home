# ADR-0008 · dev 작업 이력과 main 출시 이력

대체: ADR-0007. 관심사: TOOL-001. 적용: CI · Dependabot · GitHub Pages · GitHub Release. 실행 절차: OPS-002.

맥락: 저장소는 공개이고, 처음 GitHub에 들어온 디자이너도 `main` 커밋 목록과 Releases를 본다. ADR-0007의 merge 커밋 릴리스는 `ci:`·`chore(deps):` 같은 개발 커밋을 `main`에 그대로 노출해, 사용자가 무엇이 새로 생겼는지 찾으려면 개발 이력을 걸러 읽어야 했다.

선택:

- 브랜치는 `dev`(작업 이력)와 `main`(출시 이력·기본 브랜치)만 상시 유지한다. 작업은 `<종류>/<주제>` 브랜치에서 `dev`로 squash 병합한다.
- 출시는 `dev`→`main` PR의 squash 병합 하나다. 제목은 `release: Design Home <버전>`, 본문은 사용자가 화면에서 알아챌 변경을 명사형 종결로 한 줄씩 적는다. 본문이 GitHub Release 노트가 된다.
- 버전은 `package.json`이 SSoT다. `dev`에서 버전을 올린 뒤 출시하고, 이미 출시된 버전·형식이 틀린 출시 커밋은 `scripts/release/plan.mjs`가 거부한다.
- 출시 뒤 `main`을 `dev`에 merge 커밋으로 병합해 계보를 잇는다. 이 동기화만 관리자 우회로 `dev`에 직접 푸시한다.
- 검사 위치: CI는 PR에서만 돈다. `dev`는 최신 상태(strict)와 `ci-ok`를 요구하므로 `dev` 끝은 검사된 트리이고, 계보가 이어져 있으면 squash 결과도 같은 트리라 릴리스 PR은 버전 확인만 한다.
- `main` 푸시는 출시 계획 확인 → Pages 배포 → 태그·Release 공개 순서로 진행한다. 저장소의 병합 후 브랜치 자동 삭제는 끈다(켜 두면 출시 병합 때 `dev`가 지워진다).

대안과 비용: ADR-0007의 merge 커밋 릴리스는 동기화가 필요 없지만 `main`이 개발 이력을 노출한다. 사이트 안의 업데이트 화면은 GitHub라는 기존 창구를 두고 경로를 하나 더 만든다. `release/*` 브랜치는 다중 버전 지원용이라 과하다.

결과: 사용자는 `main` 커밋 목록과 Releases에서 출시 단위 변경만 본다. 출시마다 버전 올림과 `main`→`dev` 동기화가 한 번씩 늘어난다. 동기화를 빠뜨리면 다음 squash가 오래된 공통 조상에서 계산돼 충돌하므로 OPS-002의 출시 절차에 포함한다.
