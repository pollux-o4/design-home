# m04 포인터 효과 엔진 (커서 9 · 호버 9)

## 인터페이스

- `pointer-effects.js`: `effects = { lift, magnetic, cursorLabel, spotlight, follower, hoverPreview, grab, underline, zoom, swap, overlay, fill, iconSlide, dimOthers, magnifier, rowHover }`.
- 각 효과 = `{ enter?, move?(x, y, rect), leave? }` 순수 핸들러(Strategy). 엔진 `bindPointer(scope, root, effect)` 가 pointermove를 **rAF 1회로 합쳐** 최신 좌표만 넘긴다(Observer + 스로틀).
- CSS만으로 되는 효과(lift, fill, iconSlide, underline, dimOthers, rowHover, zoom, swap, overlay)는 JS 없이 클래스만 둔다 → 엔진은 좌표가 필요한 5개(magnetic, cursorLabel, spotlight, follower, magnifier)만 담당.
- 터치·키보드: 같은 효과를 `:focus-visible` 로도 보이게 한다(호버 전용 정보 금지).

## 항목 배치

- `cursor-effects`(9), `hover-effects`(9) 두 샘플, 각 효과 카드 격자. 효과 이름·설명은 데이터 표.

## 복잡도

- 프레임당 쓰기 1회, 읽기는 진입 시 rect 캐시 + resize 때만 갱신.
- `prefers-reduced-motion`: 따라오기·자석은 즉시 위치(보간 없음).
