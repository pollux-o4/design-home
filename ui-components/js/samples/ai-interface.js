import { announce } from "./lifecycle.js";
import { bySampleId, replay } from "./sample-kit.js";
import { prefersReducedMotion } from "./tween.js";

function streamText(scope, el, text, { cps = 28, done } = {}) {
  const skip = () =>
    prefersReducedMotion() || document.hidden || Boolean(el.closest("[hidden], [inert]"));
  if (skip()) {
    el.textContent = text;
    done?.();
    return () => {};
  }
  const start = performance.now();
  let frame = 0;
  let stopped = false;
  const tick = (now) => {
    if (stopped) return;
    if (skip()) {
      el.textContent = text;
      done?.();
      return;
    }
    const count = Math.min(text.length, Math.floor(((now - start) / 1000) * cps) + 1);
    el.textContent = text.slice(0, count);
    if (count < text.length) frame = requestAnimationFrame(tick);
    else done?.();
  };
  el.textContent = text.slice(0, 1);
  frame = requestAnimationFrame(tick);
  const cancel = () => {
    stopped = true;
    cancelAnimationFrame(frame);
  };
  scope.own(cancel);
  return cancel;
}

const strategies = {
  "ai-streaming"(root, scope) {
    const btn = root.querySelector("[data-ai-start]");
    const out = root.querySelector("[data-ai-answer]");
    const caret = root.querySelector(".ai-caret");
    if (!btn || !out) return;
    const text =
      "디자인 시스템의 핵심은 일관된 토큰과 재사용 가능한 컴포넌트, 그리고 명확한 사용 규칙을 한곳에서 관리하는 것입니다.";
    let cancel = () => {};

    scope.on(btn, "click", () => {
      cancel();
      btn.disabled = true;
      if (caret) caret.hidden = false;
      cancel = streamText(scope, out, text, {
        done: () => {
          if (caret) caret.hidden = true;
          btn.disabled = false;
          announce(root, "답변 스트리밍이 완료되었습니다.");
        },
      });
    });
  },

  "ai-thinking"(root, scope) {
    const btn = root.querySelector("[data-ai-ask]");
    const thinking = root.querySelector("[data-ai-thinking]");
    const out = root.querySelector("[data-ai-answer]");
    if (!btn || !thinking || !out) return;
    const text = "명도 대비 4.5:1, 키보드 포커스 순서, 대체 텍스트 제공을 먼저 확인하세요.";

    scope.on(btn, "click", () => {
      btn.disabled = true;
      out.textContent = "";
      thinking.hidden = false;
      announce(root, "답변을 생각 중입니다.");
      scope.later(() => {
        thinking.hidden = true;
        streamText(scope, out, text, {
          done: () => {
            btn.disabled = false;
            announce(root, "답변이 도착했습니다.");
          },
        });
      }, 650);
    });
  },

  "ai-stop"(root, scope) {
    const startBtn = root.querySelector("[data-ai-start]");
    const stopBtn = root.querySelector("[data-ai-stop]");
    const out = root.querySelector("[data-ai-answer]");
    const caret = root.querySelector(".ai-caret");
    if (!startBtn || !stopBtn || !out) return;
    const text =
      "UX 리서치는 사용자 인터뷰, 사용성 테스트, 설문 조사, 로그 분석을 조합해 가설을 검증하고 실제 문제점을 찾아내는 과정입니다.";
    let cancel = () => {};

    scope.on(startBtn, "click", () => {
      cancel();
      startBtn.hidden = true;
      stopBtn.hidden = false;
      if (caret) caret.hidden = false;
      cancel = streamText(scope, out, text, {
        cps: 20,
        done: () => {
          stopBtn.hidden = true;
          startBtn.hidden = false;
          if (caret) caret.hidden = true;
          announce(root, "답변 생성이 완료되었습니다.");
        },
      });
    });

    scope.on(stopBtn, "click", () => {
      cancel();
      stopBtn.hidden = true;
      startBtn.hidden = false;
      if (caret) caret.hidden = true;
      announce(root, "답변 생성을 멈췄습니다.");
    });
  },

  "ai-regenerate"(root, scope) {
    const regenBtn = root.querySelector("[data-ai-regen]");
    const prevBtn = root.querySelector("[data-ai-prev]");
    const nextBtn = root.querySelector("[data-ai-next]");
    const verEl = root.querySelector("[data-ai-version]");
    const out = root.querySelector("[data-ai-answer]");
    if (!regenBtn || !verEl || !out) return;

    const versions = [out.textContent.trim()];
    const alt = "아이디어에서 출시까지, 팀의 속도를 높여주는 가벼운 워크스페이스입니다.";
    let idx = 0;
    let cancel = () => {};

    const paintVer = () => {
      verEl.textContent = `${idx + 1} / ${versions.length}`;
    };

    scope.on(regenBtn, "click", () => {
      replay(regenBtn, "is-spinning");
      cancel();
      if (versions.length < 2) versions.push(alt);
      idx = versions.length - 1;
      paintVer();
      cancel = streamText(scope, out, versions[idx], {
        done: () => announce(root, `새 버전(${idx + 1} / ${versions.length})을 생성했습니다.`),
      });
    });

    scope.on(prevBtn, "click", () => {
      if (idx <= 0) return;
      cancel();
      idx -= 1;
      out.textContent = versions[idx];
      replay(out, "is-fade");
      paintVer();
      announce(root, `${idx + 1}번 버전입니다.`);
    });

    scope.on(nextBtn, "click", () => {
      if (idx >= versions.length - 1) return;
      cancel();
      idx += 1;
      out.textContent = versions[idx];
      replay(out, "is-fade");
      paintVer();
      announce(root, `${idx + 1}번 버전입니다.`);
    });
  },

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

export const aiInterface = bySampleId(strategies);
