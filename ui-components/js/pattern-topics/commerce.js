export default {
  id: "commerce",
  title: "커머스",
  term: "Commerce & Pricing",
  desc: "가격 표시, 혜택, 정직한 긴급성 등 커머스 UI 패턴을 다룹니다.",
  descEn: "Transparent price displays, benefits, and honest urgency patterns.",
  groups: [
    {
      id: "pricing",
      title: "가격 표시",
      desc: "할인가, 할인율, 최저가 추이를 투명하게 전달합니다.",
      ids: ["shop-strikethrough", "shop-discount-badge", "shop-lowest-price"],
    },
    {
      id: "benefits",
      title: "혜택",
      desc: "쿠폰, 번들, 적립금, 무료배송 등 실질적인 구매 혜택을 안내합니다.",
      ids: ["shop-coupon", "shop-bundle", "shop-reward-points", "shop-free-shipping"],
    },
    {
      id: "urgency",
      title: "긴급성",
      desc: "실제 마감·실제 재고일 때만 사용하며 가짜 마감 시계·가짜 희소성 다크 패턴과 대비됩니다.",
      ids: ["shop-countdown", "shop-low-stock"],
    },
  ],
};
