# ADR-0007 · dev 통합, main 공개

관심사: TOOL-001. 적용: CI · Dependabot · GitHub Pages.

맥락: GitHub Pages가 `main` 루트를 그대로 배포해, 기능 브랜치를 `main`에 머지하면 검토 없이 공개됐다. 이전 `develop`→`main` squash 머지는 두 브랜치 이력을 갈라 정렬 커밋이 필요했다.

선택: 작업은 `<종류>/<주제>` 브랜치에서 `dev`로 squash 머지한다. 공개는 `dev`→`main` 릴리스 PR을 merge 커밋으로 올린다. CI는 PR에서만 실행한다. `dev`는 최신 상태(strict)와 `ci-ok`를 요구하므로 머지된 `dev` 끝은 이미 검사된 트리이고, `dev`→`main` PR은 같은 트리라 건너뛴다. Dependabot은 `dev`를 대상으로 한다. `main`은 삭제·강제 푸시를 막고 PR과 `ci-ok` 통과를 요구한다.

검사·배포: `check` 작업이 정적 검사·단위 테스트·빌드를 하고, 런타임 파일이 바뀐 경우에만 브라우저 테스트를 3개 shard로(긴 전수 검사는 페이지 풀로 병렬) 나눠 같은 빌드 결과에 돌린다(`runtime-changes.mjs`). `ci-ok`는 건너뜀을 통과로, 실패·취소를 실패로 모으는 단일 필수 검사다. `main` 푸시는 `deploy.yml`이 같은 잠금 파일로 빌드한 `dist`를 Pages에 올린다(상대 `base`). 공통 준비는 `.github/actions/setup` 하나가 소유한다.

대안과 비용: 기능→`main` 단일 흐름은 PR이 하나 적지만 머지가 곧 공개다. 릴리스를 squash하면 이력이 다시 갈라진다. 테스트별 영향 분석은 공용 엔진 변경이 대부분의 계약에 닿아 그래프 유지 비용이 절약보다 크다.

결과: 공개 시점은 릴리스 PR로만 정해진다. 같은 트리를 두 번 검사하지 않는다.
