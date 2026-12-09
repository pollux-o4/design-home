import { announce } from "./lifecycle.js";
import { edgeSwipe, track } from "./pointer-track.js";
import { bySampleId, replay as restart } from "./sample-kit.js";
import { manipulationGestures } from "./gestures-manipulation.js";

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
    edgeSwipe(scope, front, {
      move: set,
      back: () => {
        set(0);
        back();
      },
      cancel: () => set(0),
    });
    scope.on(front, "keydown", (e) => e.key === "ArrowLeft" && back());
    scope.on(reset, "click", () => {
      screen.classList.remove("is-popped");
      reset.hidden = true;
      front.focus();
    });
  },
  ...manipulationGestures,
};
export const gesture = bySampleId(strategies);
