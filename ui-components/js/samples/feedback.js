import { announce } from "./lifecycle.js";
import { notify } from "./notify.js";
import { modeSwitch } from "./sample-kit.js";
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
  modeSwitch(root, scope, (_mode, { label, initial }) => {
    if (!initial) announce(root, `${label} 상황을 표시합니다.`);
  });
  scope.on(root, "click", (event) => {
    const button = event.target.closest("[data-empty-reply]");
    if (button) announce(root, button.dataset.emptyReply);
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
  const button = root.querySelector("[data-progress-run]"),
    bar = root.querySelector("progress"),
    circle = root.querySelector("[data-ring-circle]"),
    steps = [...root.querySelectorAll("[data-step]")],
    output = root.querySelector("output");
  const circumference = 2 * Math.PI * 26;
  let pending;
  function render(value) {
    bar.value = value;
    output.value = `${value}%`;
    circle.setAttribute("stroke-dashoffset", String(circumference * (1 - value / 100)));
    const activeIndex = value >= 100 ? 3 : Math.floor((value / 100) * 3);
    for (const [idx, step] of steps.entries()) {
      step.dataset.state =
        value >= 100 || idx < activeIndex
          ? "done"
          : idx === activeIndex && value > 0
            ? "active"
            : "";
    }
  }
  function update(value) {
    render(value);
    if (value < 100) pending = scope.later(() => update(value + 20), 160);
    else {
      button.disabled = false;
      button.textContent = "다시 실행";
      announce(root, "업로드가 완료되었습니다.");
    }
  }
  modeSwitch(root, scope, (mode, { initial }) => {
    scope.cancel(pending);
    button.disabled = false;
    button.textContent = "실행";
    render(0);
    if (!initial)
      announce(
        root,
        mode === "indeterminate" ? "완료 시점을 알 수 없는 작업을 진행 중입니다." : "",
      );
  });
  scope.on(button, "click", () => {
    scope.cancel(pending);
    button.disabled = true;
    announce(root, "업로드 중…");
    update(0);
  });

  const checkSummary = root.querySelector("[data-checklist-summary]");
  const checkItems = [...root.querySelectorAll("[data-check-item]")];
  scope.on(root, "click", (event) => {
    const item = event.target.closest("[data-check-item]");
    if (!item) return;
    item.setAttribute("aria-pressed", String(item.getAttribute("aria-pressed") !== "true"));
    const done = checkItems.filter((b) => b.getAttribute("aria-pressed") === "true").length;
    const text = `${done}/${checkItems.length} 완료`;
    if (checkSummary) checkSummary.textContent = text;
    announce(root, text);
  });

  const timerBtn = root.querySelector("[data-timer-start]");
  const timerLabel = root.querySelector("[data-time-left]");
  const timerBar = root.querySelector("[data-timer-bar]");
  let timerId;
  if (timerBtn && timerLabel && timerBar) {
    scope.on(timerBtn, "click", () => {
      clearInterval(timerId);
      let left = 5;
      timerLabel.textContent = `${left}초 남음`;
      timerBar.value = left;
      timerBtn.disabled = true;
      timerId = scope.every(() => {
        left = Math.max(0, left - 1);
        timerLabel.textContent = `${left}초 남음`;
        timerBar.value = left;
        if (left === 0) {
          clearInterval(timerId);
          timerBtn.disabled = false;
          announce(root, "타이머가 완료되었습니다.");
        }
      }, 150);
    });
  }
}
export function buttonStates(root, scope) {
  const target = root.querySelector("[data-state-target]");
  const label = target.querySelector("[data-state-label]");
  const spinner = target.querySelector("[data-state-spinner]");
  const successIcon = target.querySelector('[data-state-icon="success"]');
  const errorIcon = target.querySelector('[data-state-icon="error"]');
  const labels = {
    default: "저장하기",
    loading: "저장 중…",
    success: "저장 완료",
    error: "저장 실패",
    selected: "선택됨",
    disabled: "저장 불가",
  };
  modeSwitch(root, scope, (mode, { initial }) => {
    target.disabled = mode === "disabled";
    target.setAttribute("aria-busy", String(mode === "loading"));
    if (mode === "selected") target.setAttribute("aria-pressed", "true");
    else target.removeAttribute("aria-pressed");
    spinner.hidden = mode !== "loading";
    successIcon.hidden = mode !== "success";
    errorIcon.hidden = mode !== "error";
    target.dataset.state = mode;
    label.textContent = labels[mode] ?? labels.default;
    if (!initial) announce(root, `버튼 상태: ${label.textContent}`);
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
