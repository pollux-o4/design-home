/* Shared gallery helper and outside-app surface definitions for mock-screens. */
(function () {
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
  window.MockScreensData = { gallery, outsideRows, outsidePanel };
})();
