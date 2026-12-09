/* Galleries behaviors: search-patterns, tab-variants, card-variants, type-styles. */
import { setupSearch } from "./galleries-search.js";
import { announce } from "./lifecycle.js";
import { bySampleId, modeSwitch, won } from "./sample-kit.js";

const TAB_MESSAGES = [
  "전체 숙소 12곳을 보고 있어요.",
  "숙소 카테고리 8곳을 보고 있어요.",
  "지역 가이드 4곳을 보고 있어요.",
  "인기 숙소 모음을 보고 있어요.",
  "신규 오픈 숙소를 보고 있어요.",
  "오늘의 특가 숙소를 보고 있어요.",
  "가족 여행 추천 숙소를 보고 있어요.",
  "반려동물 동반 숙소를 보고 있어요.",
];

function setupTabs(root, scope) {
  let activeIndex = 0;

  function syncTabs(index, focusList = null) {
    activeIndex = index;
    for (const list of root.querySelectorAll('[role="tablist"]')) {
      const tabs = [...list.querySelectorAll('[role="tab"]')];
      const clamped = Math.min(index, tabs.length - 1);
      tabs.forEach((tab, i) => {
        const on = i === clamped;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focusList === list) tab.focus();
      });
      const panel = list.parentElement?.querySelector("[data-gl-tabpanel]");
      if (panel) panel.textContent = TAB_MESSAGES[clamped] ?? TAB_MESSAGES[0];
    }
  }

  modeSwitch(root, scope, (_mode, { label, initial }) => {
    syncTabs(activeIndex);
    if (!initial) announce(root, `${label} 탭 스타일`);
  });

  scope.on(root, "click", (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    const idx = Number(tab.dataset.glTab);
    syncTabs(idx);
    announce(root, `${tab.textContent.trim()} 탭 선택`);
  });

  scope.on(root, "keydown", (e) => {
    const list = e.target.closest('[role="tablist"]');
    if (!list) return;
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const cur = tabs.indexOf(document.activeElement);
    if (cur === -1) return;
    const nextMap = {
      ArrowRight: (cur + 1) % tabs.length,
      ArrowDown: (cur + 1) % tabs.length,
      ArrowLeft: (cur - 1 + tabs.length) % tabs.length,
      ArrowUp: (cur - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = nextMap[e.key];
    if (next === undefined) return;
    e.preventDefault();
    syncTabs(next, list);
    announce(root, `${tabs[next].textContent.trim()} 탭 선택`);
  });
}

const CARDS = [
  {
    id: 1,
    title: "제주 오션뷰 호텔",
    sub: "제주시 · 조식 포함",
    price: 189000,
    thumb: "gl-thumb",
    kpi: "98%",
    kpiLabel: "재방문율",
  },
  {
    id: 2,
    title: "부산 해운대 레지던스",
    sub: "해운대구 · 오션테라스",
    price: 165000,
    thumb: "gl-thumb gl-thumb--2",
    kpi: "4.9",
    kpiLabel: "평균 평점",
  },
  {
    id: 3,
    title: "강릉 경포대 펜션",
    sub: "강릉시 · 바비큐",
    price: 118000,
    thumb: "gl-thumb gl-thumb--3",
    kpi: "312건",
    kpiLabel: "이번 주 예약",
  },
];

const CARD_RENDERERS = {
  product: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<article class="gl-card"><div class="${c.thumb}"></div><h4 class="gl-card-title">${c.title}</h4><p class="gl-card-sub">${c.sub} · ${won(c.price)}</p></article>`,
    ).join("")}</div>`,
  list: () =>
    `<ul class="gl-list">${CARDS.map(
      (c) =>
        `<li class="gl-item"><span>${c.title}</span><span class="gl-meta">${won(c.price)}</span></li>`,
    ).join("")}</ul>`,
  overlay: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<article class="gl-card gl-card--overlay"><div class="${c.thumb}"></div><div class="gl-card-overlay-body"><h4 class="gl-card-title">${c.title}</h4><p class="gl-card-sub">${won(c.price)}</p></div></article>`,
    ).join("")}</div>`,
  horizontal: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<article class="gl-card gl-card--horizontal"><div class="${c.thumb}"></div><div><h4 class="gl-card-title">${c.title}</h4><p class="gl-card-sub">${won(c.price)}</p></div></article>`,
    ).join("")}</div>`,
  expand: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<article class="gl-card"><h4 class="gl-card-title">${c.title}</h4><p class="gl-card-sub">${won(c.price)}</p><button type="button" class="gl-btn" data-gl-expand aria-expanded="false">상세 보기</button><p class="gl-card-sub" data-gl-expand-body hidden>${c.sub} · 무료 취소 가능</p></article>`,
    ).join("")}</div>`,
  swipe: () =>
    `<div class="gl-swipe-row">${CARDS.map(
      (c) =>
        `<article class="gl-card"><div class="${c.thumb}"></div><h4 class="gl-card-title">${c.title}</h4><p class="gl-card-sub">${won(c.price)}</p></article>`,
    ).join("")}</div>`,
  flip: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<article class="gl-card"><div data-gl-front><h4 class="gl-card-title">${c.title}</h4><p class="gl-card-sub">${won(c.price)}</p></div><div data-gl-back hidden><h4 class="gl-card-title">체크인 안내</h4><p class="gl-card-sub">${c.sub}</p></div><button type="button" class="gl-btn" data-gl-flip aria-pressed="false">뒤집기</button></article>`,
    ).join("")}</div>`,
  kpi: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<article class="gl-card"><span class="gl-card-sub">${c.kpiLabel}</span><strong class="gl-kpi-val">${c.kpi}</strong><span class="gl-meta">${c.title}</span></article>`,
    ).join("")}</div>`,
  select: () =>
    `<div class="gl-card-grid">${CARDS.map(
      (c) =>
        `<button type="button" class="gl-card gl-card-select" role="checkbox" aria-checked="false"><span class="gl-card-title">${c.title}</span><span class="gl-card-sub">${won(c.price)}</span></button>`,
    ).join("")}</div>`,
};

function setupCards(root, scope) {
  modeSwitch(root, scope, (mode, { label, initial }) => {
    const panel = root.querySelector(`[data-gl-card-panel="${mode}"]`);
    if (panel && !panel.hasChildNodes()) panel.innerHTML = CARD_RENDERERS[mode]();
    if (!initial) announce(root, `${label} 카드`);
  });

  scope.on(root, "click", (e) => {
    const exp = e.target.closest("[data-gl-expand]");
    if (exp) {
      const next = exp.getAttribute("aria-expanded") !== "true";
      exp.setAttribute("aria-expanded", String(next));
      const body = exp.parentElement?.querySelector("[data-gl-expand-body]");
      if (body) body.hidden = !next;
      announce(root, next ? "카드 상세 펼침" : "카드 상세 접힘");
      return;
    }
    const flip = e.target.closest("[data-gl-flip]");
    if (flip) {
      const next = flip.getAttribute("aria-pressed") !== "true";
      flip.setAttribute("aria-pressed", String(next));
      const card = flip.closest(".gl-card");
      const front = card?.querySelector("[data-gl-front]");
      const back = card?.querySelector("[data-gl-back]");
      if (front) front.hidden = next;
      if (back) back.hidden = !next;
      announce(root, next ? "카드 뒷면" : "카드 앞면");
      return;
    }
    const sel = e.target.closest('[role="checkbox"]');
    if (sel) {
      const next = sel.getAttribute("aria-checked") !== "true";
      sel.setAttribute("aria-checked", String(next));
      announce(root, next ? "카드 선택됨" : "카드 선택 해제");
    }
  });
}

function setupTypeStyles(root, scope) {
  const input = root.querySelector("#gl-type-input");
  modeSwitch(root, scope, (_mode, { label, initial }) => {
    if (!initial) announce(root, `${label} 글자 스타일`);
  });
  scope.on(input, "input", () => {
    const text = input.value || "디자인 홈";
    for (const el of root.querySelectorAll("[data-gl-type-text]")) {
      el.textContent = text;
    }
    announce(root, `견본 문구: ${text}`);
  });
}

export const galleries = bySampleId({
  "search-patterns": (root, scope) => setupSearch(root, scope, modeSwitch),
  "tab-variants": setupTabs,
  "card-variants": setupCards,
  "type-styles": setupTypeStyles,
});
