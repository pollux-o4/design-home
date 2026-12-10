/* Actions on a finished AI answer: copy, feedback, citations, follow-ups, prompt edit. */
import { announce } from "./lifecycle.js";
import { replay } from "./sample-kit.js";
import { streamText } from "./ai-stream.js";

export const aiActions = {
  "ai-copy"(root, scope) {
    const btn = root.querySelector("[data-ai-copy]");
    const label = root.querySelector("[data-copy-label]");
    if (!btn || !label) return;
    let timer;

    scope.on(btn, "click", () => {
      scope.cancel(timer);
      btn.classList.add("is-copied");
      label.hidden = false;
      btn.setAttribute("aria-label", "복사됨");
      announce(root, "답변을 복사했습니다.");
      timer = scope.later(() => {
        btn.classList.remove("is-copied");
        label.hidden = true;
        btn.setAttribute("aria-label", "복사");
      }, 1500);
    });
  },

  "ai-feedback"(root, scope) {
    const up = root.querySelector("[data-ai-up]");
    const down = root.querySelector("[data-ai-down]");
    const reasons = root.querySelector("[data-ai-reasons]");
    if (!up || !down || !reasons) return;

    scope.on(up, "click", () => {
      const next = up.getAttribute("aria-pressed") !== "true";
      up.setAttribute("aria-pressed", String(next));
      down.setAttribute("aria-pressed", "false");
      reasons.hidden = true;
      announce(root, next ? "좋아요를 선택했습니다." : "좋아요를 해제했습니다.");
    });

    scope.on(down, "click", () => {
      const next = down.getAttribute("aria-pressed") !== "true";
      down.setAttribute("aria-pressed", String(next));
      up.setAttribute("aria-pressed", "false");
      reasons.hidden = !next;
      if (next) replay(reasons, "is-slide-in");
      announce(root, next ? "싫어요를 선택했습니다. 이유를 골라주세요." : "싫어요를 해제했습니다.");
    });

    scope.on(reasons, "click", (e) => {
      const chip = e.target.closest(".ai-chip-btn");
      if (!chip) return;
      const next = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", String(next));
      announce(root, next ? "고마워요, 반영할게요." : `${chip.textContent} 이유를 해제했습니다.`);
    });
  },

  "ai-citations"(root, scope) {
    const cite = root.querySelector("[data-ai-cite]");
    const source = root.querySelector("[data-ai-source]");
    if (!cite || !source) return;

    scope.on(cite, "click", () => {
      const expanded = cite.getAttribute("aria-expanded") === "true";
      cite.setAttribute("aria-expanded", String(!expanded));
      source.hidden = expanded;
      if (!expanded) replay(source, "is-open");
      announce(root, expanded ? "출처를 닫았습니다." : "출처를 열었습니다.");
    });
  },

  "ai-followups"(root, scope) {
    const box = root.querySelector("[data-ai-followups]");
    const thread = root.querySelector("[data-ai-thread]");
    if (!box || !thread) return;
    let cancel = () => {};

    scope.on(box, "click", (e) => {
      const chip = e.target.closest("button");
      if (!chip) return;
      const user = document.createElement("div");
      user.className = "ai-bubble-user";
      user.textContent = chip.textContent;
      const msg = document.createElement("div");
      msg.className = "ai-msg-bot";
      msg.innerHTML = `<span class="ai-avatar" aria-hidden="true"><svg class="ai-sparkle" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/></svg></span><div class="ai-bubble-bot"><p class="ai-answer"></p></div>`;
      thread.append(user, msg);
      const ans = msg.querySelector(".ai-answer");
      cancel();
      cancel = streamText(
        scope,
        ans,
        "배경과 텍스트 명도 대비는 4.5:1 이상을 유지하는 것이 좋습니다.",
        {
          done: () => announce(root, "후속 질문에 대한 답변이 완료되었습니다."),
        },
      );
    });
  },

  "ai-edit-prompt"(root, scope) {
    const editBtn = root.querySelector("[data-ai-edit]");
    const userRow = root.querySelector(".ai-user-row");
    const bubble = root.querySelector("[data-user-bubble]");
    const form = root.querySelector("[data-edit-form]");
    const input = root.querySelector("[data-edit-input]");
    const cancelBtn = root.querySelector("[data-edit-cancel]");
    const out = root.querySelector("[data-ai-answer]");
    if (!editBtn || !form || !input || !bubble || !out) return;
    let cancel = () => {};

    scope.on(editBtn, "click", () => {
      input.value = bubble.textContent.trim();
      userRow.hidden = true;
      form.hidden = false;
      input.focus();
    });

    scope.on(cancelBtn, "click", () => {
      form.hidden = true;
      userRow.hidden = false;
    });

    scope.on(form, "submit", (e) => {
      e.preventDefault();
      const nextText = input.value.trim();
      if (!nextText) return;
      bubble.textContent = nextText;
      form.hidden = true;
      userRow.hidden = false;
      cancel();
      cancel = streamText(
        scope,
        out,
        "눈 덮인 설경과 온천을 함께 즐길 수 있는 평창을 추천합니다.",
        {
          done: () => announce(root, "수정된 질문으로 새 답변을 받았습니다."),
        },
      );
    });
  },
};
