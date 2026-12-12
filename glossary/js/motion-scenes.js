// Scene table: which real interface piece each motion type moves. The motion stays in motion-definitions;
// this only dresses each moving object so a learner sees where the effect is used.

const paths = {
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  plus: "M12 5v14M5 12h14",
  star: "M12 4l2.5 5.2 5.5.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.5-.8z",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0",
  cart: "M4 5h2l2 10h10l2-7H7M10 20h.01M17 20h.01",
  chat: "M5 5h14v10H9l-4 4z",
  play: "M8 5l11 7-11 7z",
  card: "M4 6h16v12H4zM4 10h16",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z",
  refresh: "M19 8a7 7 0 1 0 1 6M19 4v4h-4",
};

const icon = (name) =>
  `<svg class="motion-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

/** caption: the screen it lives on; icons/labels: per object index, the last one repeats. */
const scenes = {
  fade: { caption: "새 알림 카드가 나타나요", icons: ["bell"], labels: ["새 알림"] },
  slide: { caption: "메시지 패널이 밀려 들어와요", icons: ["chat"], labels: ["메시지"] },
  scale: { caption: "추천 팝업이 커지며 등장해요", icons: ["star"], labels: ["추천"] },
  rotate: { caption: "새로고침 아이콘이 돌아요", icons: ["refresh"], labels: ["갱신"] },
  flip: { caption: "카드 앞뒷면을 뒤집어요", icons: ["card"], labels: ["카드"] },
  wipe: { caption: "배너가 쓸리듯 나타나요", icons: ["image"], labels: ["배너"] },
  reveal: { caption: "사진이 원형으로 드러나요", icons: ["image"], labels: ["사진"] },
  blur: { caption: "흐린 미리보기에 초점이 맞아요", icons: ["image"], labels: ["미리보기"] },
  easing: { caption: "같은 거리, 다른 곡선으로 움직여요", icons: ["play"] },
  bounce: { caption: "장바구니에 담긴 상품이 튀어요", icons: ["cart"] },
  overshoot: { caption: "버튼이 목표를 살짝 지나쳐 멈춰요", icons: ["plus"] },
  morph: { caption: "추가 버튼이 다른 모양으로 바뀌어요", icons: ["plus"] },
  fanout: {
    caption: "+ 버튼에서 공유 메뉴가 펼쳐져요",
    icons: ["plus", "mail", "chat", "image", "user"],
  },
  radial: { caption: "원형 빠른 메뉴가 열려요", icons: ["plus", "heart", "star", "mail", "chat"] },
  accordion: {
    caption: "자주 묻는 질문이 차례로 펼쳐져요",
    icons: ["chat"],
    labels: ["배송 문의", "환불 안내", "계정 설정"],
  },
  ripple: { caption: "누른 자리에서 물결이 퍼져요", icons: ["heart"], labels: ["좋아요"] },
  pulse: { caption: "새 메시지 배지가 두근거려요", icons: ["chat"], labels: ["3"] },
  shake: { caption: "비밀번호가 틀려 입력칸이 흔들려요", icons: ["lock"], labels: ["오류"] },
  shimmer: { caption: "불러오는 카드 위로 빛이 지나가요", icons: ["image"], labels: ["로딩"] },
  glow: { caption: "선택한 카드가 빛나요", icons: ["star"], labels: ["선택"] },
  gooey: { caption: "두 알림 방울이 합쳐져요", icons: ["bell", "chat"] },
  inertia: { caption: "던진 카드가 미끄러지다 멈춰요", icons: ["card"] },
  snap: { caption: "슬라이더 손잡이가 눈금에 붙어요", icons: ["check"] },
  rubber: { caption: "끝에서 당긴 목록이 늘어나요", icons: ["chat"], labels: ["목록"] },
  magnetic: { caption: "커서 쪽으로 끌리는 버튼", icons: ["play"], labels: ["재생"] },
  squash: { caption: "떨어진 하트가 바닥에서 찌그러져요", icons: ["heart"] },
  anticipation: {
    caption: "전송 버튼이 살짝 물러났다 출발해요",
    icons: ["mail"],
    labels: ["전송"],
  },
  follow: { caption: "본체가 멈춘 뒤 꼬리가 따라와요", icons: ["mail", null] },
  duration: {
    caption: "같은 이동을 200·400·800ms로",
    icons: ["play"],
    labels: ["200", "400", "800"],
  },
  sequence: { caption: "할 일 목록이 순서대로 완료돼요", icons: ["check"] },
  path: { caption: "상품이 곡선을 그리며 장바구니로", icons: ["cart"] },
  elevation: { caption: "들어 올린 카드에 그림자가 깊어져요", icons: ["card"], labels: ["카드"] },
  focal: {
    caption: "가운데 추천 플랜에 시선이 모여요",
    icons: ["user", "star", "user"],
    labels: ["기본", "추천", "팀"],
  },
};

const pick = (list = [], index) => list[Math.min(index, list.length - 1)];

/** Caption and the inner markup of the index-th object; O(1). */
export function motionScene(type) {
  const scene = scenes[type] ?? { caption: "", icons: [] };
  return {
    caption: scene.caption,
    object(index) {
      const name = pick(scene.icons, index);
      const label = pick(scene.labels, index);
      return `${name ? icon(name) : ""}${label ? `<span class="motion-label">${label}</span>` : ""}`;
    },
  };
}
