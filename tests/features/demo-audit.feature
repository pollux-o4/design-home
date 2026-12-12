Feature: 데모 품질 감사
  모든 용어 데모를 같은 기준으로 재서 약한 데모부터 고친다.

  Scenario: 맥락 없는 도형 데모는 추상적이라고 표시된다
    Given 글자 0자, 아이콘 0개, 조작 0개인 데모 측정값
    When 판정한다
    Then "abstract" 표시가 붙는다

  Scenario: 실제 화면 조각을 갖춘 데모는 표시가 없다
    Given 글자 60자, 아이콘 2개, 조작 2개, 색 5개인 데모 측정값
    When 판정한다
    Then 표시가 없다

  Scenario: 라벨 붙은 컨트롤 하나는 실제 화면 조각이다
    Given 글자 4자, 조작 1개인 데모 측정값
    When 판정한다
    Then "abstract" 표시가 없다
    And "sparse" 표시가 없다

  Scenario: 모션 용어인데 재생해도 움직이지 않으면 표시된다
    Given 움직임이 기대되지만 애니메이션이 0개인 데모 측정값
    When 판정한다
    Then "no-motion" 표시가 붙는다

  Scenario: 리포트는 문제가 큰 데모부터 보여 주고 표시별로 센다
    Given 점수 1인 "b" 데모와 점수 4인 "a" 데모와 점수 0인 "c" 데모
    When 리포트를 정리한다
    Then 순서는 "a,b,c"이다
    And 요약은 "2/3 flagged · sparse 2 · abstract 1"이다

  Scenario: 눌러야 열리는 데모는 열린 상태로 판정한다
    Given 닫힌 상태는 글자 5자, 연 뒤에는 글자 40자와 요소 12개인 데모 측정값
    When 두 상태를 합쳐 판정한다
    Then "sparse" 표시가 없다
