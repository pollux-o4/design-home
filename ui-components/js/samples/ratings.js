import { announce } from "./lifecycle.js";
import { tween } from "./tween.js";

const syncStars = (root, value) => {
  for (const label of root.querySelectorAll("[data-star]")) {
    label.classList.toggle("is-filled", Number(label.dataset.star) <= value);
  }
};

// Star pickers share one flow: radio change -> fill stars -> readout -> announce.
function bindStars(root, scope, label, after) {
  const out = root.querySelector("[data-rate-value]");
  scope.on(root, "change", (e) => {
    const input = e.target.closest('input[type="radio"]');
    if (!input) return;
    const val = Number(input.value);
    syncStars(root, val);
    if (out) out.textContent = String(val);
    after?.(val);
    announce(root, `${label} ${val}점을 선택했습니다.${after ? " 태그를 고를 수 있습니다." : ""}`);
  });
}

const npsLabel = (score) => (score >= 9 ? "추천" : score >= 7 ? "중립" : "비추천");

const strategies = {
  "rate-star": (root, scope) => bindStars(root, scope, "별점"),
  "rate-half-star": (root, scope) => bindStars(root, scope, "반 별점"),

  "rate-emoji"(root, scope) {
    scope.on(root, "change", (e) => {
      const input = e.target.closest('input[type="radio"]');
      if (!input) return;
      for (const item of root.querySelectorAll(".rate-emoji-item")) {
        item.classList.toggle("is-selected", item.contains(input));
      }
      announce(root, `만족도 ${input.getAttribute("aria-label")}을 선택했습니다.`);
    });
  },

  "rate-thumbs"(root, scope) {
    const buttons = [...root.querySelectorAll("[data-thumb]")];
    scope.on(root, "click", (e) => {
      const btn = e.target.closest("[data-thumb]");
      if (!btn) return;
      const next = btn.getAttribute("aria-pressed") !== "true";
      for (const b of buttons) {
        b.setAttribute("aria-pressed", String(b === btn ? next : false));
      }
      announce(
        root,
        next ? `${btn.textContent}를 선택했습니다.` : `${btn.textContent} 선택을 해제했습니다.`,
      );
    });
  },

  "rate-slider"(root, scope) {
    const slider = root.querySelector('input[type="range"]');
    const out = root.querySelector("[data-rate-value]");
    if (!slider) return;
    scope.on(slider, "input", () => {
      if (out) out.textContent = `${slider.value} / 10`;
      announce(root, `평점 ${slider.value}점`);
    });
  },

  "rate-nps"(root, scope) {
    const buttons = [...root.querySelectorAll("[data-nps]")];
    const groupOut = root.querySelector("[data-nps-group]");
    scope.on(root, "click", (e) => {
      const btn = e.target.closest("[data-nps]");
      if (!btn) return;
      const score = Number(btn.dataset.nps);
      for (const b of buttons) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      const group = npsLabel(score);
      if (groupOut) groupOut.textContent = group;
      announce(root, `추천 점수 ${score}점, ${group} 그룹입니다.`);
    });
  },

  "rate-summary"(root, scope) {
    const counts = { 5: 5, 4: 3, 3: 1, 2: 1, 1: 0 };
    const avgEl = root.querySelector("[data-rate-average]");
    const countEl = root.querySelector("[data-rate-count]");
    const barsEl = root.querySelector(".rate-bars");
    const stats = () => {
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      const sum = Object.entries(counts).reduce((a, [s, c]) => a + Number(s) * c, 0);
      return { total, avg: sum / total, max: Math.max(...Object.values(counts)) };
    };
    // Bar length is a share of the largest bucket; CSS transitions --fill.
    const paint = ({ max }) => {
      for (const row of root.querySelectorAll("[data-bar-star]")) {
        const n = counts[row.dataset.barStar];
        row.querySelector("[data-bar-count]").textContent = String(n);
        row.querySelector("[data-bar-fill]").style.setProperty("--fill", String(n / max));
      }
    };
    let shown = stats().avg;
    paint(stats());
    scope.on(root.querySelector("[data-add-review]"), "click", () => {
      counts[5] += 1;
      const next = stats();
      paint(next);
      countEl.textContent = `(${next.total}개 리뷰)`;
      barsEl.classList.remove("is-updating");
      void barsEl.offsetWidth;
      barsEl.classList.add("is-updating");
      tween(scope, {
        from: shown,
        to: next.avg,
        ms: 600,
        root,
        step: (v) => {
          avgEl.textContent = v.toFixed(1);
        },
      });
      shown = next.avg;
      announce(root, `5점 리뷰가 추가되어 평균 ${next.avg.toFixed(1)}점이 되었습니다.`);
    });
  },

  "rate-tags"(root, scope) {
    const tagsBox = root.querySelector("[data-rate-tags]");
    bindStars(root, scope, "별점", () => {
      tagsBox.hidden = false;
    });
    scope.on(root, "click", (e) => {
      const btn = e.target.closest(".rate-tag-btn");
      if (!btn) return;
      const next = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(next));
      announce(root, `${btn.textContent} 태그 ${next ? "선택" : "해제"}`);
    });
  },

  "rate-badge"(root, scope) {
    const btn = root.querySelector("[data-refresh-badge]");
    const out = root.querySelector("[data-rate-value]");
    if (!btn || !out) return;
    let current = Number(out.textContent) || 4.5;
    scope.on(btn, "click", () => {
      // Cycle through plausible scores so repeated clicks never exceed 5.0.
      const target = current >= 4.8 ? 4.2 : Number((current + 0.3).toFixed(1));
      const from = current;
      current = target;
      tween(scope, {
        from,
        to: target,
        ms: 320,
        root,
        step: (v) => {
          out.textContent = v.toFixed(1);
        },
        done: () => {
          out.textContent = target.toFixed(1);
          announce(root, `새 평가가 반영되어 ${target.toFixed(1)}점이 되었습니다.`);
        },
      });
    });
  },
};

export function rating(root, scope) {
  const id =
    root.closest("[data-comp-id]")?.dataset.compId ??
    root.querySelector("[data-rating]")?.dataset.rating;
  strategies[id]?.(root, scope);
}
