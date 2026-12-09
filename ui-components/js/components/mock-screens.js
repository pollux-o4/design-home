/* Mock screens: 9 outside-app surfaces, 9 web hero layouts, and 9 screen states. */
(function () {
  const { define, register } = window.CanvasSamples;
  const { gallery, outsideRows, outsidePanel, heroRows, heroPanel } = window.MockScreensData;

  const places = [
    ["제주 오션뷰 호텔", "189,000원"],
    ["부산 해운대 스위트", "210,000원"],
    ["강릉 한옥 펜션", "145,000원"],
  ];
  const placeCards = (count) =>
    places
      .slice(0, count)
      .map(
        ([name, price]) =>
          `<div class="ms-place-row"><span>${name}</span><strong>${price}</strong></div>`,
      )
      .join("");
  const stateRows = [
    {
      mode: "initial",
      label: "처음 열 때",
      desc: "찜한 숙소 목록을 불러올 준비가 됐어요.",
      kind: "initial",
    },
    {
      mode: "loading",
      label: "불러오는 중",
      desc: "숙소 정보를 가져오고 있어요.",
      kind: "loading",
    },
    {
      mode: "partial",
      label: "일부만 불러옴",
      desc: "2개만 먼저 보여드리고 나머지를 불러와요.",
      kind: "partial",
    },
    {
      mode: "empty",
      label: "비어 있음",
      desc: "아직 찜한 숙소가 없어요.",
      action: "숙소 둘러보기",
      reply: "추천 숙소 목록으로 이동했어요.",
      kind: "empty",
    },
    {
      mode: "error",
      label: "오류",
      desc: "목록을 불러오지 못했어요.",
      action: "다시 시도",
      reply: "찜한 숙소 목록을 다시 불러왔어요.",
      kind: "error",
    },
    {
      mode: "offline",
      label: "인터넷 끊김",
      desc: "오프라인 상태예요. 저장된 목록만 보여드려요.",
      kind: "offline",
    },
    {
      mode: "permission",
      label: "권한 없음",
      desc: "내 주변 숙소를 보려면 위치 권한이 필요해요.",
      action: "권한 허용",
      reply: "위치 권한 요청을 열었어요.",
      kind: "permission",
    },
    { mode: "success", label: "성공", desc: "찜한 숙소 3곳을 모두 불러왔어요.", kind: "success" },
    {
      mode: "update",
      label: "업데이트 필요",
      desc: "안정적인 예약을 위해 새 버전으로 업데이트해 주세요.",
      action: "업데이트",
      reply: "스토어 업데이트 페이지로 이동했어요.",
      kind: "update",
    },
  ];

  const statePanel = (row) => {
    const header = `<div class="ms-app-bar"><strong>찜한 숙소</strong></div>`;
    if (row.kind === "loading") {
      return `${header}<div class="ms-skeleton-list" aria-label="${row.desc}">
        <div class="ms-skeleton"></div><div class="ms-skeleton"></div><div class="ms-skeleton"></div>
      </div>`;
    }
    if (row.kind === "partial") {
      return `${header}${placeCards(2)}<div class="ms-skeleton"></div>`;
    }
    if (row.kind === "offline") {
      return `<div class="ms-offline-banner" role="status">${row.desc}</div>${header}${placeCards(2)}`;
    }
    if (row.kind === "success") {
      return `${header}${placeCards(3)}`;
    }
    if (row.kind === "update") {
      return `${header}<div class="ms-dimmed-list" aria-hidden="true">${placeCards(2)}</div>
        <div class="ms-dialog" role="dialog" aria-label="${row.label}">
          <strong>${row.label}</strong>
          <p>${row.desc}</p>
          <button type="button" class="ms-btn" data-reply="${row.reply}">${row.action}</button>
        </div>`;
    }
    return `${header}<div class="ms-state-box">
      <strong>${row.label}</strong>
      <p>${row.desc}</p>
      ${row.action ? `<button type="button" class="ms-btn" data-reply="${row.reply}">${row.action}</button>` : ""}
    </div>`;
  };

  register(
    "mock-screens",
    "목업으로 보는 화면",
    "앱 바깥에 뜨는 화면, 웹 첫 화면 구성, 화면의 9가지 상태를 목업 프레임 안에서 직접 전환하며 비교합니다.",
    [
      {
        title: "앱 밖에 뜨는 화면",
        desc: "위젯, 잠금화면, 알림, 시트 등 앱 밖에서 사용자를 만나는 9가지 화면입니다.",
        components: [
          define({
            id: "outside-app",
            reference: "https://developer.apple.com/design/human-interface-guidelines/widgets",
            wide: true,
            title: "앱 밖에 뜨는 화면 9가지",
            term: "Outside-App Surfaces",
            level: "advanced",
            desc: "버튼을 눌러 앱 밖에서 뜨는 9가지 화면 형태를 비교해 보세요.",
            behavior: "mockScreens",
            status: true,
            html: gallery({
              label: "앱 밖에 뜨는 화면 방식",
              device: "phone",
              rows: outsideRows,
              panel: outsidePanel,
            }),
          }),
        ],
      },
      {
        title: "웹 첫 화면 구성",
        desc: "방문자가 처음 마주하는 웹 히어로 영역의 9가지 레이아웃입니다.",
        components: [
          define({
            id: "web-hero",
            reference: "https://www.w3.org/WAI/tutorials/page-structure/",
            wide: true,
            title: "웹 첫 화면 구성 9가지",
            term: "Web Hero Layouts",
            level: "advanced",
            desc: "브라우저 프레임 안에서 9가지 웹 첫 화면 구성을 전환해 보세요.",
            behavior: "mockScreens",
            status: true,
            html: gallery({
              label: "웹 첫 화면 구성 방식",
              device: "browser",
              rows: heroRows,
              panel: heroPanel,
            }),
          }),
        ],
      },
      {
        title: "화면 상태",
        desc: "데이터를 불러오기 전부터 오류·업데이트까지 화면이 거치는 9가지 상태입니다.",
        components: [
          define({
            id: "screen-states",
            reference: "https://developer.apple.com/design/human-interface-guidelines/loading",
            title: "화면 상태 9가지",
            term: "Screen States",
            level: "basic",
            desc: "찜한 숙소 목록이 상황에 따라 어떻게 달라지는지 9가지 상태로 확인해 보세요.",
            behavior: "mockScreens",
            status: true,
            html: gallery({
              label: "화면 상태 선택",
              device: "phone",
              rows: stateRows,
              panel: statePanel,
            }),
          }),
        ],
      },
    ],
  );
})();
