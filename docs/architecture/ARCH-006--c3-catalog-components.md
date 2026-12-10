# ARCH-006 · C3 카탈로그

상위 지도: ARCH-001. 경계: MOD-001. 선택 이유: ADR-0005.

## 문서 해석과 검색 (`catalog/src`)

`repository.js`가 `design-home-library/documents/`의 문서를 읽고 `catalog.js`가 schemaVersion 1 메타데이터를 검증한다. 종류는 `kinds.js`, 컴포넌트 카테고리는 `categories.js`, 의도 태그는 `tags.js`가 단일 원본이다. `query.js`·`facets.js`·`selection.js`가 검색·필터·추천 순위를, `context.js`가 원본 소스 조회를 소유한다. `index.js`의 `createLibrary`가 공개 진입점이며 화면·서버에 의존하지 않는다.

## 적용 가이드 화면 (`catalog/web`)

`app.js`가 데이터 소스·탐색·상세를 조립한다. `data-source.js`는 로컬 API와 정적 JSON을 같은 계약으로 감싸고, `navigation.js`가 상세 경로를, `detail.js`·`context.js`가 표시를 소유한다. 학습 화면은 `guide-index.js`의 `loadGuideIndex`로만 가이드 존재 여부와 링크를 얻는다.

## 서버와 내보내기

`server.js`는 API 경로별 Command 표와 정적 파일 제공을 소유하고 `home-library.js`가 저장소 경로를 주입한다. `scripts/export-library.mjs`는 정적 데이터를, `export-previews.mjs`는 Patterns 샘플 캡처로 미리보기를 만든다. 문서를 바꾸면 `pnpm build:library`로 함께 갱신한다.
