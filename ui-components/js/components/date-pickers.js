/* Date pickers: 9 date & time selection patterns in one mode-switched gallery. */
(function () {
  const { define, register } = window.CanvasSamples;

  const MODES = [
    ["calendar", "달력"],
    ["range", "기간"],
    ["wheel", "휠"],
    ["month", "월 선택"],
    ["slots", "시간 슬롯"],
    ["quick", "빠른 선택"],
    ["repeat", "반복"],
    ["strip", "주간 스트립"],
    ["datetime", "날짜+시간"],
  ];

  const MONTHS = Array.from({ length: 12 }, (_, i) => `${i + 1}월`);
  const SLOTS = [
    ["09:30", false],
    ["10:30", false],
    ["11:30", true],
    ["13:00", false],
    ["14:30", false],
    ["16:00", true],
    ["17:30", false],
    ["19:00", false],
  ];
  const QUICK = [
    ["today", "오늘", "2026년 10월 12일"],
    ["weekend", "이번 주말", "2026년 10월 17일 ~ 18일"],
    ["next-week", "다음 주", "2026년 10월 19일 ~ 25일"],
  ];
  const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

  const calendarBox = (kind) => `<div class="dp-cal" data-cal="${kind}">
    <div class="dp-cal-head">
      <button type="button" class="dp-nav" data-cal-prev aria-label="이전 달">이전</button>
      <strong class="dp-cal-title" data-cal-title>2026년 10월</strong>
      <button type="button" class="dp-nav" data-cal-next aria-label="다음 달">다음</button>
    </div>
    <div class="dp-grid" role="grid" aria-label="${kind === "range" ? "기간 선택 달력" : "날짜 선택 달력"}" data-cal-grid></div>
  </div>`;

  const wheelCol = (unit, label, items, active) =>
    `<div class="dp-wheel-col" role="listbox" aria-label="${label}" data-wheel="${unit}">
      ${items
        .map(
          (v) =>
            `<button type="button" class="dp-wheel-item" role="option" aria-selected="${v === active}" data-wheel-val="${v}">${v}${unit === "year" ? "년" : unit === "month" ? "월" : "일"}</button>`,
        )
        .join("")}
    </div>`;

  const modeButtons = MODES.map(
    ([m, label], i) =>
      `<button type="button" data-mode="${m}" aria-pressed="${i === 0}">${label}</button>`,
  ).join("");

  const html = `<div class="dp-gallery">
  <div class="mode-switch dp-modes" data-mode-switch role="group" aria-label="날짜 선택 방식">${modeButtons}</div>
  <div class="dp-stage">
    <section class="dp-panel" data-mode-panel="calendar">${calendarBox("single")}</section>
    <section class="dp-panel" data-mode-panel="range" hidden>
      <p class="dp-summary" data-range-summary>체크인: 2026년 10월 12일 · 체크아웃: 2026년 10월 15일</p>
      ${calendarBox("range")}
    </section>
    <section class="dp-panel" data-mode-panel="wheel" hidden>
      <div class="dp-wheel">
        ${wheelCol("year", "연도", [2025, 2026, 2027, 2028], 2026)}
        ${wheelCol(
          "month",
          "월",
          Array.from({ length: 12 }, (_, i) => i + 1),
          10,
        )}
        ${wheelCol(
          "day",
          "일",
          Array.from({ length: 31 }, (_, i) => i + 1),
          12,
        )}
      </div>
    </section>
    <section class="dp-panel" data-mode-panel="month" hidden>
      <div class="dp-month-grid" role="group" aria-label="월 선택">
        ${MONTHS.map((m, i) => `<button type="button" class="dp-chip" data-month-pick="${i}" aria-pressed="${i === 9}">${m}</button>`).join("")}
      </div>
    </section>
    <section class="dp-panel" data-mode-panel="slots" hidden>
      <div class="dp-chips" role="group" aria-label="예약 시간 선택">
        ${SLOTS.map(([t, off], i) => `<button type="button" class="dp-chip" data-slot="${t}" aria-pressed="${i === 0}"${off ? " disabled" : ""}>${t}${off ? " 마감" : ""}</button>`).join("")}
      </div>
    </section>
    <section class="dp-panel" data-mode-panel="quick" hidden>
      <div class="dp-chips" role="group" aria-label="빠른 날짜 선택">
        ${QUICK.map(([k, label, desc], i) => `<button type="button" class="dp-chip" data-quick="${k}" data-quick-desc="${desc}" aria-pressed="${i === 0}">${label}</button>`).join("")}
      </div>
    </section>
    <section class="dp-panel" data-mode-panel="repeat" hidden>
      <div class="dp-chips" role="group" aria-label="반복 주기">
        <button type="button" class="dp-chip" data-freq="daily" aria-pressed="false">매일</button>
        <button type="button" class="dp-chip" data-freq="weekly" aria-pressed="true">매주</button>
        <button type="button" class="dp-chip" data-freq="monthly" aria-pressed="false">매월</button>
      </div>
      <div class="dp-chips" role="group" aria-label="반복 요일" data-repeat-days>
        ${WEEKDAYS.map((d, i) => `<button type="button" class="dp-day-chip" data-weekday="${d}" aria-pressed="${i === 1 || i === 3}">${d}</button>`).join("")}
      </div>
    </section>
    <section class="dp-panel" data-mode-panel="strip" hidden>
      <div class="dp-strip" role="group" aria-label="주간 날짜 스트립" data-strip></div>
    </section>
    <section class="dp-panel" data-mode-panel="datetime" hidden>
      <div class="dp-datetime">
        <div class="dp-chips" role="group" aria-label="날짜">
          <button type="button" class="dp-chip" data-dt-date="10월 12일" aria-pressed="true">10월 12일</button>
          <button type="button" class="dp-chip" data-dt-date="10월 13일" aria-pressed="false">10월 13일</button>
          <button type="button" class="dp-chip" data-dt-date="10월 14일" aria-pressed="false">10월 14일</button>
        </div>
        <div class="dp-chips" role="group" aria-label="시간">
          <button type="button" class="dp-chip" data-dt-time="10:00" aria-pressed="true">10:00</button>
          <button type="button" class="dp-chip" data-dt-time="14:00" aria-pressed="false">14:00</button>
          <button type="button" class="dp-chip" data-dt-time="18:00" aria-pressed="false">18:00</button>
        </div>
      </div>
    </section>
  </div>
</div>`;

  const desc =
    "달력, 기간, 휠, 월 선택, 시간 슬롯, 빠른 선택, 반복, 주간 스트립, 날짜+시간 9가지 날짜 선택 패턴입니다.";
  register("date-pickers", "날짜 선택", desc, [
    {
      title: "날짜 선택 9가지",
      desc,
      components: [
        define({
          id: "date-pickers",
          reference: "https://developer.apple.com/design/human-interface-guidelines/pickers",
          title: "날짜 선택 9가지",
          term: "Date Pickers",
          level: "basic",
          desc,
          behavior: "datePickers",
          status: true,
          wide: true,
          html,
        }),
      ],
    },
  ]);
})();
