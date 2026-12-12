// Glossary-owned motion terms: the one source for their names, groups and demo type.
export const motionGroups = {
  principles: "애니메이션 원리",
  appear: "등장과 변형",
  emphasis: "강조와 피드백",
  spread: "펼침과 확장",
  physics: "물리와 조작",
  depth: "깊이와 초점",
};
const items = [
  {
    name: "fade",
    title: "페이드 인·아웃",
    term: "Fade In / Out",
    desc: "투명도로 나타나고 사라집니다.",
    type: "fade",
    group: "appear",
  },
  {
    name: "slide",
    title: "슬라이드",
    term: "Slide",
    desc: "형태를 유지한 채 방향을 따라 이동합니다.",
    type: "slide",
    group: "appear",
  },
  {
    name: "scale",
    title: "스케일",
    term: "Scale",
    desc: "크기를 바꿔 등장이나 중요도를 표현합니다.",
    type: "scale",
    group: "appear",
  },
  {
    name: "rotate",
    title: "회전",
    term: "Rotate",
    desc: "축을 중심으로 돌며 방향 또는 변화를 보여줍니다.",
    type: "rotate",
    group: "appear",
  },
  {
    name: "card-flip",
    title: "플립",
    term: "Flip",
    desc: "카드 면을 뒤집어 앞뒤 상태를 전환합니다.",
    type: "flip",
    group: "appear",
  },
  {
    name: "wipe",
    title: "와이프",
    term: "Wipe",
    desc: "한쪽에서 다른 장면을 밀어 넣습니다.",
    type: "wipe",
    group: "appear",
  },
  {
    name: "mask-reveal",
    title: "마스크 리빌",
    term: "Mask Reveal",
    desc: "가려진 영역을 넓혀 콘텐츠를 드러냅니다.",
    type: "reveal",
    group: "appear",
  },
  {
    name: "blur",
    title: "블러",
    term: "Blur",
    desc: "경계를 흐려 초점의 전환을 보여줍니다.",
    type: "blur",
    group: "appear",
  },
  {
    name: "bounce",
    title: "바운스",
    term: "Bounce",
    desc: "도착 지점에서 튕기며 가벼운 반응을 만듭니다.",
    type: "bounce",
    group: "physics",
  },
  {
    name: "overshoot",
    title: "오버슈트",
    term: "Overshoot",
    desc: "목표를 살짝 지나쳤다가 되돌아옵니다.",
    type: "overshoot",
    group: "physics",
  },
  {
    name: "morph",
    title: "모핑",
    term: "Morphing",
    desc: "한 형태가 끊기지 않고 다른 형태가 됩니다.",
    type: "morph",
    group: "appear",
  },
  {
    name: "fan-out",
    title: "팬아웃",
    term: "Fan-out",
    desc: "한 지점의 항목이 부채꼴로 펼쳐집니다.",
    type: "fanout",
    group: "spread",
  },
  {
    name: "radial-menu",
    title: "래디얼 메뉴",
    term: "Radial Menu",
    desc: "중심 조작에서 원형으로 선택지가 열립니다.",
    type: "radial",
    group: "spread",
  },
  {
    name: "accordion-expand",
    title: "아코디언 확장",
    term: "Accordion Expansion",
    desc: "한 줄의 정보가 아래로 확장됩니다.",
    type: "accordion",
    group: "spread",
  },
  {
    name: "ripple",
    title: "리플",
    term: "Ripple",
    desc: "누른 지점에서 파문이 퍼져 입력을 확인합니다.",
    type: "ripple",
    group: "emphasis",
  },
  {
    name: "pulse",
    title: "펄스",
    term: "Pulse",
    desc: "반복되는 팽창으로 주의를 부드럽게 끕니다.",
    type: "pulse",
    group: "emphasis",
  },
  {
    name: "shake",
    title: "셰이크",
    term: "Shake",
    desc: "짧은 흔들림으로 오류나 거부를 알립니다.",
    type: "shake",
    group: "emphasis",
  },
  {
    name: "shimmer",
    title: "시머",
    term: "Shimmer",
    desc: "빛줄기가 지나가며 불러오는 중임을 알립니다.",
    type: "shimmer",
    group: "emphasis",
  },
  {
    name: "glow",
    title: "글로우",
    term: "Glow",
    desc: "빛 번짐을 변화시켜 활성 상태를 강조합니다.",
    type: "glow",
    group: "emphasis",
  },
  {
    name: "gooey",
    title: "구이 효과",
    term: "Gooey",
    desc: "가까운 도형이 액체처럼 붙고 떨어집니다.",
    type: "gooey",
    group: "emphasis",
  },
  {
    name: "drag-inertia",
    title: "드래그 관성",
    term: "Drag Inertia",
    desc: "놓은 뒤에도 속도를 이어가며 멈춥니다.",
    type: "inertia",
    group: "physics",
  },
  {
    name: "snap",
    title: "스냅",
    term: "Snap",
    desc: "가까운 기준점으로 정렬되며 멈춥니다.",
    type: "snap",
    group: "physics",
  },
  {
    name: "rubber-band",
    title: "러버 밴드",
    term: "Rubber-band",
    desc: "경계를 넘을 때 늘어났다가 원래 자리로 돌아옵니다.",
    type: "rubber",
    group: "physics",
  },
  {
    name: "magnetic",
    title: "자석 효과",
    term: "Magnetic Cursor",
    desc: "포인터 가까이의 요소가 살짝 끌려옵니다.",
    type: "magnetic",
    group: "physics",
  },
  {
    name: "squash-stretch",
    title: "스쿼시 앤 스트레치",
    term: "Squash and Stretch",
    desc: "부딪힐 때 눌리고 튀어 오를 때 늘어나 무게와 탄성을 보여 줍니다.",
    type: "squash",
    group: "principles",
  },
  {
    name: "anticipation",
    title: "예비 동작",
    term: "Anticipation",
    desc: "움직이기 전에 반대쪽으로 살짝 물러나 다음 동작을 예고합니다.",
    type: "anticipation",
    group: "principles",
  },
  {
    name: "follow-through",
    title: "팔로우 스루",
    term: "Follow-through",
    desc: "본체가 멈춘 뒤에도 딸린 부분이 조금 더 가다가 자리를 잡습니다.",
    type: "follow",
    group: "principles",
  },
  {
    name: "duration",
    title: "지속 시간",
    term: "Duration",
    desc: "같은 거리라도 걸리는 시간에 따라 무게와 속도감이 달라집니다.",
    type: "duration",
    group: "principles",
  },
  {
    name: "sequence",
    title: "시퀀스",
    term: "Sequence",
    desc: "앞 동작이 끝나면 다음 동작이 이어져 읽는 순서를 만듭니다.",
    type: "sequence",
    group: "principles",
  },
  {
    name: "motion-path",
    title: "모션 패스",
    term: "Motion Path",
    desc: "직선 대신 곡선 경로를 따라 이동해 자연스러운 궤적을 만듭니다.",
    type: "path",
    group: "principles",
  },
  {
    name: "elevation",
    title: "엘리베이션",
    term: "Elevation",
    desc: "떠오르는 높이와 그림자로 층의 앞뒤를 구분합니다.",
    type: "elevation",
    group: "depth",
    category: "ui",
  },
  {
    name: "focal-point",
    title: "포컬 포인트",
    term: "Focal Point",
    desc: "한 요소를 키우고 나머지를 낮춰 시선이 먼저 갈 곳을 정합니다.",
    type: "focal",
    group: "depth",
    category: "ui",
  },
];
const fall = "cubic-bezier(.55,0,1,.45)";
const rise = "cubic-bezier(0,.55,.45,1)";
const settle = "cubic-bezier(.16,1,.3,1)";
const swing = "cubic-bezier(.45,0,.55,1)";
/** Points along a quadratic curve, so a curved path stays a compositor-only transform. */
const arc = (steps) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const x = (1 - t) ** 2 * -72 + 2 * (1 - t) * t * 0 + t ** 2 * 72;
    const y = (1 - t) ** 2 * 24 + 2 * (1 - t) * t * -64 + t ** 2 * 24;
    return { transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)` };
  });
const frames = {
  fade: [{ opacity: 0 }, { opacity: 1 }],
  slide: [{ transform: "translateX(-72px)" }, { transform: "translateX(72px)" }],
  scale: [{ transform: "scale(.35)" }, { transform: "scale(1)" }],
  rotate: [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }],
  flip: [
    { transform: "perspective(240px) rotateY(0)" },
    { transform: "perspective(240px) rotateY(180deg)" },
  ],
  wipe: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
  reveal: [{ clipPath: "circle(0 at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }],
  blur: [{ filter: "blur(12px)" }, { filter: "blur(0)" }],
  easing: [{ transform: "translateX(-72px)" }, { transform: "translateX(72px)" }],
  // Physics reads from per-keyframe easing: fall accelerates (ease-in), rise decelerates (ease-out).
  bounce: [
    { transform: "translateY(-58px)", easing: fall },
    { offset: 0.42, transform: "translateY(0)", easing: rise },
    { offset: 0.66, transform: "translateY(-20px)", easing: fall },
    { offset: 0.84, transform: "translateY(0)", easing: rise },
    { offset: 0.93, transform: "translateY(-5px)", easing: fall },
    { transform: "translateY(0)" },
  ],
  overshoot: [
    { transform: "translateX(-70px)", easing: "cubic-bezier(.3,.7,.4,1)" },
    { offset: 0.55, transform: "translateX(82px)", easing: swing },
    { offset: 0.8, transform: "translateX(64px)", easing: swing },
    { transform: "translateX(70px)" },
  ],
  morph: [
    { borderRadius: "50%", transform: "rotate(0)" },
    { borderRadius: "10%", transform: "rotate(90deg)" },
  ],
  accordion: [
    { transform: "scaleY(.2)", opacity: 0.2 },
    { transform: "scaleY(1)", opacity: 1 },
  ],
  ripple: [
    { transform: "scale(.2)", opacity: 0.8 },
    { transform: "scale(2.8)", opacity: 0 },
  ],
  pulse: [
    { transform: "scale(.75)", opacity: 0.5 },
    { transform: "scale(1.25)", opacity: 1 },
    { transform: "scale(.75)", opacity: 0.5 },
  ],
  shake: [
    { transform: "translateX(0)" },
    { transform: "translateX(-20px)" },
    { transform: "translateX(18px)" },
    { transform: "translateX(0)" },
  ],
  shimmer: [{ transform: "translateX(-160px)" }, { transform: "translateX(160px)" }],
  glow: [
    { boxShadow: "0 0 0 #39866e00" },
    { boxShadow: "0 0 32px #39866ecc" },
    { boxShadow: "0 0 0 #39866e00" },
  ],
  gooey: [
    { transform: "translateX(-44px)" },
    { transform: "translateX(0)" },
    { transform: "translateX(-44px)" },
  ],
  inertia: [
    { transform: "translateX(-76px)" },
    { transform: "translateX(66px)" },
    { transform: "translateX(50px)" },
  ],
  snap: [
    { transform: "translateX(-70px)" },
    { transform: "translateX(0)" },
    { transform: "translateX(70px)" },
  ],
  rubber: [{ transform: "scaleX(.55)" }, { transform: "scaleX(1.18)" }, { transform: "scaleX(1)" }],
  magnetic: [
    { transform: "translateX(-42px)" },
    { transform: "translateX(20px)" },
    { transform: "translateX(0)" },
  ],
  // Shape changes only around contact: stretched while falling, squashed for a few frames on impact.
  squash: [
    { transform: "translateY(-60px) scale(.94, 1.08)", easing: fall },
    { offset: 0.38, transform: "translateY(0) scale(.9, 1.12)" },
    { offset: 0.46, transform: "translateY(0) scale(1.3, .7)", easing: rise },
    { offset: 0.66, transform: "translateY(-26px) scale(.96, 1.05)", easing: fall },
    { offset: 0.8, transform: "translateY(0) scale(.95, 1.06)" },
    { offset: 0.86, transform: "translateY(0) scale(1.12, .88)", easing: settle },
    { transform: "translateY(0) scale(1)" },
  ],
  anticipation: [
    { transform: "translateX(-60px)", easing: swing },
    { offset: 0.3, transform: "translateX(-82px) scaleX(.86)", easing: settle },
    { transform: "translateX(64px)" },
  ],
  follow: [{ transform: "translateX(-70px)" }, { transform: "translateX(60px)" }],
  "follow-trail": [
    { transform: "translateX(-70px)", easing: settle },
    { offset: 0.62, transform: "translateX(80px)", easing: swing },
    { offset: 0.84, transform: "translateX(54px)", easing: swing },
    { transform: "translateX(60px)" },
  ],
  duration: [{ transform: "translateX(-72px)" }, { transform: "translateX(72px)" }],
  sequence: [
    { transform: "translateY(18px)", opacity: 0 },
    { transform: "translateY(0)", opacity: 1 },
  ],
  path: arc(16),
  elevation: [
    { transform: "translateY(0)", boxShadow: "0 1px 2px #0003" },
    { transform: "translateY(-12px)", boxShadow: "0 8px 14px #0004, 0 24px 44px #0007" },
  ],
  focal: [
    { transform: "scale(1)", opacity: 1 },
    { transform: "scale(.88)", opacity: 0.35 },
  ],
  "focal-center": [{ transform: "scale(1)" }, { transform: "scale(1.35)" }],
};
/** Items fan from the first one: start angle and step in degrees, 68px out. */
const spread = (start, step, i) => {
  const angle = ((start + i * step) * Math.PI) / 180;
  const distance = i ? 68 : 0;
  return [
    { transform: "scale(.2)", opacity: 0 },
    {
      transform: `translate(${(Math.cos(angle) * distance).toFixed(1)}px, ${(Math.sin(angle) * distance).toFixed(1)}px) scale(1)`,
      opacity: 1,
    },
  ];
};
const mirror = (keyframes) =>
  keyframes.map(({ transform }) => ({ transform: transform.replace("-", "") }));
const ease = { out: "cubic-bezier(.2,.8,.2,1)", inOut: "cubic-bezier(.45,0,.55,1)" };
/**
 * Strategy per demo type: how many objects, each object's keyframes and timing.
 * Unlisted types animate one object with their frames and the default timing.
 */
const specs = {
  default: { duration: 600, easing: ease.out },
  fade: { duration: 500 },
  blur: { duration: 500 },
  rotate: { duration: 700, easing: ease.inOut },
  flip: { duration: 700, easing: ease.inOut },
  morph: { duration: 700, easing: ease.inOut },
  pulse: { duration: 1100, easing: ease.inOut },
  glow: { duration: 1100, easing: ease.inOut },
  shake: { duration: 420, easing: ease.inOut },
  bounce: { duration: 950, easing: "linear" },
  overshoot: { duration: 750, easing: "linear" },
  squash: { duration: 950, easing: "linear" },
  anticipation: { duration: 800, easing: "linear" },
  inertia: { duration: 900, easing: "cubic-bezier(.05,.7,.1,1)" },
  path: { duration: 900, easing: ease.inOut },
  elevation: { duration: 320 },
  // The trail starts a beat late and peaks after the body has stopped, so the lag is visible.
  follow: {
    count: 2,
    duration: 520,
    keyframes: (i) => (i ? "follow-trail" : "follow"),
    timing: (i) => (i ? { duration: 820, delay: 40, easing: "linear" } : {}),
  },
  duration: { count: 3, easing: ease.inOut, timing: (i) => ({ duration: [200, 400, 800][i] }) },
  sequence: { count: 3, duration: 320, timing: (i) => ({ delay: i * 320 }) },
  focal: { count: 3, duration: 450, keyframes: (i) => (i === 1 ? "focal-center" : "focal") },
  fanout: {
    count: 5,
    duration: 520,
    keyframes: (i) => spread(-120, 60, i),
    timing: (i) => ({ delay: i * 50 }),
  },
  radial: {
    count: 5,
    duration: 520,
    keyframes: (i) => spread(-90, 72, i),
    timing: (i) => ({ delay: i * 50 }),
  },
  gooey: {
    count: 2,
    duration: 1100,
    easing: ease.inOut,
    keyframes: (i) => (i ? mirror(frames.gooey) : "gooey"),
  },
  // The control stays put; only the wave or the light band moves over it.
  ripple: {
    count: 1,
    extra: "motion-ripple",
    duration: 650,
    keyframes: (i) => (i ? "ripple" : null),
  },
  shimmer: {
    count: 1,
    extra: "motion-shine",
    duration: 1000,
    easing: ease.inOut,
    keyframes: (i) => (i ? "shimmer" : null),
  },
  accordion: { count: 3, duration: 420, timing: (i) => ({ delay: i * 90 }) },
};
export const motionSpec = (type) => ({ ...specs.default, ...specs[type] });
export { items as motionDefinitions, frames as motionFrames };
