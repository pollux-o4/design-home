import { announce } from "./lifecycle.js";
import { notify } from "./notify.js";
export function toast(root, scope) {
  scope.on(root, "click", (event) => {
    const button = event.target.closest("[data-notify]");
    if (button) scope.own(notify(button.dataset.notify, { kind: button.dataset.kind }));
  });
}
export function snackbar(root, scope) {
  const item = root.querySelector("[data-undo-item]");
  const button = root.querySelector("[data-delete]");
  scope.on(button, "click", () => {
    item.hidden = true;
    button.disabled = true;
    announce(root, "프로젝트가 삭제되었습니다.");
    scope.own(
      notify("프로젝트가 삭제되었습니다.", {
        action: () => {
          item.hidden = false;
          button.disabled = false;
          announce(root, "프로젝트가 복원되었습니다.");
          button.focus();
        },
      }),
    );
  });
}
export function empty(root, scope) {
  scope.on(root.querySelector("button"), "click", () => {
    root.querySelector("[data-empty-title]").textContent = "첫 번째 리포트";
    root.querySelector("[data-empty-desc]").textContent = "새 리포트가 생성되었습니다.";
    root.querySelector("button").disabled = true;
    root.querySelector("button").textContent = "생성 완료";
  });
}
export function retry(root, scope) {
  let attempts = 0;
  const button = root.querySelector("button");
  scope.on(button, "click", () => {
    button.disabled = true;
    announce(root, "다시 연결하는 중…");
    scope.later(() => {
      attempts++;
      const ok = attempts > 1;
      announce(
        root,
        ok
          ? "연결되었습니다. 데이터를 사용할 수 있습니다."
          : "아직 연결할 수 없습니다. 한 번 더 시도해주세요.",
      );
      button.disabled = ok;
      button.textContent = ok ? "연결 완료" : "다시 시도";
    }, 350);
  });
}
export function progress(root, scope) {
  const button = root.querySelector("button"),
    bar = root.querySelector("progress"),
    output = root.querySelector("output");
  let pending;
  function update(value) {
    bar.value = value;
    output.value = `${value}%`;
    if (value < 100) pending = scope.later(() => update(value + 20), 160);
    else {
      button.disabled = false;
      button.textContent = "다시 실행";
      announce(root, "업로드가 완료되었습니다.");
    }
  }
  scope.on(button, "click", () => {
    scope.cancel(pending);
    button.disabled = true;
    announce(root, "업로드 중…");
    update(0);
  });
}
/* A dismissible notice hides itself and hands focus to the next status line. */
export function dismiss(root, scope) {
  const notice = root.querySelector("[data-dismissible]");
  scope.on(root.querySelector("[data-dismiss]"), "click", () => {
    notice.hidden = true;
    announce(root, "안내를 닫았습니다.");
  });
}
/* Coach mark: one step index drives highlight, bubble text, position and focus. */
export function coachmark(root, scope) {
  const targets = [...root.querySelectorAll("[data-coach-step]")];
  const bubble = root.querySelector("[data-coach]");
  const start = root.querySelector("[data-coach-start]");
  const next = root.querySelector("[data-coach-next]");
  let step = -1;
  function show(index) {
    targets[step]?.classList.remove("is-coached");
    step = index;
    if (step < 0 || step >= targets.length) {
      bubble.hidden = true;
      start.disabled = false;
      announce(root, step < 0 ? "안내를 건너뛰었습니다." : "둘러보기를 마쳤습니다.");
      step = -1;
      start.focus();
      return;
    }
    const target = targets[step];
    target.classList.add("is-coached");
    bubble.querySelector("[data-coach-text]").textContent = target.dataset.coachStep;
    bubble.querySelector("[data-coach-count]").textContent = `${step + 1} / ${targets.length}`;
    next.textContent = step === targets.length - 1 ? "완료" : "다음";
    bubble.style.top = `${target.offsetTop + target.offsetHeight + 10}px`;
    bubble.hidden = false;
    next.focus();
  }
  scope.on(start, "click", () => {
    start.disabled = true;
    show(0);
  });
  scope.on(next, "click", () => show(step + 1));
  scope.on(root.querySelector("[data-coach-skip]"), "click", () => show(-1));
  scope.on(bubble, "keydown", (event) => {
    if (event.key === "Escape") show(-1);
  });
  scope.own(() => targets[step]?.classList.remove("is-coached"));
}
