import { announce } from "./lifecycle.js";
import { track } from "./pointer-track.js";
// Scroll direction shared by the header and the floating button: one rAF read per frame.
function onScrollDirection(scope, scroller, handler) {
  let last = scroller.scrollTop,
    frame = 0;
  scope.on(scroller, "scroll", () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const top = scroller.scrollTop;
      handler({ top, down: top > last + 2, up: top < last - 2 });
      last = top;
    });
  });
  scope.own(() => cancelAnimationFrame(frame));
}
export function navStickyHeader(root, scope) {
  const scroller = root.querySelector("[data-scroll]"),
    header = root.querySelector("[data-header]");
  let condensed = false;
  onScrollDirection(scope, scroller, ({ top, up }) => {
    const next = top > 24 && !up;
    header.classList.toggle("is-stuck", top > 0);
    if (next === condensed) return;
    condensed = next;
    header.classList.toggle("is-condensed", condensed);
    announce(root, condensed ? "헤더가 작아져 위쪽에 고정됐어요." : "헤더가 다시 펼쳐졌어요.");
  });
}
export function navFab(root, scope) {
  const scroller = root.querySelector("[data-scroll]"),
    fab = root.querySelector("[data-fab]"),
    menu = root.querySelector("[data-fab-menu]");
  const setOpen = (open) => {
    fab.setAttribute("aria-expanded", String(open));
    fab.classList.toggle("is-open", open);
    menu.hidden = !open;
    if (open) menu.classList.add("is-open");
  };
  scope.on(fab, "click", () => {
    const open = fab.getAttribute("aria-expanded") !== "true";
    setOpen(open);
    announce(root, open ? "관련 행동이 펼쳐졌어요." : "메뉴를 닫았어요.");
  });
  scope.on(root, "keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setOpen(false);
      fab.focus();
    }
  });
  for (const item of menu.querySelectorAll("button"))
    scope.on(item, "click", () => {
      setOpen(false);
      announce(root, `${item.dataset.start}`);
    });
  onScrollDirection(scope, scroller, ({ down, up }) => {
    if (down && menu.hidden) fab.classList.add("is-hidden");
    if (up) fab.classList.remove("is-hidden");
  });
}
export function navBack(root, scope) {
  const stack = root.querySelector("[data-stack]"),
    list = stack.querySelector(".is-list"),
    detail = stack.querySelector(".is-detail"),
    title = root.querySelector("[data-detail-title]");
  let opener = null;
  const set = (x) => detail.style.setProperty("--x", `${x}px`);
  const open = (button) => {
    opener = button;
    title.textContent = button.dataset.open;
    stack.classList.add("is-pushed");
    list.inert = true;
    detail.inert = false;
    detail.querySelector("[data-back]").focus({ preventScroll: true });
    announce(root, `${button.dataset.open} 상세로 들어왔어요.`);
  };
  const back = (message) => {
    if (!stack.classList.contains("is-pushed")) return;
    set(0);
    stack.classList.remove("is-pushed");
    detail.inert = true;
    list.inert = false;
    opener?.focus({ preventScroll: true });
    announce(root, message);
  };
  for (const b of root.querySelectorAll("[data-open]")) scope.on(b, "click", () => open(b));
  scope.on(root.querySelector("[data-back]"), "click", () =>
    back("뒤로 버튼으로 목록에 돌아왔어요."),
  );
  scope.on(root, "keydown", (e) => e.key === "Escape" && back("Esc로 목록에 돌아왔어요."));
  track(scope, detail, {
    start: (e) => e.clientX - detail.getBoundingClientRect().left < 28,
    move: (dx) => set(Math.max(0, dx)),
    end: (dx) =>
      dx > detail.clientWidth * 0.35 ? back("가장자리 스와이프로 목록에 돌아왔어요.") : set(0),
  });
}
