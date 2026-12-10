/* Galleries: four 9-variant component galleries sharing one mode-switch pattern. */
(function () {
  const { define, icon, register } = window.CanvasSamples;

  const modeBar = (label, rows) =>
    `<div class="mode-switch gl-modes" data-mode-switch role="group" aria-label="${label}">${rows
      .map(
        ([mode, text], i) =>
          `<button type="button" data-mode="${mode}" aria-pressed="${i === 0}">${text}</button>`,
      )
      .join("")}</div>`;

  const searchModes = [
    ["basic", "기본"],
    ["autocomplete", "자동완성"],
    ["recent", "최근 검색"],
    ["popular", "인기 검색"],
    ["filter", "필터"],
    ["scope", "범위 탭"],
    ["empty", "결과 없음"],
    ["voice", "음성"],
    ["count", "결과 개수"],
  ];

  const searchHtml = `<div class="gl-wrap">
  <div class="gl-search-bar">
    <label class="gl-label" for="gl-search-input">숙소·지역 검색</label>
    <div class="gl-search-row">
      <input class="gl-input" id="gl-search-input" type="search" placeholder="예: 제주, 오션뷰, a+b" autocomplete="off">
      <button type="button" class="gl-mic-btn" data-gl-mic aria-pressed="false" hidden>음성 입력</button>
    </div>
  </div>
  ${modeBar("검색 패턴 9가지", searchModes)}
  ${searchModes
    .map(
      ([mode, text], i) =>
        `<div class="gl-panel" data-mode-panel="${mode}" data-gl-search-panel="${mode}"${i === 0 ? "" : " hidden"} aria-label="${text} 검색"></div>`,
    )
    .join("")}
</div>`;

  const tabModes = [
    ["underline", "밑줄"],
    ["pill", "알약"],
    ["segment", "세그먼트"],
    ["scroll", "스크롤"],
    ["icon", "아이콘+라벨"],
    ["badge", "배지"],
    ["vertical", "세로"],
    ["bottom", "고정 하단 탭바"],
    ["card", "카드형"],
  ];

  const tabItems = [
    { id: "all", label: "전체", icon: "home", badge: "12" },
    { id: "stay", label: "숙소", icon: "star", badge: "8" },
    { id: "area", label: "지역", icon: "search", badge: "4" },
  ];
  const scrollExtra = ["인기", "신규", "특가", "가족", "반려동물"].map((label, i) => ({
    id: `extra-${i}`,
    label,
    icon: "star",
    badge: String(i + 2),
  }));

  function renderTabPanel(mode) {
    const items = mode === "scroll" ? [...tabItems, ...scrollExtra] : tabItems;
    const vertical = mode === "vertical" ? ' aria-orientation="vertical"' : "";
    const tabs = items
      .map(
        (t, i) =>
          `<button type="button" class="gl-tab" role="tab" data-gl-tab="${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${
            mode === "icon" ? icon(t.icon) : ""
          }<span>${t.label}</span>${mode === "badge" ? `<span class="gl-badge">${t.badge}</span>` : ""}</button>`,
      )
      .join("");
    const body = `<div class="gl-tablist gl-tablist--${mode}" role="tablist" aria-label="콘텐츠 분류"${vertical}>${tabs}</div>
      <div class="gl-tabpanel" role="tabpanel" data-gl-tabpanel>전체 숙소 12곳을 보고 있어요.</div>`;
    if (mode === "bottom") {
      return `<div class="mock-phone gl-phone"><div class="mock-screen gl-phone-screen">${body}</div></div>`;
    }
    return body;
  }

  const tabsHtml = `<div class="gl-wrap">
  ${modeBar("탭 스타일 9가지", tabModes)}
  ${tabModes
    .map(
      ([mode], i) =>
        `<div class="gl-panel" data-mode-panel="${mode}"${i === 0 ? "" : " hidden"}>${renderTabPanel(mode)}</div>`,
    )
    .join("")}
</div>`;

  const cardModes = [
    ["product", "상품"],
    ["list", "리스트"],
    ["overlay", "이미지 오버레이"],
    ["horizontal", "가로"],
    ["expand", "펼침"],
    ["swipe", "스와이프"],
    ["flip", "뒤집기"],
    ["kpi", "숫자"],
    ["select", "선택"],
  ];

  const cardsHtml = `<div class="gl-wrap">
  ${modeBar("카드 변형 9가지", cardModes)}
  ${cardModes
    .map(
      ([mode, text], i) =>
        `<div class="gl-panel" data-mode-panel="${mode}" data-gl-card-panel="${mode}"${i === 0 ? "" : " hidden"} aria-label="${text} 카드"></div>`,
    )
    .join("")}
</div>`;

  const typeModes = [
    ["chunky", "청키"],
    ["groovy", "그루비"],
    ["pixel", "픽셀"],
    ["stencil", "스텐실"],
    ["outline", "아웃라인"],
    ["gradient", "그라디언트"],
    ["retro3d", "레트로 3D"],
    ["script", "손글씨풍"],
    ["neon", "네온"],
  ];

  const typeHtml = `<div class="gl-wrap">
  <div class="gl-type-bar">
    <label class="gl-label" for="gl-type-input">견본 문구</label>
    <input class="gl-input" id="gl-type-input" type="text" value="디자인 홈" maxlength="24">
  </div>
  ${modeBar("글자 스타일 9가지", typeModes)}
  ${typeModes
    .map(
      ([mode, text], i) =>
        `<div class="gl-panel gl-type-stage" data-mode-panel="${mode}"${i === 0 ? "" : " hidden"}>
          <p class="gl-type-sample gl-type--${mode}" data-gl-type-text aria-label="${text} 스타일">디자인 홈</p>
        </div>`,
    )
    .join("")}
</div>`;

  register(
    "galleries",
    "같은 부품, 다른 모양",
    "검색·탭·카드·글자 스타일의 9가지 변형을 한 화면에서 비교합니다.",
    [
      {
        title: "변형 갤러리",
        desc: "같은 데이터와 상태를 9가지 표현으로 바꿉니다.",
        components: [
          define({
            id: "search-patterns",
            title: "검색 9가지",
            term: "Search Patterns",
            level: "basic",
            reference: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/search",
            desc: "같은 숙소 목록을 기본·자동완성·최근·인기·필터·범위·빈 상태·음성·결과 개수로 바꿉니다.",
            behavior: "galleries",
            status: true,
            wide: true,
            html: searchHtml,
          }),
          define({
            id: "tab-variants",
            title: "탭 9가지",
            term: "Tab Variants",
            level: "basic",
            reference: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
            desc: "하나의 탭 상태와 키보드 이동을 9가지 시각 스타일로 비교합니다.",
            behavior: "galleries",
            status: true,
            wide: true,
            html: tabsHtml,
          }),
          define({
            id: "card-variants",
            title: "카드 9가지",
            term: "Card Variants",
            level: "basic",
            reference: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap",
            desc: "같은 숙소 데이터를 상품·리스트·오버레이·가로·펼침·스와이프·뒤집기·KPI·선택 카드로 표현합니다.",
            behavior: "galleries",
            status: true,
            wide: true,
            html: cardsHtml,
          }),
          define({
            id: "type-styles",
            title: "글자 스타일 9가지",
            term: "Type Styles",
            level: "basic",
            reference: "https://developer.mozilla.org/en-US/docs/Web/CSS/text-shadow",
            desc: "시스템 폰트와 CSS만으로 9가지 타이포그래피 스타일을 실시간 문구로 확인합니다.",
            behavior: "galleries",
            status: true,
            wide: true,
            html: typeHtml,
          }),
        ],
      },
    ],
  );
})();
