# ADR-0009 · 의존성 갱신 자동 병합

관심사: TOOL-001. 적용: CI · Dependabot.

맥락: 갱신 PR을 병합할 주체가 없어 PR이 쌓였다. CI 브라우저 이미지에 Playwright 버전이 따로 고정되어 Playwright가 포함된 묶음은 항상 실패했다.

선택:

- npm minor·patch 묶음은 `ci-ok`가 통과하면 CI의 마지막 잡이 검사한 커밋을 `dev`에 squash 병합하고 브랜치를 지운다. major와 GitHub Actions 갱신은 사람이 검토한다.
- CI 브라우저 이미지 태그는 `package.json`의 Playwright 버전에서 얻는다.

대안과 비용:

- GitHub auto-merge는 `dev` 필수 체크가 있어야 검사를 기다린다. 필수 체크는 `dev` 직접 푸시(ADR-0008)를 막는다.
- 잡마다 브라우저를 설치하면 버전은 맞지만 반복 다운로드로 CI가 느려진다.
- 이미지 digest 고정은 포기한다. 버전 태그가 바뀔 위험은 같은 배포자(Microsoft)의 npm 패키지를 신뢰하는 범위로 받아들인다.

결과: 사람이 볼 갱신 PR은 major·Actions·검사 실패로 줄어든다. 자동 병합은 `dev` 이력을 원격에서 늘리므로 로컬은 푸시 전에 당겨 온다.
