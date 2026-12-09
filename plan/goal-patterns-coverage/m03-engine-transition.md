# m03 전환 프리셋 엔진 (화면 전환 · 아이콘 변신 · 모션 36의 아이콘류)

덮는 세트: 화면 전환 9(#1), 아이콘 변신 9(#16), 모션 36의 북마크·찜·점 로딩·라이브 배지·좋아요.

## 인터페이스

- `transitions.js`: `presets = { push, modal, fadeThrough, shared, cardExpand, zoom, stagger, tabSwitch, sheetExpand }`. 각 프리셋은 `(from, to) => [ [el, keyframes, options], ... ]` 를 돌려주는 **순수 함수**(Strategy). 실행·취소·움직임 줄이기는 `play(scope, steps)` 하나(Template Method).
- FLIP 계열(shared, cardExpand, zoom)은 `measure(el)`→`invert`→`play` 공통 함수 하나.
- 아이콘: `iconMorphs = { menuClose, likeBurst, bellShake, playPause, checkDraw, refreshSpin, download, searchClose, addToCart }` 같은 모양. SVG path 두 개 + 키프레임 표.

## 항목 배치

- `screen-transitions` 샘플 1개: 같은 목록→상세 두 화면 + 프리셋 9개를 모드로 고른다. "같은 화면, 다른 전환"이 비교 학습의 핵심.
- `icon-morphs` 샘플 1개: 아이콘 9개 격자, 누르면 각자 프리셋 실행, aria-pressed 상태.
- 기존 `motion-page-slide`·`motion-crossfade`·`motion-shared-element`·`motion-flip`은 프리셋을 쓰도록 내부만 교체(공개 id 유지).

## 복잡도

- 측정은 전환 시작 시 1회(getBoundingClientRect 2번), 이후 transform/opacity만 → 레이아웃 재계산 0.
- 진행 중 재실행은 이전 Animation 취소 후 시작(누적 0).
