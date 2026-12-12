Feature: 용어집을 위에서 아래로 훑기
  화면으로 보는 사람과 CLI로 읽는 에이전트가 같은 원본에서 같은 구조를 본다.

  Scenario: 모든 용어가 카테고리 아래 관심사 묶음에 한 번씩 속한다
    Given 용어집 항목
    When 개요를 만든다
    Then 모든 용어가 카테고리 아래 묶음에 정확히 한 번 속한다
    And "motion" 카테고리에 "애니메이션 원리" 묶음이 있다

  Scenario: 자주 쓰는 모션 용어가 빠지지 않는다
    Given 용어집 항목
    Then 다음 용어가 있다: motion-squash-stretch, motion-anticipation, motion-follow-through, motion-duration, motion-sequence, motion-motion-path, motion-elevation, motion-focal-point

  Scenario: 다른 이름으로 불러도 찾는다
    When CLI에서 "이즈 아웃"을 검색한다
    Then 결과에 "motion-easing"이 있다

  Scenario: CLI 출력은 화면과 같은 원본에서 나온다
    When CLI를 "--json" 옵션으로 실행한다
    Then JSON 항목 수는 용어집 항목 수와 같다
    And JSON 항목마다 카테고리와 묶음이 있다
