/* Search patterns gallery: 9 search variants over one shared 12-item stay list. */
import { announce } from "./lifecycle.js";
import { won } from "./sample-kit.js";

const STAYS = [
  { id: 1, name: "제주 오션뷰 호텔", region: "제주", price: 189000, category: "숙소" },
  { id: 2, name: "제주 돌담 스테이", region: "제주", price: 125000, category: "숙소" },
  { id: 3, name: "서귀포 감귤 하우스", region: "제주", price: 98000, category: "지역" },
  { id: 4, name: "부산 해운대 레지던스", region: "부산", price: 165000, category: "숙소" },
  { id: 5, name: "부산 광안리 로프트", region: "부산", price: 142000, category: "숙소" },
  { id: 6, name: "강릉 경포대 펜션", region: "강원", price: 118000, category: "숙소" },
  { id: 7, name: "속초 바다정원", region: "강원", price: 134000, category: "지역" },
  { id: 8, name: "평창 숲속 캐빈", region: "강원", price: 210000, category: "숙소" },
  { id: 9, name: "서울 북촌 한옥", region: "서울", price: 245000, category: "숙소" },
  { id: 10, name: "서울 성수 스튜디오", region: "서울", price: 158000, category: "지역" },
  { id: 11, name: "여수 밤바다 테라스", region: "전남", price: 149000, category: "숙소" },
  { id: 12, name: "경주 황리단길 a+b 스테이", region: "경북", price: 112000, category: "숙소" },
];

const POPULAR = [
  { term: "제주 오션뷰", dir: "up", delta: "▲2" },
  { term: "부산 해운대", dir: "same", delta: "-" },
  { term: "서울 한옥", dir: "up", delta: "▲1" },
  { term: "강릉 펜션", dir: "down", delta: "▼1" },
  { term: "a+b 스테이", dir: "up", delta: "▲3" },
];

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function highlight(text, query) {
  const safeText = escapeHtml(text);
  const q = query.trim();
  if (!q) return safeText;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safeText.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
}

const listHtml = (items, query = "", useHighlight = false) =>
  `<ul class="gl-list">${items
    .map(
      (it) =>
        `<li class="gl-item"><span>${useHighlight ? highlight(it.name, query) : escapeHtml(it.name)}</span><span class="gl-meta">${it.region} · ${won(it.price)}</span></li>`,
    )
    .join("")}</ul>`;

export function setupSearch(root, scope, modeSwitch) {
  const input = root.querySelector("#gl-search-input");
  const micBtn = root.querySelector("[data-gl-mic]");
  const state = {
    mode: "basic",
    query: "",
    recent: ["제주", "해운대", "한옥"],
    minPrice: 90000,
    maxPrice: 250000,
    region: "전체",
    scope: "전체",
    listening: false,
  };

  const matchQuery = (it) => {
    const q = state.query.trim().toLowerCase();
    return !q || it.name.toLowerCase().includes(q) || it.region.toLowerCase().includes(q);
  };

  const RENDERERS = {
    basic: () => listHtml(STAYS.filter(matchQuery)),
    autocomplete: () => listHtml(STAYS.filter(matchQuery).slice(0, 6), state.query, true),
    recent: () => {
      const chips = state.recent.length
        ? state.recent
            .map(
              (term) =>
                `<span class="gl-chip"><button type="button" class="gl-btn" data-gl-fill="${escapeHtml(term)}">${escapeHtml(term)}</button><button type="button" class="gl-btn" data-gl-del="${escapeHtml(term)}" aria-label="${escapeHtml(term)} 삭제">삭제</button></span>`,
            )
            .join("") +
          `<button type="button" class="gl-btn" data-gl-clear-recent>전체 지우기</button>`
        : `<span class="gl-meta">최근 검색어가 없어요.</span>`;
      return `<div class="gl-row-wrap">${chips}</div>${listHtml(STAYS.filter(matchQuery).slice(0, 4))}`;
    },
    popular: () =>
      `<ul class="gl-list">${POPULAR.map(
        (p, i) =>
          `<li class="gl-item"><span>${i + 1}. <button type="button" class="gl-btn" data-gl-fill="${p.term}">${p.term}</button></span><span class="gl-rank-${p.dir === "down" ? "down" : "up"}">${p.delta}</span></li>`,
      ).join("")}</ul>`,
    filter: () => {
      const lo = Math.min(state.minPrice, state.maxPrice);
      const hi = Math.max(state.minPrice, state.maxPrice);
      const chips = ["전체", "제주", "부산", "강원", "서울"]
        .map(
          (r) =>
            `<button type="button" class="gl-chip" data-gl-region="${r}" aria-pressed="${state.region === r}">${r}</button>`,
        )
        .join("");
      const items = STAYS.filter(
        (it) =>
          matchQuery(it) &&
          (state.region === "전체" || it.region === state.region) &&
          it.price >= lo &&
          it.price <= hi,
      );
      return `<div class="gl-range-wrap">
        <span class="gl-meta">가격: ${won(lo)} ~ ${won(hi)}</span>
        <input type="range" min="90000" max="250000" step="10000" value="${state.minPrice}" data-gl-range="min" aria-label="최소 가격">
        <input type="range" min="90000" max="250000" step="10000" value="${state.maxPrice}" data-gl-range="max" aria-label="최대 가격">
      </div>
      <div class="gl-row-wrap">${chips}</div>${listHtml(items)}`;
    },
    scope: () => {
      const tabs = ["전체", "숙소", "지역"]
        .map(
          (s) =>
            `<button type="button" class="gl-chip" data-gl-scope="${s}" aria-pressed="${state.scope === s}">${s}</button>`,
        )
        .join("");
      const items = STAYS.filter(
        (it) => matchQuery(it) && (state.scope === "전체" || it.category === state.scope),
      );
      return `<div class="gl-row-wrap">${tabs}</div>${listHtml(items)}`;
    },
    empty: () =>
      `<div class="gl-empty"><p>조건에 맞는 숙소가 없어요.</p><button type="button" class="gl-btn" data-gl-fill="제주">추천 검색어: 제주</button></div>`,
    voice: () =>
      `<p class="gl-meta">${state.listening ? "음성을 듣고 있어요..." : "음성 입력 버튼을 눌러 말해보세요."}</p>${listHtml(STAYS.filter(matchQuery).slice(0, 5))}`,
    count: () => {
      const items = STAYS.filter(matchQuery);
      return `<p class="gl-meta">검색 결과 ${items.length}건</p>${listHtml(items)}`;
    },
  };

  function render() {
    const panel = root.querySelector(`[data-gl-search-panel="${state.mode}"]`);
    if (panel) panel.innerHTML = (RENDERERS[state.mode] ?? RENDERERS.basic)();
    if (micBtn) micBtn.hidden = state.mode !== "voice";
  }

  modeSwitch(root, scope, (mode, { label, initial }) => {
    state.mode = mode;
    render();
    if (!initial) announce(root, `${label} 검색`);
  });

  scope.on(input, "input", () => {
    state.query = input.value;
    render();
  });

  scope.on(root, "input", (e) => {
    const r = e.target.closest("[data-gl-range]");
    if (!r) return;
    if (r.dataset.glRange === "min") state.minPrice = Number(r.value);
    else state.maxPrice = Number(r.value);
    render();
  });

  scope.on(root, "click", (e) => {
    const fill = e.target.closest("[data-gl-fill]");
    if (fill) {
      input.value = fill.dataset.glFill;
      state.query = input.value;
      render();
      announce(root, `${state.query} 검색`);
      return;
    }
    const del = e.target.closest("[data-gl-del]");
    if (del) {
      state.recent = state.recent.filter((t) => t !== del.dataset.glDel);
      render();
      announce(root, "최근 검색 삭제");
      return;
    }
    if (e.target.closest("[data-gl-clear-recent]")) {
      state.recent = [];
      render();
      announce(root, "최근 검색 전체 지우기");
      return;
    }
    const reg = e.target.closest("[data-gl-region]");
    if (reg) {
      state.region = reg.dataset.glRegion;
      render();
      announce(root, `${state.region} 필터`);
      return;
    }
    const sc = e.target.closest("[data-gl-scope]");
    if (sc) {
      state.scope = sc.dataset.glScope;
      render();
      announce(root, `${state.scope} 범위`);
      return;
    }
    if (e.target.closest("[data-gl-mic]")) {
      state.listening = !state.listening;
      micBtn.setAttribute("aria-pressed", String(state.listening));
      if (state.listening) {
        input.value = "제주 오션뷰";
        state.query = input.value;
      }
      render();
      announce(root, state.listening ? "음성 인식 중" : "음성 인식 종료");
    }
  });
}
