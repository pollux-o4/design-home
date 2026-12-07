import { announce } from "./lifecycle.js";
import { prefersReducedMotion as reduced, tween as run } from "./tween.js";
// Strategy map: one entry per bias, dispatched from the panel's data-bias id.
const won = (n) => `${Math.round(n).toLocaleString("ko-KR")}원`;
const tween = (scope, from, to, ms, step) => run(scope, { from, to, ms, step });
const act = (root, scope, name, handler) => {
  const el = root.querySelector(`[data-action="${name}"]`);
  if (el) scope.on(el, "click", handler);
};
const strategies = {
  "bias-anchoring"(root, scope) {
    const anchor = root.querySelector("[data-anchor]"),
      price = root.querySelector("[data-price]");
    let shown = false;
    act(root, scope, "reveal", () => {
      shown = !shown;
      anchor.classList.toggle("is-struck", shown);
      tween(scope, shown ? 300000 : 190000, shown ? 190000 : 300000, 700, (v) => {
        price.textContent = won(v);
      });
      announce(root, shown ? "기준가 덕분에 190,000원이 싸게 느껴져요." : "할인 전 가격입니다.");
    });
    act(root, scope, "toggle", (event) => {
      const hide = anchor.classList.toggle("is-hidden");
      event.currentTarget.textContent = hide ? "기준가 보이기" : "기준가 숨기기";
      announce(
        root,
        hide ? "비교할 기준이 없으면 같은 가격도 덜 싸 보여요." : "기준가가 다시 보입니다.",
      );
    });
  },
  "bias-loss-aversion"(root, scope) {
    const clock = root.querySelector("[data-clock]"),
      meter = root.querySelector("[data-meter]"),
      copy = root.querySelector("[data-frame]"),
      label = root.querySelector("[data-frame-label]");
    let left = 2 * 3600 + 29 * 60 + 30;
    const tick = () => {
      left = left > 0 ? left - 1 : 9000;
      const h = String(Math.floor(left / 3600)).padStart(2, "0"),
        m = String(Math.floor((left % 3600) / 60)).padStart(2, "0"),
        s = String(left % 60).padStart(2, "0");
      clock.textContent = `${h}:${m}:${s}`;
      meter.style.setProperty("--fill", `${(left / 9000) * 100}%`);
    };
    tick();
    const id = setInterval(tick, 1000);
    scope.own(() => clearInterval(id));
    let loss = true;
    act(root, scope, "frame", (event) => {
      loss = !loss;
      root.querySelector(".bias-panel").classList.toggle("is-gain", !loss);
      label.textContent = loss ? "적립금이 사라져요" : "적립금을 쓸 수 있어요";
      copy.textContent = loss ? "오늘 자정에 사라져요" : "오늘 쓰면 30,000원 할인";
      event.currentTarget.textContent = loss ? "얻는 쪽으로 말하기" : "잃는 쪽으로 말하기";
      announce(
        root,
        loss ? "잃는다는 말이 더 급하게 느껴집니다." : "같은 혜택을 얻는 말로 바꿨어요.",
      );
    });
  },
  "bias-framing"(root, scope) {
    const card = root.querySelector("[data-frame-card]"),
      value = root.querySelector("[data-frame-value]");
    let positive = true;
    act(root, scope, "flip", () => {
      positive = !positive;
      card.classList.remove("is-flipping");
      void card.offsetWidth;
      card.classList.add("is-flipping");
      scope.later(
        () => {
          value.textContent = positive ? "80% 만족" : "20% 불만족";
          card.classList.toggle("is-negative", !positive);
        },
        reduced() ? 0 : 220,
      );
      announce(root, "같은 결과를 다른 틀로 보여줬어요.");
    });
  },
  "bias-default-effect"(root, scope) {
    act(root, scope, "next", () => {
      const picked = root.querySelector("input:checked");
      const isDefault = picked?.value === "standard";
      picked?.closest(".bias-option").classList.add("is-confirmed");
      scope.later(() => picked?.closest(".bias-option").classList.remove("is-confirmed"), 600);
      announce(
        root,
        isDefault
          ? "대부분은 미리 골라 둔 추천 플랜을 그대로 고릅니다."
          : "기본값을 바꾸셨네요. 소수만 이렇게 합니다.",
      );
    });
  },
  "bias-social-proof"(root, scope) {
    const avatars = root.querySelector("[data-avatars]"),
      count = root.querySelector("[data-count]");
    let total = 1213;
    avatars.classList.add("is-in");
    tween(scope, 0, total, 1200, (v) => {
      count.textContent = Math.round(v).toLocaleString("ko-KR");
    });
    act(root, scope, "join", (event) => {
      total += 1;
      count.textContent = total.toLocaleString("ko-KR");
      count.classList.remove("is-bump");
      void count.offsetWidth;
      count.classList.add("is-bump");
      const me = document.createElement("span");
      me.className = "is-me";
      avatars.append(me);
      event.currentTarget.disabled = true;
      announce(root, "다른 사람들이 고른 걸 보면 따라 고르기 쉬워요.");
    });
  },
  "bias-scarcity"(root, scope) {
    const left = root.querySelector("[data-left]");
    for (const seat of root.querySelectorAll(".bias-seat:not(.is-taken)"))
      scope.on(seat, "click", () => {
        seat.classList.add("is-taken", "is-picked");
        seat.disabled = true;
        const n = root.querySelectorAll(".bias-seat:not(.is-taken)").length;
        left.textContent = n;
        root.querySelector(".bias-panel").classList.toggle("is-sold-out", n === 0);
        announce(root, n ? `${n}석 남았어요. 적을수록 더 서두르게 됩니다.` : "매진됐어요.");
      });
  },
  "bias-choice-overload"(root, scope) {
    const range = root.querySelector("input[type=range]"),
      grid = root.querySelector("[data-grid]"),
      out = root.querySelector("[data-choice-count]"),
      time = root.querySelector("[data-choice-time]");
    const render = () => {
      const n = Number(range.value);
      out.textContent = n;
      // Hick's law: decision time grows with log2(n + 1).
      time.textContent = `${(0.5 * Math.log2(n + 1)).toFixed(1)}초`;
      while (grid.children.length < n) {
        const cell = document.createElement("span");
        cell.style.setProperty("--i", grid.children.length % 8);
        grid.append(cell);
      }
      while (grid.children.length > n) grid.lastElementChild.remove();
      grid.classList.toggle("is-crowded", n > 12);
    };
    render();
    scope.on(range, "input", render);
  },
  "bias-peak-end"(root, scope) {
    const svg = root.querySelector(".bias-curve"),
      end = root.querySelector("[data-end]");
    const replay = () => {
      svg.classList.remove("is-drawing");
      void svg.getBoundingClientRect();
      svg.classList.add("is-drawing");
    };
    replay();
    act(root, scope, "replay", () => {
      replay();
      announce(root, "가장 높은 순간과 마지막 순간만 또렷하게 남아요.");
    });
    act(root, scope, "end", () => {
      const good = svg.classList.toggle("is-good-end");
      end.setAttribute("cy", good ? "8" : "24");
      replay();
      announce(root, good ? "끝이 좋으면 전체 경험이 좋게 기억됩니다." : "끝을 원래대로 돌렸어요.");
    });
  },
  "bias-zeigarnik"(root, scope) {
    const boxes = [...root.querySelectorAll("input[type=checkbox]")],
      meter = root.querySelector("[data-meter]"),
      label = root.querySelector("[data-zeig-label]");
    const update = () => {
      const done = boxes.filter((b) => b.checked).length;
      const pct = Math.round((done / boxes.length) * 100);
      meter.style.setProperty("--fill", `${pct}%`);
      label.textContent = `${pct}%`;
      for (const b of boxes) b.closest(".workflow-item").classList.toggle("is-pending", !b.checked);
      announce(
        root,
        pct === 100
          ? "다 채웠어요. 미완성의 찜찜함이 사라집니다."
          : "남은 한 칸이 계속 신경 쓰이죠.",
      );
    };
    update();
    for (const b of boxes) scope.on(b, "change", update);
  },
};
export function cognitiveBias(root, scope) {
  strategies[root.dataset.sampleId]?.(root, scope);
}
