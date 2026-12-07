import { announce } from "./lifecycle.js";
import { track } from "./pointer-track.js";
const restart = (el, cls) => {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
};
const strategies = {
  "gesture-tap"(root, scope) {
    const btn = root.querySelector("[data-tap]"),
      count = root.querySelector("[data-taps]");
    scope.on(btn, "click", (event) => {
      const r = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "gesture-ripple";
      // Keyboard clicks report (0,0): ripple from the centre instead.
      const x = event.clientX ? event.clientX - r.left : r.width / 2,
        y = event.clientY ? event.clientY - r.top : r.height / 2;
      ripple.style.setProperty("--x", `${x}px`);
      ripple.style.setProperty("--y", `${y}px`);
      btn.append(ripple);
      scope.later(() => ripple.remove(), 600);
      count.textContent = Number(count.textContent) + 1;
      announce(root, "탭: 한 번 짧게 눌러 선택했어요.");
    });
  },
  "gesture-long-press"(root, scope) {
    const btn = root.querySelector("[data-hold]"),
      menu = root.querySelector("[data-menu]");
    let timer = null;
    const begin = () => {
      if (timer) return;
      btn.classList.add("is-holding");
      timer = scope.later(() => {
        timer = null;
        btn.classList.remove("is-holding");
        menu.hidden = false;
        restart(menu, "is-open");
        announce(root, "길게 눌러 숨은 메뉴를 열었어요.");
      }, 600);
    };
    const cancel = () => {
      if (!timer) return;
      scope.cancel(timer);
      timer = null;
      btn.classList.remove("is-holding");
      announce(root, "조금 더 길게 눌러보세요.");
    };
    scope.on(btn, "pointerdown", begin);
    scope.on(btn, "pointerup", cancel);
    scope.on(btn, "pointerleave", cancel);
    scope.on(btn, "contextmenu", (e) => e.preventDefault());
    scope.on(btn, "keydown", (e) => {
      if (e.key === " " && !e.repeat) {
        e.preventDefault();
        begin();
      }
    });
    scope.on(btn, "keyup", (e) => e.key === " " && cancel());
    for (const item of menu.querySelectorAll("button"))
      scope.on(item, "click", () => {
        menu.hidden = true;
        announce(root, `${item.textContent}을 골랐어요.`);
      });
  },
  "gesture-double-tap"(root, scope) {
    const photo = root.querySelector("[data-double]"),
      heart = root.querySelector(".gesture-heart"),
      likes = root.querySelector("[data-likes]");
    let liked = false;
    scope.on(photo, "dblclick", () => {
      restart(heart, "is-burst");
      if (!liked) likes.textContent = Number(likes.textContent) + 1;
      liked = true;
      announce(root, "두 번 탭으로 좋아요를 눌렀어요.");
    });
    scope.on(photo, "keydown", (e) => {
      if (e.key === "Enter") photo.dispatchEvent(new MouseEvent("dblclick"));
    });
  },
  "gesture-swipe"(root, scope) {
    const view = root.querySelector("[data-swipe]"),
      track_ = view.querySelector(".gesture-track"),
      dots = [...root.querySelectorAll("[data-dots] span")];
    const count = dots.length;
    let index = 0;
    const go = (next) => {
      index = Math.max(0, Math.min(count - 1, next));
      track_.style.setProperty("--offset", `${-index * 100}%`);
      track_.style.setProperty("--drag", "0px");
      dots.forEach((d, n) => d.classList.toggle("is-active", n === index));
      announce(root, `${index + 1} / ${count}번째 카드`);
    };
    go(0);
    track(scope, view, {
      move: (dx) => track_.style.setProperty("--drag", `${dx}px`),
      end: (dx) => go(Math.abs(dx) > view.clientWidth * 0.2 ? index - Math.sign(dx) : index),
    });
    scope.on(view, "keydown", (e) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    });
  },
  "gesture-swipe-delete"(root, scope) {
    const remove = (li) => {
      li.classList.add("is-removing");
      scope.later(() => {
        li.remove();
        announce(
          root,
          `항목을 삭제했어요. ${root.querySelectorAll(".gesture-swipe-row").length}개 남음`,
        );
      }, 320);
    };
    for (const li of root.querySelectorAll(".gesture-swipe-row")) {
      const row = li.querySelector(".gesture-row");
      const set = (x) => row.style.setProperty("--x", `${x}px`);
      track(scope, row, {
        move: (dx) => set(Math.min(0, dx)),
        end: (dx) => {
          if (dx < -li.clientWidth * 0.6) remove(li);
          else set(dx < -40 ? -88 : 0);
        },
      });
      scope.on(li.querySelector(".gesture-delete"), "click", () => remove(li));
      scope.on(row, "keydown", (e) => e.key === "Delete" && remove(li));
    }
  },
  "gesture-edge-swipe"(root, scope) {
    const screen = root.querySelector("[data-edge]"),
      front = screen.querySelector(".is-front"),
      reset = root.querySelector("[data-reset]");
    const set = (x) => front.style.setProperty("--x", `${x}px`);
    const back = () => {
      screen.classList.add("is-popped");
      reset.hidden = false;
      announce(root, "가장자리 스와이프로 이전 화면에 돌아왔어요.");
    };
    track(scope, front, {
      // Only a press near the left edge counts, like the system back gesture.
      start: (e) => e.clientX - front.getBoundingClientRect().left < 28,
      move: (dx) => set(Math.max(0, dx)),
      end: (dx) => {
        set(0);
        if (dx > front.clientWidth * 0.35) back();
      },
    });
    scope.on(front, "keydown", (e) => e.key === "ArrowLeft" && back());
    scope.on(reset, "click", () => {
      screen.classList.remove("is-popped");
      reset.hidden = true;
      front.focus();
    });
  },
  "gesture-drag-drop"(root, scope) {
    const list = root.querySelector("[data-drag]");
    const announceOrder = () =>
      announce(root, [...list.children].map((li, n) => `${n + 1}. ${li.textContent}`).join(" "));
    // FLIP: measure, reorder, then animate siblings from their old position.
    const flip = (mutate) => {
      const before = new Map([...list.children].map((li) => [li, li.getBoundingClientRect().top]));
      mutate();
      for (const li of list.children) {
        const dy = before.get(li) - li.getBoundingClientRect().top;
        if (!dy || li.classList.contains("is-dragging")) continue;
        li.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], {
          duration: 220,
          easing: "cubic-bezier(.22,1,.36,1)",
        });
      }
    };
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
            flip(() => target[after ? "after" : "before"](li));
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
        flip(() => sibling[e.key === "ArrowUp" ? "before" : "after"](li));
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
export function gesture(root, scope) {
  strategies[root.dataset.sampleId]?.(root, scope);
}
