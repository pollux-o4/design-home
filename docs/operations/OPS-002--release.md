# OPS-002 · 출시와 동기화

규칙과 선택 이유: ADR-0008. 출시 확인 규칙의 원본은 `scripts/release/plan.mjs`다.

## 사전 조건

- 저장소 설정: 병합 후 브랜치 자동 삭제 끔. `main` ruleset은 squash만 허용하고 `ci-ok`를 요구한다. `dev` ruleset은 삭제·강제 푸시만 막는다.
- `dev`에 출시할 변경이 모두 들어가 있고, `main`이 `dev`의 조상이다(`git merge-base --is-ancestor origin/main origin/dev`).

## 출시 절차

1. `dev`에서 `package.json`의 `version`을 올리는 커밋을 PR로 병합한다. 화면에 보이는 변경은 minor, 수정은 patch를 올린다.
2. `dev`→`main` PR을 연다. CI가 전체 검사(`check`·`browser`)와 미출시 버전 확인(`release-plan`)을 하고 `ci-ok`로 모은다.
3. squash 병합 제목은 `release: Design Home <버전>`, 본문은 디자이너가 화면에서 알아챌 변경을 명사형 종결로 한 줄씩 적는다(예: `- 스크롤 모션 패턴 3종 추가`). 개발 도구·CI 변경은 적지 않는다.
4. `Deploy` 워크플로가 출시 커밋 확인 → Pages 배포 → 태그·Release 공개를 마치는지 확인한다.
5. 동기화: `git switch dev && git pull && git merge --no-ff origin/main -m "merge: sync main <버전> into dev" && git push`. `main`이 다시 만들어져 계보가 다르면 `-s ours --allow-unrelated-histories`로 코드 변경 없이 잇는다.

## 성공 확인

- Releases에 `Design Home <버전>`과 3번 본문이 보이고, 사이트가 새 내용을 보여준다.
- `git diff origin/main origin/dev`가 동기화 직후 비어 있다.

## 실패 대응

- `plan`이 실패하면 배포·공개가 멈춘다. 제목·본문이 틀렸다면 `dev`에서 patch 버전을 올려 다시 출시한다. 같은 버전을 두 번 병합하지 않는다.
- 일시 장애로 배포·공개만 실패하면 `gh run rerun --failed <run-id>`로 실패한 작업만 다시 실행한다.
- 릴리스 PR에 충돌이 나면 5번 동기화를 빠뜨린 것이다. 동기화한 뒤 PR을 갱신한다.
