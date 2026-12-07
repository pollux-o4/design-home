/* Commerce & pricing: honest price displays, benefits, and urgency patterns. */
(function () {
  const { define, register } = window.CanvasSamples;
  const ref = "https://developer.apple.com/design/human-interface-guidelines/in-app-purchase";
  // Per-sample official references; the topic default covers the rest.
  const refs = {
    "shop-countdown": "https://www.deceptive.design/types",
    "shop-low-stock": "https://www.deceptive.design/types",
    "shop-reward-points": "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
    "shop-coupon": "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
    "shop-lowest-price": "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
  };
  const status = `<p class="sample-status" data-status role="status" aria-live="polite"></p>`;
  const truckSvg = `<svg class="shop-truck-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 4h14v11H1V4zm15 4h3.5L23 12v3h-7V8zM5.5 18.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm12 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="currentColor"/></svg>`;

  const sample = (opts) =>
    define({
      behavior: "commerce",
      level: "basic",
      reference: refs[opts.id] ?? ref,
      ...opts,
      html: `<div class="mock-card" data-commerce="${opts.id}"><p class="mock-prompt">${opts.prompt}</p>${opts.html}${status}</div>`,
    });

  register("commerce", "커머스", "가격 표시, 혜택, 정직한 긴급성 등 커머스 UI 패턴을 다룹니다.", [
    {
      title: "가격 표시",
      desc: "할인가, 할인율, 최저가 추이를 투명하게 전달합니다.",
      components: [
        sample({
          id: "shop-strikethrough",
          title: "취소선 원가",
          term: "Strikethrough Price",
          prompt: "할인 전후 가격을 한눈에 비교해 보세요.",
          desc: "원가에 취소선을 긋고 할인율과 최종 판매가를 함께 보여줍니다.",
          html: `<div class="shop-price-row"><span class="shop-rate" data-shop-rate hidden>0%</span><strong class="shop-price" data-shop-price>39,000원</strong><span class="shop-original" data-shop-original>39,000원</span></div><button type="button" class="ui-btn ui-btn-primary" data-apply-sale>할인 적용</button>`,
        }),
        sample({
          id: "shop-discount-badge",
          title: "할인 배지",
          term: "Discount Badge",
          prompt: "오늘의 특가 상품",
          desc: "상품 썸네일 위에 할인율 배지를 강조해 시선을 끕니다.",
          html: `<div class="shop-product-box"><div class="shop-thumb" data-product="0"><span class="shop-badge" data-shop-badge>20%</span><span class="shop-thumb-art" aria-hidden="true"></span></div><div class="shop-product-info"><strong data-shop-name>세라믹 머그컵</strong><span class="sample-muted" data-shop-sub>16,000원</span></div></div><button type="button" class="ui-btn ui-btn-secondary" data-next-product>다음 상품</button>`,
        }),
        sample({
          id: "shop-lowest-price",
          title: "최저가 추이",
          term: "Lowest Price History",
          level: "advanced",
          prompt: "최근 30일 가격 변동을 확인하세요.",
          desc: "최저가 주장을 실제 가격 변동 그래프로 뒷받침합니다.",
          html: `<div class="shop-price-row"><span class="shop-pill">30일 최저가</span><strong class="shop-price">42,000원</strong></div><button type="button" class="ui-btn ui-btn-secondary" data-toggle-history>가격 추이 보기</button><div class="shop-history" data-shop-history hidden><svg class="shop-chart" viewBox="0 0 240 72" aria-label="최근 30일 가격 추이 그래프"><line class="shop-chart-avg" x1="8" y1="28" x2="232" y2="28"/><polyline class="shop-chart-line" points="8,18 56,24 104,16 152,34 200,28 232,52"/><circle class="shop-chart-dot" cx="232" cy="52" r="4"/><text class="shop-chart-label" x="174" y="66">최저 42,000</text></svg><div class="shop-chart-axis"><span>30일 전</span><span>평균 47,500원</span><span>오늘</span></div></div>`,
        }),
      ],
    },
    {
      title: "혜택",
      desc: "쿠폰, 번들, 적립금, 무료배송 등 실질적인 구매 혜택을 안내합니다.",
      components: [
        sample({
          id: "shop-coupon",
          title: "쿠폰 다운로드",
          term: "Coupon Download",
          prompt: "사용 가능한 장바구니 쿠폰이 있습니다.",
          desc: "쿠폰을 받으면 즉시 결제 금액에 반영되고 중복 발급을 막습니다.",
          html: `<div class="shop-row"><span>결제 예정 금액</span><strong class="shop-price" data-shop-total>25,000원</strong></div><button type="button" class="shop-ticket" data-shop-coupon aria-label="쿠폰 받기" aria-pressed="false"><span class="shop-ticket-left"><strong>3,000원</strong><small>장바구니 할인</small></span><span class="shop-ticket-right" data-coupon-label>받기</span></button>`,
        }),
        sample({
          id: "shop-bundle",
          title: "1+1 번들",
          term: "Bundle Deal",
          prompt: "하나 가격으로 두 개를 받아보세요.",
          desc: "추가 비용 없이 수량이 늘어나는 번들 혜택을 명확히 표시합니다.",
          html: `<div class="shop-bundle-grid"><div class="shop-bundle-slot"><span class="shop-thumb-art is-mug" aria-hidden="true"></span><small>기본 1개</small></div><div class="shop-bundle-slot is-free" data-bundle-free hidden><span class="shop-free-tag">FREE</span><span class="shop-thumb-art is-mug" aria-hidden="true"></span><small>증정 1개</small></div></div><div class="shop-row"><span>수량 <strong data-shop-qty>1</strong>개</span><strong class="shop-price" data-shop-total>18,000원</strong></div><button type="button" class="ui-btn ui-btn-primary" data-add-bundle>1+1 담기</button>`,
        }),
        sample({
          id: "shop-reward-points",
          title: "적립금 사용",
          term: "Reward Points",
          level: "advanced",
          prompt: "보유 적립금 5,000원 중 사용할 금액을 고르세요.",
          desc: "슬라이더로 적립금을 조절하면 최종 결제 금액이 실시간으로 줄어듭니다.",
          html: `<div class="shop-breakdown"><div class="shop-row sample-muted"><span>상품 금액</span><span>32,000원</span></div><div class="shop-row shop-points-used"><span>적립금 사용</span><span data-shop-points>0원</span></div></div><div class="shop-row"><span>최종 결제 금액</span><strong class="shop-price" data-shop-total>32,000원</strong></div><input type="range" class="shop-slider" min="0" max="5000" step="500" value="0" aria-label="사용할 적립금"><div class="shop-slider-ticks"><span>0원</span><span>2,500원</span><span>5,000원</span></div>`,
        }),
        sample({
          id: "shop-free-shipping",
          title: "무료배송 게이지",
          term: "Free Shipping Threshold",
          level: "advanced",
          prompt: "30,000원 이상 구매 시 무료배송",
          desc: "남은 금액과 진행 막대를 보여주어 합리적인 추가 구매를 돕습니다.",
          html: `<p class="shop-remaining" data-shop-remaining>12,000원 더 담으면 무료배송</p><div class="shop-ship-wrap" data-ship-wrap><div class="shop-bar-track"><div class="shop-bar-fill" data-ship-fill></div></div><span class="shop-truck" aria-hidden="true">${truckSvg}</span></div><button type="button" class="ui-btn ui-btn-secondary" data-add-item>상품 추가</button>`,
        }),
      ],
    },
    {
      title: "긴급성",
      desc: "실제 마감·실제 재고일 때만 사용해야 합니다. 가짜 마감 시계·가짜 희소성 같은 다크 패턴과 대비됩니다.",
      components: [
        sample({
          id: "shop-countdown",
          title: "실제 마감 타이머",
          term: "Honest Countdown",
          prompt: "타임세일 종료까지 남은 시간",
          desc: "실제 마감·실제 재고일 때만 유효하며, 새로고침해도 되돌아가지 않는 정직한 타이머로 가짜 마감 시계와 대비됩니다.",
          html: `<div class="shop-timer-box"><span class="sample-muted">남은 시간</span><div class="shop-timer-chips" data-shop-timer><span class="shop-chip" data-timer-h>02</span>:<span class="shop-chip" data-timer-m>15</span>:<span class="shop-chip" data-timer-s>00</span></div></div><p class="shop-evidence">실제 마감 시각: 오늘 23:59</p>`,
        }),
        sample({
          id: "shop-low-stock",
          title: "실제 재고 알림",
          term: "Honest Low Stock",
          prompt: "현재 주문 가능한 잔여 수량",
          desc: "실제 마감·실제 재고일 때만 표시하며, 구매할 때마다 실제로 줄어들어 가짜 희소성과 대비됩니다.",
          html: `<div class="shop-row"><span>남은 재고</span><strong><span data-shop-stock>5</span>개</strong></div><div class="shop-bar-track"><div class="shop-bar-fill is-stock" data-stock-fill></div></div><button type="button" class="ui-btn ui-btn-primary" data-buy-item>구매하기</button>`,
        }),
      ],
    },
  ]);
})();
