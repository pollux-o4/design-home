/* Screen navigation: app-shell parts that stay with the user while content scrolls or screens change. */
(function () {
  const { define, register } = window.CanvasSamples;
  const status = '<p class="sample-status" data-status role="status"></p>';
  const rows = (names) =>
    names
      .map((n) => `<li class="sn-row"><i aria-hidden="true"></i><span>${n}</span></li>`)
      .join("");
  const feed = rows([
    "오늘의 추천 공고",
    "저장한 회사 소식",
    "면접 후기 모음",
    "연봉 리포트",
    "새로운 포지션",
    "이번 주 마감",
    "커리어 아티클",
    "팀 인터뷰",
  ]);
  register("screen-navigation", "화면 이동", "매일 넘기는 앱 화면에도 이름이 있어요.", [
    {
      title: "고정과 떠 있는 조작",
      desc: "스크롤 중에도 위치와 주요 행동을 잃지 않습니다.",
      components: [
        define({
          id: "nav-sticky-header",
          title: "고정 헤더",
          term: "Sticky Header",
          level: "basic",
          behavior: "navStickyHeader",
          reference: "https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky_positioning",
          desc: "스크롤하면 헤더가 작아지며 고정되고, 위로 올리면 다시 펼쳐집니다.",
          html: `<div class="sn-phone"><div class="sn-scroll" data-scroll tabindex="0" role="region" aria-label="채용 피드, 스크롤해 보세요"><header class="sn-header" data-header><small>채용</small><strong>채용 공고</strong><p>오늘 새로 올라온 공고를 확인하세요.</p></header><ul class="sn-list">${feed}</ul></div></div>${status}`,
        }),
        define({
          id: "nav-fab",
          title: "플로팅 버튼",
          term: "Floating Action Button",
          level: "basic",
          behavior: "navFab",
          reference: "https://m3.material.io/components/floating-action-button/overview",
          desc: "가장 중요한 행동을 화면 위에 띄우고, 누르면 관련 행동이 펼쳐집니다.",
          html: `<div class="sn-phone"><div class="sn-scroll" data-scroll tabindex="0" role="region" aria-label="메모 목록, 스크롤해 보세요"><ul class="sn-list">${feed}</ul></div><div class="sn-fab-menu" data-fab-menu id="fab-menu" hidden>${[
            ["새 메모", "새 메모를 시작합니다."],
            ["사진 추가", "사진 추가를 시작합니다."],
            ["할 일", "할 일을 시작합니다."],
          ]
            .map(
              ([t, msg]) =>
                `<button type="button" class="sn-fab-item" data-start="${msg}">${t}</button>`,
            )
            .join(
              "",
            )}</div><button type="button" class="sn-fab" data-fab aria-expanded="false" aria-controls="fab-menu" aria-label="새로 만들기"><span class="sn-plus" aria-hidden="true"></span></button></div>${status}`,
        }),
      ],
    },
    {
      title: "화면 사이 이동",
      desc: "들어간 길로 되돌아오는 방향을 보여줍니다.",
      components: [
        define({
          id: "nav-back",
          title: "뒤로 가기",
          term: "Back Navigation",
          level: "advanced",
          behavior: "navBack",
          reference:
            "https://developer.apple.com/design/human-interface-guidelines/navigation-bars",
          desc: "상세에서 뒤로 버튼·Esc·왼쪽 가장자리 스와이프로 목록에 돌아옵니다.",
          html: `<div class="sn-phone sn-stack" data-stack><section class="sn-screen is-list" aria-label="주문 목록"><header class="sn-bar"><strong>주문 내역</strong></header><ul class="sn-list">${["12월 주문 · 무선 이어폰", "11월 주문 · 노트북 파우치", "10월 주문 · 머그컵"].map((t) => `<li><button type="button" class="sn-row sn-link" data-open="${t}"><i aria-hidden="true"></i><span>${t}</span></button></li>`).join("")}</ul></section><section class="sn-screen is-detail" aria-label="주문 상세" inert><header class="sn-bar"><button type="button" class="sn-back" data-back aria-label="뒤로 가기">‹</button><strong>주문 상세</strong></header><div class="sn-detail"><strong data-detail-title></strong><p class="sample-muted">배송 완료 · 영수증 보기</p><p class="sample-muted">왼쪽 가장자리에서 밀거나 Esc를 눌러도 돌아갑니다.</p></div></section></div>${status}`,
        }),
      ],
    },
  ]);
})();
