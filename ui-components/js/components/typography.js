/* Typography: scale, hierarchy, measure, line-height, pairing, tracking, Korean word-break, text-wrap, fluid. */
(function () {
  const { define, register } = window.CanvasSamples;
  const ref = "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size";
  const refs = {
    "type-scale": "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size",
    "type-hierarchy": "https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight",
    "type-measure": "https://developer.mozilla.org/en-US/docs/Web/CSS/max-width",
    "type-line-height": "https://developer.mozilla.org/en-US/docs/Web/CSS/line-height",
    "type-pairing": "https://developer.mozilla.org/en-US/docs/Web/CSS/font-family",
    "type-tracking": "https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing",
    "type-korean": "https://www.w3.org/TR/klreq/",
    "type-wrap": "https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap",
    "type-fluid": "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp",
  };
  const status = `<p class="sample-status" data-status role="status" aria-live="polite"></p>`;

  const sample = (opts) =>
    define({
      behavior: "typography",
      level: "basic",
      reference: refs[opts.id] ?? ref,
      ...opts,
      html: `<div class="mock-card" data-typo="${opts.id}"><p class="mock-prompt">${opts.prompt}</p>${opts.html}${status}</div>`,
    });

  register(
    "typography",
    "타이포그래피",
    "글자 크기 비율, 위계, 줄 길이·간격, 한글 줄바꿈과 유동 크기를 다룹니다.",
    [
      {
        title: "크기와 위계",
        desc: "글자 크기 비율과 시각적 위계, 컨테이너 기반 유동 크기를 비교합니다.",
        components: [
          sample({
            id: "type-scale",
            title: "타입 스케일",
            term: "Type Scale",
            prompt: "비율에 따라 h1~본문 크기가 어떻게 벌어지는지 비교해 보세요.",
            desc: "일정한 배율(--ratio)을 거듭 곱해 제목과 본문의 크기 단계를 만듭니다.",
            html: `<div class="mode-switch" data-mode-switch role="group" aria-label="타입 스케일 비율"><button type="button" data-mode="1.125" aria-pressed="true">1.125</button><button type="button" data-mode="1.25" aria-pressed="false">1.25</button><button type="button" data-mode="1.333" aria-pressed="false">1.333</button><button type="button" data-mode="1.5" aria-pressed="false">1.5</button></div><div class="typo-ladder"><h1 class="typo-h1" data-type-target>제목 1</h1><h2 class="typo-h2">제목 2</h2><h3 class="typo-h3">제목 3</h3><h4 class="typo-h4">제목 4</h4><p class="typo-body">본문 크기 기준 텍스트입니다.</p></div>`,
          }),
          sample({
            id: "type-hierarchy",
            title: "시각적 위계",
            term: "Visual Hierarchy",
            prompt: "무게·크기·명도 대비가 없을 때와 있을 때의 정보 전달 차이를 확인하세요.",
            desc: "제목은 굵고 크게, 메타 정보는 작고 흐리게 두어 시선 순서를 정합니다.",
            html: `<div class="mode-switch" data-mode-switch role="group" aria-label="위계 모드"><button type="button" data-mode="flat" data-say="모든 텍스트가 같은 크기와 굵기라 훑어보기 어렵습니다." aria-pressed="true">평면</button><button type="button" data-mode="structured" data-say="제목은 굵고 크게, 메타 정보는 작고 흐리게 구분합니다." aria-pressed="false">위계 적용</button></div><article class="typo-news"><span class="typo-news-meta">디자인 시스템 · 3분 전</span><h3 class="typo-news-title" data-type-target>가독성을 높이는 타이포그래피 원칙</h3><p class="typo-news-desc">굵기와 크기 대비만으로도 핵심 정보를 먼저 읽게 만들 수 있습니다.</p></article>`,
          }),
          sample({
            id: "type-fluid",
            title: "유동 타이포그래피",
            term: "Fluid Typography",
            level: "advanced",
            prompt: "컨테이너 너비를 조절해 글자 크기가 연속적으로 변하는지 확인하세요.",
            desc: "clamp()와 컨테이너 쿼리 단위(cqi)로 최소·최대 크기 사이를 부드럽게 잇습니다.",
            html: `<div class="typo-control"><label class="typo-label" for="typo-fluid-range">컨테이너 너비 <span data-range-val>320px</span></label><input id="typo-fluid-range" aria-label="컨테이너 너비" type="range" min="240" max="400" step="10" value="320" data-typo-range></div><div class="typo-fluid-box" data-fluid-box><p class="typo-fluid-text" data-type-target>화면 너비에 맞춰 자라는 제목</p></div>`,
          }),
        ],
      },
      {
        title: "가독성과 리듬",
        desc: "한 줄 너비, 줄 간격, 자간을 조절해 읽기 편한 리듬을 맞춥니다.",
        components: [
          sample({
            id: "type-measure",
            title: "한 줄 너비 (Measure)",
            term: "Measure",
            prompt: "한 줄의 글자 수(ch)를 조절해 읽기 편한 너비를 찾아보세요.",
            desc: "45~75ch 범위가 시선 이동이 가장 자연스럽고 피로도가 낮습니다.",
            html: `<div class="typo-control"><label class="typo-label" for="typo-measure-range">최대 너비 <span data-range-val>60ch</span></label><input id="typo-measure-range" aria-label="최대 너비" type="range" min="30" max="100" step="5" value="60" data-typo-range></div><p class="typo-measure-text" data-type-target>타이포그래피에서 한 줄의 길이가 너무 짧으면 시선이 자주 끊기고, 너무 길면 다음 줄의 시작점을 찾기 어려워집니다. 적정 너비를 유지하면 글의 흐름을 편안하게 따라갈 수 있습니다.</p>`,
          }),
          sample({
            id: "type-line-height",
            title: "줄 간격 (Line Height)",
            term: "Line Height",
            prompt: "줄 간격 배율을 조절해 본문 가독성 변화를 확인하세요.",
            desc: "본문은 보통 1.4~1.7 사이가 적정하며, 좁으면 답답하고 넓으면 문단이 흩어집니다.",
            html: `<div class="typo-control"><label class="typo-label" for="typo-lh-range">줄 간격 <span data-range-val>1.5</span></label><input id="typo-lh-range" aria-label="줄 간격" type="range" min="1.0" max="2.0" step="0.1" value="1.5" data-typo-range></div><p class="typo-lh-text" data-type-target>줄 간격은 글자 크기와 함께 문단의 호흡을 결정합니다. 글줄이 길수록 여유 있는 줄 간격이 필요하며, 제목처럼 짧은 문장은 조금 더 좁게 잡아도 안정적으로 읽힙니다.</p>`,
          }),
          sample({
            id: "type-tracking",
            title: "자간 (Tracking)",
            term: "Letter Spacing",
            prompt: "대문자 레이블의 자간(em)을 넓히며 판독성 차이를 확인하세요.",
            desc: "작은 대문자 레이블은 자간을 약간 넓히면 글자 간 구분이 또렷해집니다.",
            html: `<div class="typo-control"><label class="typo-label" for="typo-track-range">자간 <span data-range-val>0.06em</span></label><input id="typo-track-range" aria-label="자간" type="range" min="0" max="0.2" step="0.01" value="0.06" data-typo-range></div><p class="typo-track-text" data-type-target>DESIGN SYSTEM TYPOGRAPHY</p>`,
          }),
        ],
      },
      {
        title: "글꼴과 줄바꿈",
        desc: "글꼴 조합, 한글 어절 줄바꿈, 제목 균형 배치를 확인합니다.",
        components: [
          sample({
            id: "type-pairing",
            title: "글꼴 조합",
            term: "Font Pairing",
            prompt: "제목과 본문의 글꼴 조합에 따라 분위기가 어떻게 달라지는지 비교하세요.",
            desc: "명조·고딕·고정폭 글꼴을 목적에 맞게 조합해 성격을 드러냅니다.",
            html: `<div class="mode-switch" data-mode-switch role="group" aria-label="글꼴 조합"><button type="button" data-mode="serif-sans" aria-pressed="true">명조 + 고딕</button><button type="button" data-mode="sans" aria-pressed="false">고딕 단일</button><button type="button" data-mode="mono-sans" aria-pressed="false">고정폭 + 고딕</button></div><div class="typo-pair"><h3 class="typo-pair-heading" data-type-target>Typography, 글꼴 조합의 힘</h3><p class="typo-pair-body">제목의 성격과 본문의 가독성을 분리해 읽는 흐름을 정돈합니다.</p></div>`,
          }),
          sample({
            id: "type-korean",
            title: "한글 줄바꿈",
            term: "Korean Word Break",
            level: "advanced",
            prompt: "좁은 영역에서 word-break 속성에 따른 한글 줄바꿈 차이를 확인하세요.",
            desc: "keep-all은 어절 단위로 줄을 바꿔 한글 문장이 중간에 끊기지 않게 합니다.",
            html: `<div class="mode-switch" data-mode-switch role="group" aria-label="한글 줄바꿈"><button type="button" data-mode="keep-all" data-say="어절 단위로 줄을 바꿔 단어가 쪼개지지 않습니다." aria-pressed="true">keep-all</button><button type="button" data-mode="normal" data-say="기본 규칙이라 한글 단어 중간에서도 줄이 바뀝니다." aria-pressed="false">normal</button><button type="button" data-mode="break-all" data-say="글자 단위로 강제로 줄을 바꿉니다." aria-pressed="false">break-all</button></div><p class="typo-korean-text" data-type-target>사용자 인터페이스에서 한글 어절이 중간에 끊기지 않고 자연스럽게 다음 줄로 내려가도록 제어합니다.</p>`,
          }),
          sample({
            id: "type-wrap",
            title: "제목 줄바꿈 균형",
            term: "Text Wrap",
            level: "advanced",
            prompt: "text-wrap 속성에 따라 여러 줄 제목의 균형이 어떻게 달라지는지 보세요.",
            desc: "balance는 각 줄 길이를 고르게 맞추고, pretty는 마지막 줄 외톨이 단어를 줄입니다.",
            html: `<div class="mode-switch" data-mode-switch role="group" aria-label="제목 줄바꿈"><button type="button" data-mode="auto" data-say="기본 줄바꿈이라 마지막 줄이 짧게 남을 수 있습니다." aria-pressed="true">auto</button><button type="button" data-mode="balance" data-say="각 줄의 길이를 고르게 맞춥니다." aria-pressed="false">balance</button><button type="button" data-mode="pretty" data-say="마지막 줄에 단어 하나만 남는 것을 줄입니다." aria-pressed="false">pretty</button></div><h3 class="typo-wrap-heading" data-type-target>작은 화면에서도 읽기 편한 다단 제목의 균형을 맞추는 방법</h3>`,
          }),
        ],
      },
    ],
  );
})();
