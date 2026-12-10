/* Screen transitions (9 presets on one phone), icon morphs (9 two-state icons) and icon toggles. */
(function () {
  const { define, register } = window.CanvasSamples;
  const waRef = "https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API";
  const transitionRef = "https://m3.material.io/styles/motion/transitions/transition-patterns";

  // One SVG shell; `off` and `on` are the two shapes CSS morphs between on aria-pressed.
  const glyph = ({ off, on = "", extra = "" }) =>
    `<svg class="tr-glyph" viewBox="0 0 24 24" aria-hidden="true"><g class="ico-off">${off}</g><g class="ico-on">${on}</g>${extra}</svg>`;
  const heart = '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>';
  const x = '<path d="M6 6l12 12M18 6L6 18"/>';
  // Icon table: adding a morph is one row. `kind` picks extra CSS choreography.
  const morphs = [
    {
      key: "menu",
      label: "메뉴 변신",
      on: "닫기 버튼으로 바뀌었어요.",
      off: "메뉴 버튼으로 돌아왔어요.",
      shape: {
        off: '<path class="m1" d="M4 7h16"/><path class="m2" d="M4 12h16"/><path class="m3" d="M4 17h16"/>',
      },
    },
    {
      key: "like",
      label: "좋아요 버스트",
      on: "좋아요를 눌렀어요.",
      off: "좋아요를 취소했어요.",
      shape: {
        off: heart,
        on: heart.replace("<path", '<path class="is-filled"'),
        extra: `<g class="ico-rays">${[0, 60, 120, 180, 240, 300].map((a) => `<path transform="rotate(${a} 12 12)" d="M12 1.5v2.5"/>`).join("")}</g>`,
      },
    },
    {
      key: "bell",
      label: "벨 흔들기",
      on: "새 알림이 왔어요.",
      off: "알림을 확인했어요.",
      shape: {
        off: '<path d="M18 9a6 6 0 0 0-12 0c0 6-2.5 8-2.5 8h17S18 15 18 9"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/>',
        extra: '<circle class="ico-badge" cx="18" cy="5" r="3"/>',
      },
    },
    {
      key: "play",
      label: "재생 전환",
      on: "재생을 시작했어요.",
      off: "일시정지했어요.",
      shape: {
        off: '<path class="is-filled" d="M7 4.5v15l12-7.5z"/>',
        on: '<path class="is-filled" d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/>',
      },
    },
    {
      key: "check",
      label: "체크 드로우",
      on: "완료로 표시했어요.",
      off: "완료 표시를 지웠어요.",
      shape: {
        off: '<circle cx="12" cy="12" r="9"/>',
        extra: '<path class="ico-draw" pathLength="1" d="M7.5 12.5l3 3 6-6.5"/>',
      },
    },
    {
      key: "refresh",
      label: "새로고침 회전",
      on: "새로고침 중이에요.",
      off: "새로고침을 멈췄어요.",
      shape: {
        off: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/>',
      },
    },
    {
      key: "download",
      label: "다운로드 진행",
      on: "다운로드를 마쳤어요.",
      off: "다운로드를 지웠어요.",
      shape: {
        off: '<path d="M12 5v10M7.5 10.5 12 15l4.5-4.5M6 19h12"/>',
        on: '<path d="M7.5 12.5l3 3 6-6.5"/>',
        extra: '<circle class="ico-ring" pathLength="1" cx="12" cy="12" r="10.5"/>',
      },
    },
    {
      key: "search",
      label: "검색 변신",
      on: "검색창을 열었어요.",
      off: "검색창을 닫았어요.",
      shape: { off: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', on: x },
    },
    {
      key: "cart",
      label: "담기 애니메이션",
      on: "장바구니에 담았어요.",
      off: "장바구니에서 뺐어요.",
      shape: {
        off: '<path d="M3 4h2.2l2.3 10.5h10.3L20 7.5H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
        extra: '<rect class="ico-drop" x="10.5" y="6.5" width="5" height="5" rx="1"/>',
      },
    },
  ];
  const tile = ({ key, label, on, off, shape }) =>
    `<button type="button" class="tr-tile" data-icon-toggle="${key}" data-replay aria-pressed="false" data-say-on="${on}" data-say-off="${off}">${glyph(shape)}<span>${label}</span></button>`;

  const rows = [
    ["모션 리듬 가이드", "곡선과 길이로 리듬 만들기", "is-blue"],
    ["공간 연속성 패턴", "화면 사이의 연결 유지하기", "is-orange"],
    ["마이크로 인터랙션", "작은 반응으로 신뢰 쌓기", "is-green"],
  ]
    .map(
      ([title, sub, tone], index) =>
        `<button type="button" class="tr-row" data-open-detail${index === 0 ? " data-replay" : ""} data-title="${title}"><span class="tr-thumb ${tone}" aria-hidden="true"></span><span><strong>${title}</strong><small>${sub}</small></span></button>`,
    )
    .join("");
  const modes = [
    ["push", "푸시"],
    ["modal", "모달 등장"],
    ["fadeThrough", "페이드 스루"],
    ["shared", "공유 요소"],
    ["cardExpand", "카드 확장"],
    ["zoom", "줌"],
    ["stagger", "순차 등장"],
    ["tabSwitch", "탭 전환"],
    ["sheetExpand", "시트 확장"],
  ]
    .map(
      ([mode, label], i) =>
        `<button type="button" data-mode="${mode}" aria-pressed="${i === 0}">${label}</button>`,
    )
    .join("");

  register(
    "transitions",
    "화면 전환과 아이콘 모션",
    "같은 화면을 9가지 방식으로 넘기고, 아이콘이 상태에 따라 모양을 바꾸는 방법을 비교합니다.",
    [
      {
        title: "화면 전환",
        desc: "같은 목록과 상세 화면 사이를 9가지 전환 방식으로 비교합니다.",
        components: [
          define({
            id: "screen-transitions",
            wide: true,
            title: "화면 전환 9가지",
            term: "Screen Transitions",
            reference: transitionRef,
            desc: "전환 방식을 고르고 목록 항목을 눌러 보세요. 뒤로 가기는 같은 전환을 거꾸로 재생합니다.",
            behavior: "transitions",
            status: true,
            html: `<div class="tr-layout">
  <div class="mode-switch tr-modes" data-mode-switch role="group" aria-label="화면 전환 방식">${modes}</div>
  <div class="mock-phone" data-phone>
    <div class="mock-screen" data-screen="list">
      <p class="tr-head">컬렉션</p>
      ${rows}
    </div>
    <div class="mock-screen tr-detail" data-screen="detail" hidden>
      <button type="button" class="tr-back" data-back data-replay>‹ 뒤로</button>
      <div class="tr-hero" data-stagger-item aria-hidden="true"></div>
      <h4 data-detail-title data-stagger-item>모션 리듬 가이드</h4>
      <p data-stagger-item>화면 맥락에 맞는 전환 곡선과 방향을 골라 시선을 자연스럽게 잇습니다.</p>
      <span class="tr-chip" data-stagger-item>적용 완료</span>
    </div>
  </div>
</div>`,
          }),
        ],
      },
      {
        title: "아이콘 변신과 토글",
        desc: "누르면 모양이 바뀌는 아이콘과 북마크·찜·로딩·라이브 표시.",
        components: [
          define({
            id: "icon-morphs",
            wide: true,
            title: "아이콘 변신 9가지",
            term: "Icon Morphs",
            reference: waRef,
            desc: "아이콘을 눌러 보세요. 같은 자리에서 모양이 바뀌어 지금 상태를 알려 줍니다.",
            behavior: "transitions",
            status: true,
            html: `<div class="tr-grid" role="group" aria-label="아이콘 변신 9가지">${morphs.map(tile).join("")}</div>`,
          }),
          define({
            id: "motion-icon-toggles",
            title: "북마크·찜·좋아요",
            term: "Icon Toggles & Live Badges",
            level: "advanced",
            reference: waRef,
            desc: "북마크와 찜을 켜고, 사진을 두 번 눌러 좋아요를 남기고, 점 로딩과 라이브 배지를 봅니다.",
            behavior: "transitions",
            status: true,
            html: `<div class="tr-toggles">
  <div class="tr-photo" data-double-like tabindex="0" role="button" aria-label="사진, 두 번 누르거나 Enter로 찜하기"><span class="tr-live"><i aria-hidden="true"></i>LIVE</span><svg class="tr-pop" data-heart viewBox="0 0 24 24" aria-hidden="true">${heart}</svg></div>
  <div class="tr-actions">
    ${tile({ key: "bookmark", label: "북마크", on: "북마크에 저장했어요.", off: "북마크를 지웠어요.", shape: { off: '<path d="M6.5 4h11v16l-5.5-4-5.5 4z"/>', on: '<path class="is-filled" d="M6.5 4h11v16l-5.5-4-5.5 4z"/>' } })}
    ${tile({ key: "wish", label: "찜", on: "찜했어요.", off: "찜을 취소했어요.", shape: { off: heart, on: heart.replace("<path", '<path class="is-filled"') } })}
    <span class="tr-tile tr-dots" role="img" aria-label="불러오는 중"><span><i></i><i></i><i></i></span><span>점 로딩</span></span>
  </div>
</div>`,
          }),
        ],
      },
    ],
  );
})();
