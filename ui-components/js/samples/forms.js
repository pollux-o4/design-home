import { announce } from "./lifecycle.js";
import { modeSwitch } from "./sample-kit.js";
export function stepper(root, scope) {
  const output = root.querySelector("output");
  const minus = root.querySelector('[data-step="-1"]');
  const update = (value) => {
    output.value = String(Math.max(1, Math.min(99, value)));
    minus.disabled = Number(output.value) === 1;
  };
  scope.on(root, "click", (event) => {
    const button = event.target.closest("[data-step]");
    if (button) update(Number(output.value) + Number(button.dataset.step));
  });
  update(1);
}
export function range(root, scope) {
  const input = root.querySelector("input");
  scope.on(input, "input", () => {
    root.querySelector("output").value = `${input.value}%`;
  });
}
function formatLocalDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function datetime(root, scope) {
  const dateInput = root.querySelector("[data-date-input]");
  const timeInput = root.querySelector("[data-time-input]");
  const rangeStart = root.querySelector("[data-range-start]");
  const rangeEnd = root.querySelector("[data-range-end]");

  modeSwitch(root, scope, (_mode, { label, initial }) => {
    if (!initial) announce(root, `${label} 모드로 전환했습니다.`);
  });

  scope.on(dateInput, "change", () =>
    announce(root, dateInput.value ? `선택 날짜: ${dateInput.value}` : "날짜를 선택하세요."),
  );
  scope.on(timeInput, "change", () =>
    announce(root, timeInput.value ? `선택 시간: ${timeInput.value}` : "시간을 선택하세요."),
  );

  function syncRange() {
    if (rangeStart.value) {
      rangeEnd.min = rangeStart.value;
      if (rangeEnd.value && rangeEnd.value < rangeStart.value) {
        rangeEnd.value = rangeStart.value;
      }
    } else {
      rangeEnd.removeAttribute("min");
    }
    const startText = rangeStart.value || "미정";
    const endText = rangeEnd.value || "미정";
    announce(root, `선택 기간: ${startText} ~ ${endText}`);
  }
  scope.on(rangeStart, "change", syncRange);
  scope.on(rangeEnd, "change", syncRange);

  scope.on(root, "click", (event) => {
    const btn = event.target.closest("[data-quick]");
    if (!btn) return;
    const target = new Date();
    const kind = btn.dataset.quick;
    if (kind === "tomorrow") {
      target.setDate(target.getDate() + 1);
    } else if (kind === "next-monday") {
      const day = target.getDay();
      const daysUntilMonday = (8 - day) % 7 || 7;
      target.setDate(target.getDate() + daysUntilMonday);
    }
    const formatted = formatLocalDate(target);
    announce(root, `${btn.textContent.trim()}: ${formatted}`);
  });
}
export function upload(root, scope) {
  const input = root.querySelector("input");
  const zone = root.querySelector("[data-drop-zone]");
  const filename = root.querySelector("[data-filename]");
  const reset = root.querySelector("[data-reset-file]");
  function show(file) {
    filename.textContent = file
      ? `${file.name} · ${(file.size / 1024).toFixed(1)} KB`
      : "선택한 파일이 없습니다.";
    reset.hidden = !file;
    announce(
      root,
      file ? "파일 선택 완료. 이 데모는 서버로 전송하지 않습니다." : "파일 선택이 취소되었습니다.",
    );
  }
  scope.on(input, "change", () => show(input.files[0]));
  scope.on(reset, "click", () => {
    input.value = "";
    show(null);
  });
  scope.on(zone, "dragover", (event) => {
    event.preventDefault();
    zone.classList.add("drag-over");
  });
  scope.on(zone, "dragleave", () => zone.classList.remove("drag-over"));
  scope.on(zone, "drop", (event) => {
    event.preventDefault();
    zone.classList.remove("drag-over");
    const file = event.dataTransfer.files[0];
    const selected = new DataTransfer();
    if (file) selected.items.add(file);
    input.files = selected.files;
    show(file);
  });
}
export function validation(root, scope) {
  const form = root.querySelector("form");
  const input = root.querySelector("input");
  scope.on(form, "submit", (event) => {
    event.preventDefault();
    const valid = input.validity.valid;
    input.setAttribute("aria-invalid", String(!valid));
    announce(
      root,
      valid
        ? "올바른 이메일입니다. 저장되었습니다."
        : "이메일 형식을 확인해주세요. 예: name@company.com",
    );
    if (!valid) input.focus();
  });
  scope.on(input, "input", () => {
    input.removeAttribute("aria-invalid");
    announce(root, "");
  });
}
export function password(root, scope) {
  const input = root.querySelector("input");
  const button = root.querySelector("button");
  scope.on(button, "click", () => {
    const visible = input.type === "password";
    input.type = visible ? "text" : "password";
    button.setAttribute("aria-pressed", String(visible));
    button.textContent = visible ? "숨기기" : "표시";
  });
}
export function searchable(root, scope) {
  const input = root.querySelector("input");
  const items = [...root.querySelectorAll("[data-result]")];
  scope.on(input, "input", () => {
    let count = 0;
    for (const item of items) {
      item.hidden = !item.textContent.toLowerCase().includes(input.value.trim().toLowerCase());
      if (!item.hidden) count++;
    }
    announce(root, count ? `${count}개의 결과` : "일치하는 결과가 없습니다.");
  });
}
