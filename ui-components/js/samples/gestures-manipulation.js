/* Gestures that move or resize content: drag and drop, pull to refresh, pinch. */
import { announce } from "./lifecycle.js";
import { createMotionController } from "./motion-controller.js";
import { flip } from "./motion-presets.js";
import { track } from "./pointer-track.js";

export const manipulationGestures = {
  "gesture-drag-drop"(root, scope) {
    const list = root.querySelector("[data-drag]");
    const announceOrder = () =>
      announce(root, [...list.children].map((li, n) => `${n + 1}. ${li.textContent}`).join(" "));
    const motion = createMotionController(root, scope);
    // Siblings slide from their old box; the dragged row follows the pointer instead.
    const reorder = (mutate) =>
      flip(motion, list.children, mutate, {
        duration: 220,
        skip: (li) => li.classList.contains("is-dragging"),
      });
    for (const li of list.children) {
      let startTop = 0;
      track(scope, li, {
        start: () => {
          startTop = li.getBoundingClientRect().top;
        },
        move: (_, dy, e) => {
          const offset = startTop + dy - li.getBoundingClientRect().top;
          li.style.setProperty("--y", `${offset}px`);
          const target = [...list.children].find((other) => {
            if (other === li) return false;
            const r = other.getBoundingClientRect();
            return e.clientY > r.top && e.clientY < r.bottom;
          });
          if (target) {
            const after = target.compareDocumentPosition(li) & Node.DOCUMENT_POSITION_PRECEDING;
            reorder(() => target[after ? "after" : "before"](li));
            li.style.setProperty("--y", `${startTop + dy - li.getBoundingClientRect().top}px`);
          }
        },
        end: () => {
          li.style.setProperty("--y", "0px");
          announceOrder();
        },
      });
      scope.on(li, "keydown", (e) => {
        if (!e.altKey) return;
        const sibling =
          e.key === "ArrowUp"
            ? li.previousElementSibling
            : e.key === "ArrowDown"
              ? li.nextElementSibling
              : null;
        if (!sibling) return;
        e.preventDefault();
        reorder(() => sibling[e.key === "ArrowUp" ? "before" : "after"](li));
        li.focus();
        announceOrder();
      });
    }
  },
  "gesture-pull-refresh"(root, scope) {
    const pull = root.querySelector("[data-pull]"),
      list = pull.querySelector("ul");
    const news = ["C사 최종 합격", "D사 서류 검토 중", "E사 면접 제안"];
    let busy = false;
    const set = (y) => pull.style.setProperty("--pull", `${y}px`);
    const refresh = () => {
      if (busy) return;
      busy = true;
      set(56);
      pull.classList.add("is-loading");
      scope.later(() => {
        const li = document.createElement("li");
        li.className = "gesture-row is-new";
        li.tabIndex = 0;
        li.innerHTML = `<span>${news[list.children.length % news.length]}</span>`;
        list.prepend(li);
        pull.classList.remove("is-loading");
        set(0);
        busy = false;
        announce(root, "새 알림을 불러왔어요.");
      }, 900);
    };
    track(scope, pull, {
      start: () => !busy,
      // Rubber band: resistance grows the further you pull.
      move: (_, dy) => set(Math.max(0, 80 * (1 - Math.exp(-dy / 120)))),
      end: (_, dy) => (dy > 70 ? refresh() : set(0)),
    });
    scope.on(pull, "keydown", (e) => e.key.toLowerCase() === "r" && refresh());
  },
  "gesture-pinch"(root, scope) {
    const zoom = root.querySelector("[data-pinch]"),
      map = zoom.querySelector(".gesture-map"),
      out = root.querySelector("[data-scale]");
    let scale = 1;
    const set = (s) => {
      scale = Math.min(3, Math.max(0.6, s));
      map.style.setProperty("--scale", scale);
      out.textContent = `${Math.round(scale * 100)}%`;
    };
    const pointers = new Map();
    let base = null;
    const distance = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    scope.on(zoom, "pointerdown", (e) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      zoom.setPointerCapture(e.pointerId);
      if (pointers.size === 2) base = { d: distance(), s: scale };
    });
    scope.on(zoom, "pointermove", (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (base && pointers.size === 2) set(base.s * (distance() / base.d));
    });
    const up = (e) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2 && base) {
        base = null;
        announce(root, `핀치로 ${out.textContent} 크기가 됐어요.`);
      }
    };
    scope.on(zoom, "pointerup", up);
    scope.on(zoom, "pointercancel", up);
    scope.on(zoom, "wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      set(scale * Math.exp(-e.deltaY / 200));
    });
    const step = (dir) => {
      set(scale + dir * 0.25);
      announce(root, `${out.textContent}로 ${dir > 0 ? "확대" : "축소"}했어요.`);
    };
    for (const b of root.querySelectorAll("[data-zoom]"))
      scope.on(b, "click", () => step(Number(b.dataset.zoom)));
    scope.on(zoom, "keydown", (e) => {
      if (e.key === "+" || e.key === "=") step(1);
      if (e.key === "-") step(-1);
    });
    set(1);
  },
};
