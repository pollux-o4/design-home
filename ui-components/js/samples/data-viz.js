import { announce } from "./lifecycle.js";
import { bySampleId, countTo, replay } from "./sample-kit.js";

const scaleLinear = ([d0, d1], [r0, r1]) => {
  const span = d1 - d0 || 1;
  return (v) => r0 + ((v - d0) / span) * (r1 - r0);
};

const arcDash = (fraction, r) => {
  const c = 2 * Math.PI * r;
  return {
    dasharray: c.toFixed(1),
    dashoffset: (c * (1 - Math.max(0, Math.min(1, fraction)))).toFixed(1),
  };
};

const applyArc = (el, fraction, r) => {
  const { dasharray, dashoffset } = arcDash(fraction, r);
  el.style.setProperty("stroke-dasharray", dasharray);
  el.style.setProperty("stroke-dashoffset", dashoffset);
};

const strategies = {
  "chart-bar"(root, scope) {
    const sets = [
      [42, 68, 55, 84, 73],
      [64, 52, 78, 60, 92],
    ];
    let idx = 0;
    const bars = [...root.querySelectorAll("[data-chart-bar]")];
    const labels = [...root.querySelectorAll("[data-bar-label]")];
    const btn = root.querySelector("[data-viz-period]");
    const summary = root.querySelector("[data-chart-summary]");
    const yScale = scaleLinear([0, 100], [100, 16]);

    const paint = (data) => {
      bars.forEach((bar, i) => {
        const val = data[i];
        const y = yScale(val);
        bar.dataset.value = String(val);
        bar.setAttribute("y", y.toFixed(1));
        bar.setAttribute("height", (100 - y).toFixed(1));
        if (labels[i]) {
          labels[i].textContent = String(val);
          labels[i].setAttribute("y", (y - 5).toFixed(1));
        }
      });
    };
    paint(sets[0]);

    scope.on(btn, "click", () => {
      idx = (idx + 1) % sets.length;
      paint(sets[idx]);
      if (summary)
        summary.textContent = `월~금 주간 활성 사용자 수는 ${sets[idx].join(", ")}천 명입니다.`;
      announce(root, "기간이 변경되어 막대 차트를 다시 그렸습니다.");
    });
  },

  "chart-stacked"(root, scope) {
    const legend = root.querySelector("[data-chart-legend]");
    const summary = root.querySelector("[data-chart-summary]");
    if (!legend) return;

    scope.on(legend, "click", (e) => {
      const btn = e.target.closest("[data-series]");
      if (!btn) return;
      const next = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(next));
      const series = btn.dataset.series;
      for (const rect of root.querySelectorAll(`[data-chart-series="${series}"]`)) {
        rect.classList.toggle("is-hidden", !next);
      }
      if (summary)
        summary.textContent = `${btn.textContent.trim()} 시리즈가 ${next ? "표시" : "숨김"} 상태입니다.`;
      announce(root, `${btn.textContent.trim()} 시리즈를 ${next ? "켰습니다" : "껐습니다"}.`);
    });
  },

  "chart-heatmap"(root, scope) {
    const detail = root.querySelector("[data-chart-detail]");
    const cells = [...root.querySelectorAll("[data-chart-cell]")];
    scope.on(root, "click", (e) => {
      const cell = e.target.closest("[data-chart-cell]");
      if (!cell) return;
      for (const c of cells) c.classList.remove("is-selected");
      cell.classList.add("is-selected");
      const msg = `${cell.dataset.day}일차 활동: ${cell.dataset.value}건`;
      if (detail) detail.textContent = msg;
      announce(root, msg);
    });
  },

  "chart-line"(root, scope) {
    const tip = root.querySelector("[data-chart-tooltip]");
    const points = [...root.querySelectorAll("[data-chart-point]")];
    if (!tip) return;
    const show = (pt) => {
      tip.textContent = pt.dataset.label;
      tip.hidden = false;
      announce(root, pt.dataset.label);
    };
    for (const pt of points) {
      scope.on(pt, "focus", () => show(pt));
      scope.on(pt, "mouseenter", () => show(pt));
      scope.on(pt, "blur", () => {
        tip.hidden = true;
      });
    }
  },

  "chart-sparkline"(root, scope) {
    const sets = [
      { vals: [18, 28, 22, 42, 34, 52, 60], delta: "+12%" },
      { vals: [30, 22, 36, 28, 44, 38, 48], delta: "+18%" },
    ];
    let idx = 0;
    const line = root.querySelector("[data-spark-line]");
    const deltaEl = root.querySelector("[data-chart-delta]");
    const btn = root.querySelector("[data-spark-refresh]");
    const xScale = scaleLinear([0, 6], [4, 136]);
    const yScale = scaleLinear([0, 70], [36, 4]);

    scope.on(btn, "click", () => {
      idx = (idx + 1) % sets.length;
      const cur = sets[idx];
      if (line) {
        line.setAttribute(
          "points",
          cur.vals.map((v, i) => `${xScale(i).toFixed(1)},${yScale(v).toFixed(1)}`).join(" "),
        );
        replay(line, "is-draw");
      }
      if (deltaEl) deltaEl.textContent = cur.delta;
      announce(root, `새 데이터로 갱신되어 증감률이 ${cur.delta}입니다.`);
    });
  },

  "chart-kpi"(root, scope) {
    const valEl = root.querySelector("[data-chart-value]");
    const deltaEl = root.querySelector("[data-kpi-delta]");
    const btn = root.querySelector("[data-kpi-refresh]");
    if (!valEl || !btn) return;
    let high = false;

    scope.on(btn, "click", () => {
      high = !high;
      const target = high ? 1480 : 1240;
      if (deltaEl) deltaEl.textContent = high ? "+14.2%" : "+8.4%";
      countTo(scope, root, valEl, target, {
        format: (v) => `${Math.round(v).toLocaleString("ko-KR")}만원`,
        done: () =>
          announce(root, `순수익이 ${target.toLocaleString("ko-KR")}만원으로 갱신되었습니다.`),
      });
    });
  },

  "chart-donut"(root, scope) {
    const segs = [...root.querySelectorAll("[data-donut-seg]")];
    const center = root.querySelector("[data-chart-center]");
    const legend = root.querySelector("[data-chart-legend]");
    if (!segs.length || !legend) return;
    const shares = [0.58, 0.3, 0.12];
    const r = 44;
    const c = 2 * Math.PI * r;
    const gap = 2;
    let offset = 0;
    segs.forEach((seg, i) => {
      const { dasharray } = arcDash(shares[i], r);
      const len = Math.max(0, Number(dasharray) - gap);
      seg.style.setProperty("stroke-dasharray", `${len.toFixed(1)} ${(c - len).toFixed(1)}`);
      seg.style.setProperty("stroke-dashoffset", (-offset).toFixed(1));
      offset += Number(dasharray);
    });

    scope.on(legend, "click", (e) => {
      const btn = e.target.closest("[data-seg]");
      if (!btn) return;
      const activeIdx = Number(btn.dataset.idx);
      for (const b of legend.querySelectorAll("button")) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      segs.forEach((seg, i) => seg.classList.toggle("is-active", i === activeIdx));
      if (center) center.textContent = btn.dataset.seg;
      announce(root, `${btn.dataset.seg} 비중을 선택했습니다.`);
    });
  },

  "chart-gauge"(root, scope) {
    const arc = root.querySelector("[data-gauge-arc]");
    const slider = root.querySelector('input[type="range"]');
    const out = root.querySelector("[data-chart-value]");
    if (!arc || !slider || !out) return;
    const halfArc = Math.PI * 50;
    const paint = (pct) => {
      arc.style.setProperty("stroke-dasharray", halfArc.toFixed(1));
      arc.style.setProperty("stroke-dashoffset", (halfArc * (1 - pct / 100)).toFixed(1));
    };
    paint(Number(slider.value));

    scope.on(slider, "input", () => {
      const pct = Number(slider.value);
      paint(pct);
      out.textContent = `${pct}%`;
      announce(root, `목표 달성률 ${pct}%`);
    });
  },

  "chart-progress-ring"(root, scope) {
    const arc = root.querySelector("[data-ring-arc]");
    const out = root.querySelector("[data-chart-value]");
    const btn = root.querySelector("[data-ring-advance]");
    if (!arc || !out || !btn) return;
    let pct = 45;
    applyArc(arc, pct / 100, 44);

    scope.on(btn, "click", () => {
      pct = pct >= 100 ? 25 : Math.min(100, pct + 15);
      applyArc(arc, pct / 100, 44);
      countTo(scope, root, out, pct, {
        format: (v) => `${Math.round(v)}%`,
        done: () => announce(root, `진행률이 ${pct}%가 되었습니다.`),
      });
    });
  },
};

export const dataViz = bySampleId(strategies);
