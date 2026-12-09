/* Flow samples: each is a state table on the shared flow engine; copy and rules stay in data. */
import { cellInput } from "./cell-input.js";
import { createFlow } from "./flow.js";
import { announce } from "./lifecycle.js";
import { bySampleId, modeSwitch } from "./sample-kit.js";

// One permission machine; only the words change per permission (Strategy by data).
const permissionCopy = {
  notify: {
    feature: "예약 알림",
    featureCopy: "체크인 하루 전과 당일 아침에 알려 드려요.",
    cta: "알림 받기",
    preTitle: "체크인 소식을 놓치지 않게",
    preCopy: "다음 화면에서 '허용'을 누르면 예약 변경과 체크인 안내를 바로 받아요.",
    sysTitle: "'스테이'에서 알림을 보내려고 합니다",
    sysCopy: "알림에는 경고, 사운드 및 아이콘 배지가 포함될 수 있습니다.",
    granted: "체크인 하루 전에 알림을 보내 드릴게요.",
    denied: "알림 없이도 예약은 '내 예약'에서 확인할 수 있어요.",
    setting: "알림",
    reprompt: "알림을 켜면 체크인 안내를 받을 수 있어요.",
  },
  location: {
    feature: "내 주변 숙소",
    featureCopy: "지금 있는 곳에서 가까운 숙소부터 보여 드려요.",
    cta: "주변 숙소 보기",
    preTitle: "가까운 숙소를 찾으려면",
    preCopy: "앱을 쓰는 동안에만 위치를 확인해요. 위치는 저장하지 않아요.",
    sysTitle: "'스테이'가 사용자의 위치를 사용하도록 허용하겠습니까?",
    sysCopy: "가까운 숙소를 보여 주기 위해 위치를 사용합니다.",
    granted: "가까운 순서로 숙소를 정렬했어요.",
    denied: "지역 이름을 검색해서 숙소를 찾을 수 있어요.",
    setting: "위치",
    reprompt: "위치를 켜면 가까운 숙소부터 볼 수 있어요.",
  },
  camera: {
    feature: "QR 체크인",
    featureCopy: "프런트에서 기다리지 않고 QR로 체크인해요.",
    cta: "QR 스캔하기",
    preTitle: "QR을 찍으려면 카메라가 필요해요",
    preCopy: "스캔하는 동안에만 카메라를 쓰고, 사진은 남기지 않아요.",
    sysTitle: "'스테이'에서 카메라에 접근하려고 합니다",
    sysCopy: "체크인 QR 코드를 스캔하는 데 사용합니다.",
    granted: "QR을 화면 가운데에 맞춰 주세요.",
    denied: "예약 번호를 직접 입력해 체크인할 수 있어요.",
    setting: "카메라",
    reprompt: "카메라를 켜면 QR로 바로 체크인해요.",
  },
};
const permissionStates = {
  idle: { label: "기능 화면", on: { START: "preprompt" } },
  preprompt: { label: "먼저 설명", on: { ALLOW: "system", LATER: "later" } },
  system: {
    view: ["preprompt", "system"],
    label: "시스템 요청",
    on: { GRANT: "granted", ONCE: "limited", DENY: "denied" },
  },
  granted: { label: "허용", on: { RESET: "idle" } },
  limited: { label: "이번만 허용", on: { RESET: "idle" } },
  denied: { label: "거절", on: { GUIDE: "settings", RESET: "idle" } },
  settings: { label: "설정 안내", on: { REPROMPT: "reprompt", LATER: "later" } },
  reprompt: { label: "다시 요청", on: { ALLOW: "system", LATER: "later" } },
  later: { label: "나중에", on: { RESET: "idle" } },
};

function permissionFlow(root, scope) {
  const flow = createFlow(root, scope, { initial: "idle", states: permissionStates });
  modeSwitch(root, scope, (mode, { label, initial }) => {
    for (const el of root.querySelectorAll("[data-perm]")) {
      el.textContent = permissionCopy[mode][el.dataset.perm];
    }
    if (initial) return;
    flow.reset();
    announce(root, `${label} 권한 예시로 바꿨습니다.`);
  });
}

const firstRunStates = {
  splash: { label: "시작 화면", on: { START: "intro-1" } },
  "intro-1": { label: "소개 1", on: { NEXT: "intro-2", SKIP: "permission" } },
  "intro-2": { label: "소개 2", on: { NEXT: "intro-3", SKIP: "permission" } },
  "intro-3": { label: "소개 3", on: { NEXT: "permission", SKIP: "permission" } },
  permission: { label: "알림 요청", on: { NEXT: "terms" } },
  terms: { label: "약관 동의", on: { NEXT: "profile", BACK: "permission" } },
  profile: { label: "프로필", on: { NEXT: "interests", BACK: "terms" } },
  interests: { label: "관심사", on: { NEXT: "welcome", BACK: "profile" } },
  welcome: { label: "환영", on: { RESTART: "splash" } },
};

function firstRunFlow(root, scope) {
  const all = root.querySelector("[data-terms-all]");
  const items = [...root.querySelectorAll("[data-term-item]")];
  const next = root.querySelector('[data-view="terms"] [data-event="NEXT"]');
  const name = root.querySelector("[data-profile-name]");
  // "All" is derived from the items; only required items gate the next step.
  const sync = () => {
    all.checked = items.every((item) => item.checked);
    next.disabled = !items
      .filter((item) => item.hasAttribute("data-required"))
      .every((i) => i.checked);
  };
  scope.on(all, "change", () => {
    for (const item of items) item.checked = all.checked;
    sync();
    announce(root, all.checked ? "모든 약관에 동의했습니다." : "모든 약관 동의를 해제했습니다.");
  });
  for (const item of items) scope.on(item, "change", sync);
  scope.on(root, "click", (event) => {
    const pick = event.target.closest(".fl-pick");
    if (!pick) return;
    pick.setAttribute("aria-pressed", String(pick.getAttribute("aria-pressed") !== "true"));
  });
  sync();
  createFlow(root, scope, {
    initial: "splash",
    states: firstRunStates,
    onEnter(state) {
      if (state === "welcome")
        root.querySelector("[data-welcome-name]").textContent = name.value.trim() || "회원";
    },
  });
}

function loginMethods(root, scope) {
  const views = [...root.querySelectorAll("[data-view]")];
  const result = root.querySelector("[data-login-result]");
  // Strategy per method: code methods verify their cells; the rest are simulated one-tap checks.
  const codes = new Map(
    [...root.querySelectorAll("[data-cells]")].map((group) => [
      group.closest("[data-view]").dataset.view,
      cellInput(group, scope),
    ]),
  );
  let mode = "social";
  let label = "";
  const show = (view) => {
    for (const el of views) el.hidden = el.dataset.view !== view;
  };
  modeSwitch(root, scope, (next, meta) => {
    mode = next;
    label = meta.label;
    show(mode);
    if (!meta.initial) announce(root, `${label} 로그인 화면입니다.`);
  });
  scope.on(root, "click", (event) => {
    if (event.target.closest("[data-verify]")) {
      if (codes.has(mode) && !codes.get(mode).complete()) {
        announce(root, "숫자 칸을 모두 채워 주세요.");
        return;
      }
      result.textContent = `${label} 방식으로 로그인했어요.`;
      show("success");
      announce(root, `${label} 로그인 완료`);
    } else if (event.target.closest('[data-event="RESET"]')) {
      for (const code of codes.values()) code.clear();
      show(mode);
      announce(root, `${label} 로그인 화면으로 돌아왔습니다.`);
    }
  });
}

export const flows = bySampleId({
  "permission-flow": permissionFlow,
  "first-run-flow": firstRunFlow,
  "login-methods": loginMethods,
});
