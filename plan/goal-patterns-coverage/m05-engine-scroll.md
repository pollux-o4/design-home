# m05 스크롤 관찰자 엔진

덮는 항목: 스케일 인(#8), 그리고 기존 `motion-scroll-reveal`·`motion-parallax`·`motion-scroll-progress`·`motion-sticky-shrink`의 중복 정리.

## 인터페이스

- `scroll-effects.js`: `observeScroll(scope, scroller, { reveal?, progress?, threshold? })`. 등장류는 IntersectionObserver 하나를 샘플당 공유(Observer), 진행류는 scroll 이벤트를 rAF로 합친다.
- 효과 표: `{ fadeUp, scaleIn, stagger, textReveal }` → 클래스 이름만 다르다(CSS가 동작 원본).
- 가능하면 CSS `animation-timeline: view()` 를 우선, 미지원 시 엔진 경로(점진적 향상).

## 완료 조건

- 기존 스크롤 샘플 4개가 이 엔진을 쓰고 각자 관찰자 코드를 지운다. `scaleIn`은 표 한 줄로 추가.
