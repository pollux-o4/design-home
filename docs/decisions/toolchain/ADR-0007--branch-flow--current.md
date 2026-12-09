# ADR-0007 · dev 통합, main 공개

관심사: TOOL-001. 적용: CI · Dependabot · GitHub Pages.

맥락: GitHub Pages가 `main` 루트를 그대로 배포해, 기능 브랜치를 `main`에 머지하면 검토 없이 공개됐다. 이전 `develop`→`main` squash 머지는 두 브랜치 이력을 갈라 정렬 커밋이 필요했다.

선택: 작업은 `<종류>/<주제>` 브랜치에서 `dev`로 squash 머지한다. 공개는 `dev`→`main` 릴리스 PR을 merge 커밋으로 올린다. CI는 PR과 `dev` 푸시에서 실행하고 `dev`→`main` PR은 건너뛴다. Dependabot은 `dev`를 대상으로 한다. `main`은 삭제·강제 푸시를 막고 PR을 요구한다.

대안과 비용: 기능→`main` 단일 흐름은 PR이 하나 적지만 머지가 곧 공개다. 릴리스를 squash하면 이력이 다시 갈라진다.

결과: 공개 시점은 릴리스 PR로만 정해진다. 릴리스 PR은 CI를 다시 돌리지 않으므로 `dev`의 마지막 푸시 검사가 통과한 뒤에만 연다.
