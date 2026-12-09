/* Screen transitions play one preset table both ways; icon morphs are pure CSS driven by aria-pressed. */
import { announce } from "./lifecycle.js";
import { createMotionController } from "./motion-controller.js";
import { presets, run } from "./motion-presets.js";
import { bySampleId, modeSwitch, replay } from "./sample-kit.js";

function screenTransitions(root, scope) {
  const motion = createMotionController(root, scope);
  const stage = root.querySelector("[data-phone]");
  const list = root.querySelector('[data-screen="list"]');
  const detail = root.querySelector('[data-screen="detail"]');
  const title = detail.querySelector("[data-detail-title]");
  const back = detail.querySelector("[data-back]");
  const items = [...detail.querySelectorAll("[data-stagger-item]")];
  let mode = "push";
  let label = "";
  let opener = null;
  let turn = 0;
  // The same steps open (forward) and close (reverse); ctx is measured once per open.
  let steps = [];
  modeSwitch(root, scope, (next, meta) => {
    mode = next;
    label = meta.label;
  });
  function context(item) {
    const s = stage.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    return {
      items,
      stage: { w: s.width, h: s.height },
      origin: { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height },
    };
  }
  scope.on(list, "click", async (event) => {
    const item = event.target.closest("[data-open-detail]");
    if (!item || !detail.hidden) return;
    const current = ++turn;
    opener = item;
    title.textContent = item.dataset.title;
    steps = presets[mode](list, detail, context(item));
    detail.hidden = false;
    list.inert = true;
    back.focus({ preventScroll: true });
    announce(root, `${label} 전환으로 상세 화면을 열었어요.`);
    await run(motion, steps);
    if (current === turn) list.hidden = true;
  });
  scope.on(back, "click", async () => {
    if (detail.hidden) return;
    const current = ++turn;
    list.hidden = false;
    list.inert = false;
    opener?.focus({ preventScroll: true });
    announce(root, `${label} 전환을 거꾸로 재생해 목록으로 돌아왔어요.`);
    await run(motion, steps, { reverse: true });
    if (current === turn) detail.hidden = true;
  });
}

// Toggle Command: aria-pressed is the only state; CSS draws both shapes and the morph between them.
function toggleIcons(root, scope) {
  scope.on(root, "click", (event) => {
    const button = event.target.closest("[data-icon-toggle]");
    if (!button) return;
    const next = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(next));
    announce(root, next ? button.dataset.sayOn : button.dataset.sayOff);
  });
}

function iconToggles(root, scope) {
  toggleIcons(root, scope);
  const photo = root.querySelector("[data-double-like]");
  const heart = photo.querySelector("[data-heart]");
  const wish = root.querySelector('[data-icon-toggle="wish"]');
  const like = () => {
    wish.setAttribute("aria-pressed", "true");
    replay(heart, "is-popping");
    announce(root, "두 번 눌러 찜했어요.");
  };
  scope.on(photo, "dblclick", like);
  scope.on(photo, "keydown", (event) => {
    if (event.key === "Enter") like();
  });
}

export const transitions = bySampleId({
  "screen-transitions": screenTransitions,
  "icon-morphs": toggleIcons,
  "motion-icon-toggles": iconToggles,
});
