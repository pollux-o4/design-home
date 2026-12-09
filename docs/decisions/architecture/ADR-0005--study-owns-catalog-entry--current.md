# ADR-0005 · Design Study가 카탈로그 진입을 소유

관심사: ARCH-001. 적용: MOD-001. 대체: ADR-0003.

맥락: Design System Library의 트렌드·컴포넌트 목록이 Design Study의 트렌드 스타일·Patterns와 같은 대상을 다시 나열했다. 사용자는 같은 자료를 두 메뉴에서 찾았고, 목록 화면·필터·카드가 두 벌로 유지됐다.

선택: 탐색 진입은 Design Study 한 곳이다. 트렌드는 `trend-style`, 컴포넌트는 Patterns가 목록을 소유한다. 라이브러리에서 가져온 장점은 두 가지다. 문서가 있는 항목의 카드에 적용 가이드 링크를 두고, 트렌드 검색은 문서의 의도 태그(라벨·별칭)를 함께 색인한다. `catalog/`는 문서 해석·검색·원본 조회(`src`)와 적용 가이드 상세 화면(`web`)만 소유한다. 학습 화면은 `catalog/web/guide-index.js`의 공개 계약으로만 가이드를 찾는다. 문서와 학습 항목의 연결 키는 트렌드 ID 또는 `previewPath`의 `component` 값에서 파생한다.

대안과 비용: 라이브러리를 유지하고 메뉴만 숨기는 안은 목록 코드 중복을 남긴다. 트렌드 레지스트리를 문서로 흡수하는 안은 문서가 없는 22개 트렌드에 빈 문서를 강제한다.

결과: `design-library/`의 목록 주소(`#/trends`, `#/components`, 첫 화면)는 해당 Study 화면으로 이동한다. 상세 주소(`#/<종류>/<ID>`)와 정적 JSON·로컬 API 형식은 유지한다. 전역 탐색과 홈에는 Design System Library 진입점을 두지 않는다.
