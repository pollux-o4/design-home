/* AI interface: streaming, thinking, stop, regenerate, copy, feedback, citations, follow-ups, edit prompt. */
(function () {
  const { define, register } = window.CanvasSamples;
  const ref = "https://developer.apple.com/design/human-interface-guidelines/generative-ai";
  // Per-sample official references; the topic default covers the rest.
  const refs = {
    "ai-streaming":
      "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live",
    "ai-thinking":
      "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy",
    "ai-copy": "https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API",
    "ai-citations": "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
  };
  const status = `<p class="sample-status" data-status role="status" aria-live="polite"></p>`;
  const avatar = `<span class="ai-avatar" aria-hidden="true"><svg class="ai-sparkle" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/></svg></span>`;
  const regenSvg = `<svg class="ai-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.75 10h-2.1A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="currentColor"/></svg>`;
  const copySvg = `<svg class="ai-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z" fill="currentColor"/></svg>`;
  const thumbUpSvg = `<svg class="ai-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9h3zm2 9h8.2c1 0 1.8-.7 2-1.7l1.2-6c.2-1.2-.7-2.3-1.9-2.3H14l.7-3.4c.1-.6-.1-1.2-.6-1.6L13 4l-4 5.2V20z" fill="currentColor"/></svg>`;
  const thumbDownSvg = `<svg class="ai-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 13V4h3v9h-3zm-2-9H6.8c-1 0-1.8.7-2 1.7l-1.2 6c-.2 1.2.7 2.3 1.9 2.3H10l-.7 3.4c-.1.6.1 1.2.6 1.6L11 20l4-5.2V4z" fill="currentColor"/></svg>`;
  const editSvg = `<svg class="ai-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/></svg>`;

  const sample = (opts) =>
    define({
      behavior: "aiInterface",
      level: "basic",
      reference: refs[opts.id] ?? ref,
      ...opts,
      html: `<div class="mock-card" data-ai="${opts.id}"><p class="mock-prompt">${opts.prompt}</p>${opts.html}${status}</div>`,
    });

  register(
    "ai-interface",
    "AI 인터페이스",
    "스트리밍 응답, 중단, 재생성, 출처, 이어 묻기 등 AI 대화 패턴을 다룹니다.",
    [
      {
        title: "응답 생성",
        desc: "답변이 생성되는 과정과 대기 상태를 투명하게 보여줍니다.",
        components: [
          sample({
            id: "ai-streaming",
            title: "스트리밍 응답",
            term: "Streaming Response",
            prompt: "글자가 차례로 나타나며 커서가 깜빡입니다.",
            desc: "긴 답변을 기다리지 않고 생성되는 순서대로 읽을 수 있습니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">디자인 시스템의 핵심이 뭔가요?</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer></p><span class="ai-caret" hidden></span></div></div></div><button type="button" class="ui-btn ui-btn-primary" data-ai-start>답변 받기</button>`,
          }),
          sample({
            id: "ai-thinking",
            title: "생각 중 표시",
            term: "Thinking Indicator",
            prompt: "답변을 준비하는 동안 상태를 알립니다.",
            desc: "첫 글자가 나오기 전 대기 시간에도 시스템이 동작 중임을 보여줍니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">접근성 체크리스트를 알려줘</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><div class="ai-thinking" data-ai-thinking hidden><span class="ai-dots" aria-hidden="true"><span></span><span></span><span></span></span><span>생각 중</span></div><p class="ai-answer" data-ai-answer></p></div></div></div><button type="button" class="ui-btn ui-btn-primary" data-ai-ask>질문하기</button>`,
          }),
          sample({
            id: "ai-stop",
            title: "생성 멈춤",
            term: "Stop Generation",
            level: "advanced",
            prompt: "원하는 만큼만 생성하고 언제든 멈출 수 있습니다.",
            desc: "스트리밍 도중 사용자가 즉시 생성을 중단하고 제어권을 유지합니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">UX 리서치 방법을 길게 설명해줘</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer></p><span class="ai-caret" hidden></span></div></div></div><div class="ai-composer"><span class="ai-composer-placeholder">메시지를 입력하세요...</span><button type="button" class="ui-btn ui-btn-primary" data-ai-start>답변 받기</button><button type="button" class="ai-stop-btn" data-ai-stop aria-label="멈춤" hidden><span class="ai-stop-square" aria-hidden="true"></span></button></div>`,
          }),
        ],
      },
      {
        title: "응답 조작",
        desc: "생성된 답변을 다시 만들거나 복사하고 질문을 고칩니다.",
        components: [
          sample({
            id: "ai-regenerate",
            title: "다시 생성",
            term: "Regenerate & Versions",
            prompt: "마음에 들지 않으면 새 버전을 받고 이전 버전과 비교합니다.",
            desc: "기존 답변을 덮어쓰지 않고 버전(1 / 2)을 오가며 확인할 수 있습니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">한 줄 소개 문구 써줘</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer>복잡한 설정 없이 바로 시작하는 팀 협업 도구입니다.</p><div class="ai-actions"><button type="button" class="ai-icon-btn" data-ai-regen aria-label="다시 생성">${regenSvg}</button><div class="ai-pager"><button type="button" class="ai-page-btn" data-ai-prev aria-label="이전 버전">&lt;</button><span class="ai-version" data-ai-version>1 / 1</span><button type="button" class="ai-page-btn" data-ai-next aria-label="다음 버전">&gt;</button></div></div></div></div></div>`,
          }),
          sample({
            id: "ai-copy",
            title: "답변 복사",
            term: "Copy Response",
            prompt: "화면 이동 없이 답변을 바로 복사합니다.",
            desc: "복사 완료를 짧은 상태 전환으로 알려 작업 흐름을 끊지 않습니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">회의 요약 한 줄로</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer>다음 주까지 온보딩 흐름 3단계를 단순화하기로 합의했습니다.</p><div class="ai-actions"><button type="button" class="ai-icon-btn ai-copy-btn" data-ai-copy aria-label="복사">${copySvg}<span class="ai-copy-label" data-copy-label hidden>복사됨</span></button></div></div></div></div>`,
          }),
          sample({
            id: "ai-edit-prompt",
            title: "질문 수정",
            term: "Edit Prompt",
            level: "advanced",
            prompt: "보낸 질문을 고쳐서 다시 물어봅니다.",
            desc: "새 대화를 열지 않고 기존 질문 말풍선을 바로 편집해 재전송합니다.",
            html: `<div class="ai-chat" data-ai-chat><div class="ai-user-row"><div class="ai-bubble-user" data-user-bubble>여름 휴가지 추천해줘</div><button type="button" class="ai-icon-btn" data-ai-edit aria-label="질문 수정">${editSvg}</button></div><form class="ai-edit-form" data-edit-form hidden><textarea class="ai-edit-input" data-edit-input aria-label="질문" rows="2"></textarea><div class="ai-edit-btns"><button type="button" class="ui-btn ui-btn-secondary" data-edit-cancel>취소</button><button type="submit" class="ui-btn ui-btn-primary">다시 보내기</button></div></form><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer>가까운 바다와 휴양림이 어우러진 강릉을 추천합니다.</p></div></div></div>`,
          }),
        ],
      },
      {
        title: "신뢰와 탐색",
        desc: "피드백 수집, 출처 확인, 후속 질문으로 대화를 이어갑니다.",
        components: [
          sample({
            id: "ai-feedback",
            title: "응답 평가",
            term: "Response Feedback",
            prompt: "좋아요·싫어요와 함께 구체적인 이유를 받습니다.",
            desc: "부정적 평가 시 이유 칩을 펼쳐 모델 개선에 필요한 신호를 얻습니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">비밀번호 규칙 권장안 알려줘</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer>최소 12자 이상, 유출된 비밀번호 차단을 권장합니다.</p><div class="ai-actions"><button type="button" class="ai-icon-btn" data-ai-up aria-label="좋아요" aria-pressed="false">${thumbUpSvg}</button><button type="button" class="ai-icon-btn" data-ai-down aria-label="싫어요" aria-pressed="false">${thumbDownSvg}</button></div><div class="ai-reasons" data-ai-reasons hidden><button type="button" class="ai-chip-btn" aria-pressed="false">부정확해요</button><button type="button" class="ai-chip-btn" aria-pressed="false">너무 길어요</button><button type="button" class="ai-chip-btn" aria-pressed="false">관련 없어요</button></div></div></div></div>`,
          }),
          sample({
            id: "ai-citations",
            title: "출처 인용",
            term: "Inline Citations",
            level: "advanced",
            prompt: "본문 속 번호를 누르면 근거 출처가 열립니다.",
            desc: "AI 답변의 근거를 바로 검증할 수 있도록 인라인 각주와 출처 카드를 연결합니다.",
            html: `<div class="ai-chat"><div class="ai-bubble-user">명도 대비 기준이 어떻게 되나요?</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer">일반 텍스트는 최소 4.5:1 명도 대비를 권장합니다.<button type="button" class="ai-cite-btn" data-ai-cite aria-expanded="false">1</button></p><div class="ai-source-card" data-ai-source hidden><small class="ai-source-domain">w3.org</small><strong>WCAG 2.2 · Contrast (Minimum)</strong><span class="sample-muted">1.4.3 기준: 본문 텍스트 4.5:1 이상</span></div></div></div></div>`,
          }),
          sample({
            id: "ai-followups",
            title: "이어 묻기",
            term: "Follow-up Chips",
            prompt: "추천 후속 질문을 눌러 대화를 이어갑니다.",
            desc: "다음에 묻기 좋은 질문을 칩으로 제안해 탐색 부담을 줄입니다.",
            html: `<div class="ai-chat" data-ai-thread><div class="ai-bubble-user">다크 모드 색상 팁 알려줘</div><div class="ai-msg-bot">${avatar}<div class="ai-bubble-bot"><p class="ai-answer" data-ai-answer>순수 검정(#000)보다 짙은 회색(#121212)이 눈의 피로를 줄입니다.</p></div></div></div><div class="ai-followups" data-ai-followups><button type="button" class="ai-chip-btn">대비 비율은?</button><button type="button" class="ai-chip-btn">강조색 예시</button></div>`,
          }),
        ],
      },
    ],
  );
})();
