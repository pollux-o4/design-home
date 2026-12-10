import { announce } from "./lifecycle.js";
import { bySampleId, replay } from "./sample-kit.js";

import { aiActions } from "./ai-actions.js";
import { streamText } from "./ai-stream.js";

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

  ...aiActions,
};

export const aiInterface = bySampleId(strategies);
