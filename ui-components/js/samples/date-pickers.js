/* Date pickers gallery behavior: 9 date & time selection modes. */
import {
  TODAY,
  addDays,
  formatKoDate,
  isoDate,
  monthGrid,
  parseIsoDate,
  sameDay,
} from "./calendar.js";
import { announce } from "./lifecycle.js";
import { bySampleId, modeSwitch } from "./sample-kit.js";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const KEY_STEP = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

function renderCalendar(calEl, state, isRange) {
  const title = calEl.querySelector("[data-cal-title]");
  const grid = calEl.querySelector("[data-cal-grid]");
  title.textContent = `${state.year}년 ${state.month + 1}월`;
  const headers = WEEKDAYS.map(
    (d) => `<span class="dp-dow" role="columnheader" aria-label="${d}요일">${d}</span>`,
  ).join("");
  const cells = monthGrid(state.year, state.month)
    .map(({ date, inMonth }) => {
      const iso = isoDate(date);
      const isToday = sameDay(date, TODAY);
      const selected = isRange
        ? sameDay(date, state.start) || sameDay(date, state.end)
        : sameDay(date, state.selected);
      const inRange =
        isRange && state.start && state.end && date >= state.start && date <= state.end;
      return `<button type="button" class="dp-day" role="gridcell" data-date="${iso}" data-in-month="${inMonth}" data-today="${isToday}" data-in-range="${Boolean(inRange)}" aria-selected="${selected}">${date.getDate()}</button>`;
    })
    .join("");
  grid.innerHTML = headers + cells;
}

function renderStrip(stripEl, activeDate) {
  stripEl.innerHTML = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(TODAY, i);
    const iso = isoDate(d);
    const on = sameDay(d, activeDate);
    return `<button type="button" class="dp-strip-day" data-strip-date="${iso}" aria-pressed="${on}"><span>${WEEKDAYS[d.getDay()]}</span><strong>${d.getDate()}</strong></button>`;
  }).join("");
}

function setPressed(group, target) {
  for (const b of group.querySelectorAll("button")) {
    b.setAttribute("aria-pressed", String(b === target));
  }
}

function initDatePickers(root, scope) {
  const single = { year: 2026, month: 9, selected: TODAY };
  const range = { year: 2026, month: 9, start: TODAY, end: addDays(TODAY, 3) };
  let stripDate = TODAY;

  const singleCal = root.querySelector('[data-cal="single"]');
  const rangeCal = root.querySelector('[data-cal="range"]');
  const rangeSummary = root.querySelector("[data-range-summary]");
  const stripEl = root.querySelector("[data-strip]");

  renderCalendar(singleCal, single, false);
  renderCalendar(rangeCal, range, true);
  renderStrip(stripEl, stripDate);

  modeSwitch(root, scope, (_mode, { label, initial }) => {
    if (!initial) announce(root, `${label} 모드`);
  });

  function updateRangeSummary() {
    rangeSummary.textContent = range.end
      ? `체크인: ${formatKoDate(range.start)} · 체크아웃: ${formatKoDate(range.end)}`
      : `체크인: ${formatKoDate(range.start)} · 체크아웃을 선택하세요`;
  }

  scope.on(root, "click", (event) => {
    const btn = event.target.closest("button");
    if (!btn || btn.disabled) return;

    const cal = btn.closest("[data-cal]");
    if (cal) {
      const isRange = cal.dataset.cal === "range";
      const st = isRange ? range : single;
      if (btn.hasAttribute("data-cal-prev") || btn.hasAttribute("data-cal-next")) {
        const delta = btn.hasAttribute("data-cal-prev") ? -1 : 1;
        const next = new Date(st.year, st.month + delta, 1);
        st.year = next.getFullYear();
        st.month = next.getMonth();
        renderCalendar(cal, st, isRange);
        announce(root, `${st.year}년 ${st.month + 1}월`);
        return;
      }
      if (btn.dataset.date) {
        const picked = parseIsoDate(btn.dataset.date);
        if (isRange) {
          if (!range.start || range.end || picked < range.start) {
            range.start = picked;
            range.end = null;
          } else {
            range.end = picked;
          }
          renderCalendar(cal, range, true);
          updateRangeSummary();
          announce(root, rangeSummary.textContent);
        } else {
          single.selected = picked;
          renderCalendar(cal, single, false);
          announce(root, `${formatKoDate(picked)} 선택`);
        }
        return;
      }
    }

    if (btn.dataset.wheelVal) {
      const col = btn.closest("[data-wheel]");
      for (const item of col.querySelectorAll("[data-wheel-val]")) {
        item.setAttribute("aria-selected", String(item === btn));
      }
      const getVal = (u) =>
        root.querySelector(`[data-wheel="${u}"] [aria-selected="true"]`)?.dataset.wheelVal;
      announce(root, `${getVal("year")}년 ${getVal("month")}월 ${getVal("day")}일 선택`);
      return;
    }

    if (btn.dataset.monthPick) {
      setPressed(btn.parentElement, btn);
      announce(root, `2026년 ${Number(btn.dataset.monthPick) + 1}월 선택`);
      return;
    }

    if (btn.dataset.slot) {
      setPressed(btn.parentElement, btn);
      announce(root, `${btn.dataset.slot} 시간 선택`);
      return;
    }

    if (btn.dataset.quick) {
      setPressed(btn.parentElement, btn);
      announce(root, `${btn.textContent.trim()}: ${btn.dataset.quickDesc}`);
      return;
    }

    if (btn.dataset.freq) {
      setPressed(btn.parentElement, btn);
      root.querySelector("[data-repeat-days]").hidden = btn.dataset.freq !== "weekly";
      announce(root, `${btn.textContent.trim()} 반복`);
      return;
    }

    if (btn.dataset.weekday) {
      const next = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(next));
      const active = [...root.querySelectorAll('[data-weekday][aria-pressed="true"]')].map(
        (b) => b.dataset.weekday,
      );
      announce(root, active.length ? `매주 ${active.join("·")} 반복` : "반복 요일 없음");
      return;
    }

    if (btn.dataset.stripDate) {
      stripDate = parseIsoDate(btn.dataset.stripDate);
      renderStrip(stripEl, stripDate);
      announce(root, `${formatKoDate(stripDate)} 선택`);
      return;
    }

    if (btn.dataset.dtDate || btn.dataset.dtTime) {
      setPressed(btn.parentElement, btn);
      const d = root.querySelector('[data-dt-date][aria-pressed="true"]')?.dataset.dtDate;
      const t = root.querySelector('[data-dt-time][aria-pressed="true"]')?.dataset.dtTime;
      announce(root, `${d} ${t} 선택`);
    }
  });

  scope.on(root, "keydown", (event) => {
    const step = KEY_STEP[event.key];
    const dayBtn = event.target.closest("[data-date]");
    if (!step || !dayBtn) return;
    event.preventDefault();
    const cal = dayBtn.closest("[data-cal]");
    const isRange = cal.dataset.cal === "range";
    const st = isRange ? range : single;
    const nextDate = addDays(parseIsoDate(dayBtn.dataset.date), step);
    st.year = nextDate.getFullYear();
    st.month = nextDate.getMonth();
    if (!isRange) st.selected = nextDate;
    renderCalendar(cal, st, isRange);
    cal.querySelector(`[data-date="${isoDate(nextDate)}"]`)?.focus();
    announce(root, `${formatKoDate(nextDate)} 이동`);
  });
}

export const datePickers = bySampleId({
  "date-pickers": initDatePickers,
});
