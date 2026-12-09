# m08 Patterns 상위 분류

- 현재 주제 14개 → 작업 기억 한계(4±1)를 넘는다. 상위 4개로 묶는다.
  - 기본 조작: components, interaction, gestures, accessibility
  - 화면과 흐름: layout-navigation, feedback, (신규) 화면 상태·첫 실행·권한·로그인
  - 움직임: motion, (신규) 전환·아이콘·커서·호버
  - 도메인과 심리: commerce, ratings, ai-interface, data-viz, cognitive-biases, dark-patterns, typography
- SSoT: `pattern-taxonomy.js`에 `sections: [{ id, title, topics: [...] }]` 한 곳. 카드 수·탐색 테스트는 이 데이터에서 개수를 파생(숫자 하드코딩 제거).
