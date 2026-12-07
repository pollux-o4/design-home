import { announce } from "./lifecycle.js";
import { bySampleId, countTo, parseNumber, replay, won as formatWon } from "./sample-kit.js";

const strategies = {
  "shop-strikethrough"(root, scope) {
    const btn = root.querySelector("[data-apply-sale]");
    const priceEl = root.querySelector("[data-shop-price]");
    const origEl = root.querySelector("[data-shop-original]");
    const rateEl = root.querySelector("[data-shop-rate]");
    if (!btn || !priceEl) return;

    scope.on(btn, "click", () => {
      origEl?.classList.add("is-struck");
      if (rateEl) {
        rateEl.hidden = false;
        rateEl.textContent = "50%";
        replay(rateEl, "is-pop");
      }
      btn.disabled = true;
      countTo(scope, root, priceEl, 19500, {
        done: () => announce(root, "50% 할인이 적용되어 19,500원이 되었습니다."),
      });
    });
  },

  "shop-discount-badge"(root, scope) {
    const products = [
      { badge: "20%", name: "세라믹 머그컵", sub: "16,000원" },
      { badge: "35%", name: "린넨 에코백", sub: "19,500원" },
      { badge: "40%", name: "스텐 텀블러", sub: "21,000원" },
    ];
    let idx = 0;
    const btn = root.querySelector("[data-next-product]");
    const badgeEl = root.querySelector("[data-shop-badge]");
    const nameEl = root.querySelector("[data-shop-name]");
    const subEl = root.querySelector("[data-shop-sub]");
    const thumbEl = root.querySelector(".shop-thumb");
    if (!btn || !badgeEl) return;

    scope.on(btn, "click", () => {
      idx = (idx + 1) % products.length;
      const item = products[idx];
      if (thumbEl) thumbEl.dataset.product = String(idx);
      badgeEl.textContent = item.badge;
      if (nameEl) nameEl.textContent = item.name;
      if (subEl) subEl.textContent = item.sub;
      replay(badgeEl, "is-pop");
      announce(root, `${item.name} ${item.badge} 할인 상품입니다.`);
    });
  },

  "shop-lowest-price"(root, scope) {
    const btn = root.querySelector("[data-toggle-history]");
    const box = root.querySelector("[data-shop-history]");
    const lineEl = root.querySelector(".shop-chart-line");
    if (!btn || !box) return;

    scope.on(btn, "click", () => {
      const next = !box.hidden;
      box.hidden = next;
      if (!next && lineEl) replay(lineEl, "is-draw");
      announce(
        root,
        next ? "가격 추이 그래프를 닫았습니다." : "최근 30일 가격 추이 그래프를 열었습니다.",
      );
    });
  },

  "shop-coupon"(root, scope) {
    const btn = root.querySelector("[data-shop-coupon]");
    const totalEl = root.querySelector("[data-shop-total]");
    const labelEl = root.querySelector("[data-coupon-label]");
    if (!btn || !totalEl) return;
    const base = parseNumber(totalEl.textContent);

    scope.on(btn, "click", () => {
      btn.setAttribute("aria-pressed", "true");
      btn.disabled = true;
      if (labelEl) labelEl.textContent = "✓ 받음";
      replay(btn, "is-claimed");
      countTo(scope, root, totalEl, base - 3000, {
        done: () =>
          announce(root, `3,000원 쿠폰이 적용되어 ${formatWon(base - 3000)}이 되었습니다.`),
      });
    });
  },

  "shop-bundle"(root, scope) {
    const btn = root.querySelector("[data-add-bundle]");
    const qtyEl = root.querySelector("[data-shop-qty]");
    const freeEl = root.querySelector("[data-bundle-free]");
    if (!btn || !qtyEl) return;

    scope.on(btn, "click", () => {
      qtyEl.textContent = "2";
      if (freeEl) {
        freeEl.hidden = false;
        replay(freeEl, "is-slide-in");
      }
      btn.disabled = true;
      announce(root, "1+1 혜택으로 수량이 2개가 되었습니다.");
    });
  },

  "shop-reward-points"(root, scope) {
    const slider = root.querySelector('input[type="range"]');
    const totalEl = root.querySelector("[data-shop-total]");
    const pointsEl = root.querySelector("[data-shop-points]");
    if (!slider || !totalEl) return;
    const base = parseNumber(totalEl.textContent);
    let cancel = () => {};

    scope.on(slider, "input", () => {
      const points = Number(slider.value);
      const target = base - points;
      if (pointsEl) pointsEl.textContent = points ? `-${formatWon(points)}` : "0원";
      cancel();
      cancel = countTo(scope, root, totalEl, target, {
        ms: 220,
        done: () =>
          announce(root, `적립금 ${formatWon(points)}을 사용해 ${formatWon(target)}입니다.`),
      });
    });
  },

  "shop-free-shipping"(root, scope) {
    const threshold = 30000;
    let cart = 18000;
    const btn = root.querySelector("[data-add-item]");
    const remEl = root.querySelector("[data-shop-remaining]");
    const wrapEl = root.querySelector("[data-ship-wrap]");
    if (!btn || !remEl || !wrapEl) return;

    const paint = () => {
      wrapEl.style.setProperty("--fill", String(Math.min(1, cart / threshold)));
      const diff = threshold - cart;
      const met = diff <= 0;
      wrapEl.classList.toggle("is-met", met);
      remEl.textContent = met ? "무료배송 달성!" : `${formatWon(diff)} 더 담으면 무료배송`;
      if (met) replay(remEl, "is-pop");
    };
    paint();

    scope.on(btn, "click", () => {
      cart += 6000;
      paint();
      announce(root, remEl.textContent);
    });
  },

  "shop-countdown"(root, scope) {
    const hEl = root.querySelector("[data-timer-h]");
    const mEl = root.querySelector("[data-timer-m]");
    const sEl = root.querySelector("[data-timer-s]");
    if (!hEl || !mEl || !sEl) return;
    // Honest urgency: count to the real deadline (today 23:59:59), derived from the clock each tick.
    const deadline = new Date();
    deadline.setHours(23, 59, 59, 999);
    const pad = (n) => String(n).padStart(2, "0");
    const paint = () => {
      const seconds = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      hEl.textContent = pad(Math.floor(seconds / 3600));
      mEl.textContent = pad(Math.floor((seconds % 3600) / 60));
      sEl.textContent = pad(seconds % 60);
      return seconds;
    };
    paint();
    const id = setInterval(() => {
      if (paint() === 0) clearInterval(id);
      replay(sEl, "is-tick");
    }, 1000);
    scope.own(() => clearInterval(id));
  },

  "shop-low-stock"(root, scope) {
    const maxStock = 5;
    let stock = 5;
    const btn = root.querySelector("[data-buy-item]");
    const stockEl = root.querySelector("[data-shop-stock]");
    const fillEl = root.querySelector("[data-stock-fill]");
    if (!btn || !stockEl || !fillEl) return;

    const paint = () => {
      stockEl.textContent = String(stock);
      fillEl.style.setProperty("--fill", String(stock / maxStock));
      fillEl.classList.toggle("is-low", stock > 0 && stock <= 2);
      if (stock === 0) {
        btn.textContent = "품절";
        btn.disabled = true;
      }
    };
    paint();

    scope.on(btn, "click", () => {
      if (stock <= 0) return;
      stock -= 1;
      paint();
      if (stock === 0) btn.disabled = true;
      announce(root, `남은 재고가 ${stock}개입니다.`);
    });
  },
};

export const commerce = bySampleId(strategies);
