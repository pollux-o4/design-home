/* Mock screens: 9 outside-app surfaces, 9 web hero layouts, and 9 screen states in one shared gallery helper. */
(function () {
  const { define, register } = window.CanvasSamples;

  const gallery = ({ label, device = "phone", rows, panel }) => {
    const buttons = rows
      .map(
        (row, i) =>
          `<button type="button" data-mode="${row.mode}" data-device="${row.device || device}" aria-pressed="${i === 0}">${row.label}</button>`,
      )
      .join("");
    const screens = rows
      .map(
        (row, i) =>
          `<div class="mock-screen ms-screen" data-mode-panel="${row.mode}"${i === 0 ? "" : " hidden"}>${panel(row)}</div>`,
      )
      .join("");
    return `<div class="ms-layout">
  <div class="mode-switch ms-modes" data-mode-switch role="group" aria-label="${label}">${buttons}</div>
  <div class="mock-phone ms-frame" data-device="${rows[0]?.device || device}">${screens}</div>
</div>`;
  };

  const outsideRows = [
    {
      mode: "home-widget",
      label: "홈 위젯",
      title: "오늘의 숙소 특가",
      sub: "제주 오션뷰 호텔 · 189,000원",
      action: "위젯 열기",
      reply: "홈 위젯에서 제주 오션뷰 호텔을 열었어요.",
      kind: "widget",
    },
    {
      mode: "lock-widget",
      label: "잠금화면 위젯",
      device: "lock",
      title: "체크인 D-1",
      sub: "내일 오후 3시 · 부산 해운대",
      action: "예약 보기",
      reply: "잠금화면 위젯에서 예약 상세를 열었어요.",
      kind: "lock-widget",
    },
    {
      mode: "live-activity",
      label: "라이브 액티비티",
      device: "lock",
      title: "픽업 차량 도착 4분 전",
      sub: "강릉역 1번 출구 앞 대기 중",
      action: "위치 확인",
      reply: "실시간 픽업 위치를 확인했어요.",
      kind: "live",
    },
    {
      mode: "dynamic-island",
      label: "다이나믹 아일랜드",
      title: "체크인 QR 준비 완료",
      sub: "로비 키오스크에 바로 스캔하세요",
      action: "QR 펼치기",
      reply: "다이나믹 아일랜드에서 QR을 펼쳤어요.",
      kind: "island",
    },
    {
      mode: "push-banner",
      label: "푸시 배너",
      title: "찜한 숙소 가격 인하",
      sub: "강릉 한옥 펜션이 15% 할인 중이에요",
      action: "바로 확인",
      reply: "푸시 알림을 눌러 할인 숙소로 이동했어요.",
      kind: "banner",
    },
    {
      mode: "quick-menu",
      label: "빠른 메뉴",
      title: "앱 아이콘 길게 누르기",
      sub: "자주 쓰는 3가지 작업 바로 실행",
      actions: ["숙소 검색", "내 예약", "찜 목록"],
      kind: "quick",
    },
    {
      mode: "share-sheet",
      label: "공유 시트",
      title: "제주 오션뷰 호텔 공유",
      sub: "링크 복사 또는 대화방에 보내기",
      action: "링크 복사",
      reply: "숙소 링크를 클립보드에 복사했어요.",
      kind: "sheet",
    },
    {
      mode: "app-clip",
      label: "앱 클립",
      title: "설치 없이 바로 체크인",
      sub: "모바일 웹·QR로 10초 만에 객실 키 발급",
      action: "키 발급",
      reply: "앱 클립으로 임시 객실 키를 발급했어요.",
      kind: "clip",
    },
    {
      mode: "watch-alert",
      label: "워치 알림",
      device: "watch",
      title: "체크인 안내",
      sub: "302호 준비 완료",
      action: "확인",
      reply: "워치에서 체크인 알림을 확인했어요.",
      kind: "watch",
    },
  ];

  const outsidePanel = (row) => {
    if (row.kind === "quick") {
      const items = row.actions
        .map(
          (a) =>
            `<button type="button" class="ms-menu-item" data-reply="${a} 화면으로 이동했어요.">${a}</button>`,
        )
        .join("");
      return `<div class="ms-dimmed" aria-hidden="true"><span class="ms-app-dot"></span><span class="ms-app-dot"></span><span class="ms-app-dot"></span></div>
        <div class="ms-quick-menu" role="group" aria-label="${row.title}">${items}</div>`;
    }
    if (row.kind === "lock-widget" || row.kind === "live") {
      return `<div class="ms-lock-clock" aria-hidden="true">09:41</div>
        <div class="ms-lock-card">
          <strong>${row.title}</strong>
          <small>${row.sub}</small>
          <button type="button" class="ms-btn" data-reply="${row.reply}">${row.action}</button>
        </div>`;
    }
    if (row.kind === "watch") {
      return `<div class="ms-watch-card">
        <span class="ms-badge">알림</span>
        <strong>${row.title}</strong>
        <small>${row.sub}</small>
        <button type="button" class="ms-btn" data-reply="${row.reply}">${row.action}</button>
      </div>`;
    }
    if (row.kind === "island") {
      return `<div class="ms-island-pill">
          <strong>${row.title}</strong>
          <small>${row.sub}</small>
          <button type="button" class="ms-btn" data-reply="${row.reply}">${row.action}</button>
        </div>
        <div class="ms-icons" aria-hidden="true">${"<span></span>".repeat(16)}</div>`;
    }
    // Home-screen surfaces sit on an icon grid so the learner sees where each one appears.
    const icons = `<div class="ms-icons" aria-hidden="true">${"<span></span>".repeat(row.kind === "widget" ? 8 : 16)}</div>`;
    return `${row.kind === "widget" ? "" : icons}<div class="ms-surface ms-surface--${row.kind}">
      <span class="ms-badge">${row.label}</span>
      <strong>${row.title}</strong>
      <p>${row.sub}</p>
      <button type="button" class="ms-btn" data-reply="${row.reply}">${row.action}</button>
    </div>${row.kind === "widget" ? icons : ""}`;
  };

  const heroRows = [
    {
      mode: "fullscreen",
      label: "풀스크린 히어로",
      title: "바다 앞 하루를 예약하세요",
      sub: "엄선된 전국 오션뷰 숙소 모음",
      cta: "숙소 둘러보기",
      kind: "full",
    },
    {
      mode: "split",
      label: "좌우 분할",
      title: "가볍게 떠나는 주말",
      sub: "체크인부터 결제까지 한 번에",
      cta: "지금 시작",
      kind: "split",
    },
    {
      mode: "centered",
      label: "가운데 정렬",
      title: "머무는 순간이 여행이 됩니다",
      sub: "검증된 1,200개 스테이",
      cta: "컬렉션 보기",
      kind: "center",
    },
    {
      mode: "search",
      label: "검색창 중심",
      title: "어디로 떠나시나요?",
      sub: "도시, 숙소 이름, 날짜로 바로 찾기",
      cta: "검색",
      kind: "search",
    },
    {
      mode: "video-bg",
      label: "영상 배경",
      title: "움직이는 배경으로 분위기 전달",
      sub: "감속 설정 시 정지 화면 유지",
      cta: "영상 보기",
      kind: "video",
    },
    {
      mode: "carousel",
      label: "슬라이드 배너",
      title: "이달의 추천 테마",
      sub: "버튼으로 배너를 넘겨 보세요",
      kind: "carousel",
    },
    {
      mode: "bento",
      label: "벤토 그리드",
      title: "한눈에 보는 인기 지역",
      sub: "제주 · 부산 · 강릉 · 여수",
      kind: "bento",
    },
    {
      mode: "card-grid",
      label: "카드 그리드형",
      title: "이번 주 인기 숙소",
      sub: "후기 4.8 이상만 모았어요",
      kind: "cards",
    },
    {
      mode: "scroll-expand",
      label: "스크롤 확장",
      title: "스크롤에 맞춰 커지는 히어로",
      sub: "아래로 스크롤해 보세요",
      kind: "scroll",
    },
  ];

  const heroPanel = (row) => {
    const bar = `<div class="ms-address-bar" aria-hidden="true">stay.example.kr</div>`;
    if (row.kind === "search") {
      return `${bar}<div class="ms-hero ms-hero--center">
        <strong>${row.title}</strong>
        <p>${row.sub}</p>
        <div class="ms-search-row">
          <input type="search" class="ms-input" aria-label="여행지 또는 숙소 검색" placeholder="예: 제주 오션뷰" />
          <button type="button" class="ms-btn" data-reply="검색 결과를 불러왔어요.">${row.cta}</button>
        </div>
      </div>`;
    }
    if (row.kind === "carousel") {
      const slides = ["제주 바다 앞 독채", "부산 야경 스위트", "강릉 숲속 한옥"]
        .map(
          (t, i) =>
            `<div class="ms-slide" data-slide="${i}"${i === 0 ? "" : " hidden"}><strong>${t}</strong><small>추천 테마 ${i + 1} / 3</small></div>`,
        )
        .join("");
      const dots = [0, 1, 2]
        .map(
          (i) =>
            `<button type="button" class="ms-dot" data-slide-dot="${i}" aria-label="${i + 1}번 배너 보기" aria-pressed="${i === 0}"></button>`,
        )
        .join("");
      return `${bar}<div class="ms-hero ms-hero--carousel">
        <div class="ms-slides">${slides}</div>
        <div class="ms-dots" role="group" aria-label="배너 선택">${dots}</div>
      </div>`;
    }
    if (row.kind === "bento") {
      return `${bar}<div class="ms-bento">
        <div class="ms-bento-main"><strong>${row.title}</strong><small>${row.sub}</small></div>
        <div class="ms-bento-cell">제주</div>
        <div class="ms-bento-cell">부산</div>
      </div>`;
    }
    if (row.kind === "cards") {
      return `${bar}<div class="ms-hero-cards">
        <strong>${row.title}</strong>
        <div class="ms-mini-grid">
          <div class="ms-mini-card">제주 오션뷰</div>
          <div class="ms-mini-card">부산 스위트</div>
          <div class="ms-mini-card">강릉 한옥</div>
        </div>
      </div>`;
    }
    if (row.kind === "scroll") {
      return `${bar}<div class="ms-scroller" data-scroll-box tabindex="0" aria-label="스크롤 확장 미리보기">
        <div class="ms-scroll-hero" data-scroll-panel>
          <strong>${row.title}</strong>
          <small>${row.sub}</small>
        </div>
        <div class="ms-scroll-spacer">계속 내려서 크기 변화를 확인하세요.</div>
      </div>`;
    }
    if (row.kind === "split") {
      return `${bar}<div class="ms-hero ms-hero--split">
        <div><strong>${row.title}</strong><p>${row.sub}</p><button type="button" class="ms-btn" data-reply="${row.cta} 화면으로 이동했어요.">${row.cta}</button></div>
        <div class="ms-hero-media" aria-hidden="true"></div>
      </div>`;
    }
    return `${bar}<div class="ms-hero ms-hero--${row.kind}">
      <strong>${row.title}</strong>
      <p>${row.sub}</p>
      <button type="button" class="ms-btn" data-reply="${row.cta} 화면으로 이동했어요.">${row.cta}</button>
    </div>`;
  };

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
