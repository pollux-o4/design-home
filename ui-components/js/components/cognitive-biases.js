/* Cognitive biases: each sample lets the learner trigger the bias and watch how the screen leans on it. */
(function () {
  const { define, register } = window.CanvasSamples;
  const status = '<p class="sample-status" data-status role="status"></p>';
  const sample = ({ html, ...rest }) =>
    define({
      behavior: "cognitiveBias",
      level: "basic",
      reference: "https://www.nngroup.com/articles/cognitive-biases/",
      ...rest,
      html: `<div class="workflow-panel bias-panel" data-bias="${rest.id}">${html}</div>${status}`,
    });
  const btn = (action, label, kind = "secondary") =>
    `<button type="button" class="ui-btn ui-btn-${kind}" data-action="${action}">${label}</button>`;
  register(
    "cognitive-biases",
    "심리와 편향",
    "사람은 생각보다 기분으로 골라요. 화면이 선택을 기울이는 방식을 직접 체험합니다.",
    [
      {
        title: "가치 판단",
        desc: "기준점·손실·틀이 같은 정보를 다르게 보이게 합니다.",
        components: [
          sample({
            id: "bias-anchoring",
            title: "앵커링",
            term: "Anchoring",
            desc: "처음 본 가격이 기준이 되어 할인가를 싸게 느끼게 합니다.",
            html: `<div class="bias-price"><small>패딩 점퍼</small><s data-anchor>300,000원</s><strong data-price>300,000원</strong></div><div class="sample-row">${btn("reveal", "할인가 보기", "primary")}${btn("toggle", "기준가 숨기기")}</div>`,
          }),
          sample({
            id: "bias-loss-aversion",
            title: "손실 회피",
            term: "Loss Aversion",
            desc: "얻는 기쁨보다 잃는 아픔이 더 크게 느껴집니다.",
            html: `<div class="workflow-heading"><div><small data-frame-label>적립금이 사라져요</small><strong>30,000원</strong></div><strong class="bias-clock" data-clock>02:29:30</strong></div><div class="bias-meter"><span data-meter></span></div><p class="bias-copy" data-frame>오늘 자정에 사라져요</p><div class="sample-row">${btn("frame", "얻는 쪽으로 말하기")}</div>`,
          }),
          sample({
            id: "bias-framing",
            title: "프레이밍",
            term: "Framing Effect",
            desc: "같은 사실도 말하는 틀에 따라 다르게 받아들입니다.",
            html: `<div class="bias-frame" data-frame-card><small>고객 만족도</small><strong data-frame-value>80% 만족</strong><span class="bias-ring"><span data-ring></span></span></div><div class="sample-row">${btn("flip", "틀 바꾸기", "primary")}</div>`,
          }),
        ],
      },
      {
        title: "선택 설계",
        desc: "기본값·다른 사람·희소함·선택지 수가 결정을 이끕니다.",
        components: [
          sample({
            id: "bias-default-effect",
            title: "기본값 효과",
            term: "Default Effect",
            desc: "미리 골라 둔 선택지를 그대로 따르는 경향.",
            html: `<div class="bias-options" role="radiogroup" aria-label="요금제">${[
              ["standard", "추천 플랜", "월 9,900원", true],
              ["basic", "직접 고르기", "월 4,900원", false],
            ]
              .map(
                ([v, t, p, c]) =>
                  `<label class="bias-option"><input type="radio" name="bias-default-plan" value="${v}"${c ? " checked" : ""}><span>${t}</span><small>${p}</small></label>`,
              )
              .join("")}</div>${btn("next", "다음", "primary")}`,
          }),
          sample({
            id: "bias-social-proof",
            title: "사회적 증거",
            term: "Social Proof",
            desc: "많은 사람이 고른 것을 따라 고르게 됩니다.",
            html: `<div class="bias-avatars" data-avatars>${Array.from({ length: 6 }, (_, i) => `<span></span>`).join("")}</div><p class="bias-copy"><strong data-count>0</strong>명이 보고 있어요</p>${btn("join", "나도 참여하기", "primary")}`,
            level: "advanced",
          }),
          sample({
            id: "bias-scarcity",
            title: "희소성",
            term: "Scarcity",
            desc: "얼마 남지 않으면 더 가치 있어 보입니다.",
            html: `<div class="bias-seats" role="group" aria-label="좌석">${Array.from({ length: 10 }, (_, i) => `<button type="button" class="bias-seat${i < 8 ? " is-taken" : ""}" aria-label="좌석 ${i + 1}"${i < 8 ? " disabled" : ""}></button>`).join("")}</div><p class="bias-copy">남은 좌석 <strong data-left>2</strong>개</p>`,
          }),
          sample({
            id: "bias-choice-overload",
            title: "선택 과부하",
            term: "Choice Overload",
            desc: "선택지가 많을수록 고르기 어려워집니다.",
            html: `<label class="ui-form-group">선택지 수 <output data-choice-count>4</output><input type="range" class="ui-range" min="2" max="24" value="4" aria-label="선택지 수"></label><div class="bias-grid" data-grid></div><p class="bias-copy">예상 결정 시간 <strong data-choice-time>1.0초</strong></p>`,
            level: "advanced",
          }),
        ],
      },
      {
        title: "기억과 완결",
        desc: "경험은 정점과 끝, 그리고 미완성으로 기억됩니다.",
        components: [
          sample({
            id: "bias-peak-end",
            title: "피크엔드 법칙",
            term: "Peak-End Rule",
            desc: "경험 전체보다 가장 강한 순간과 마지막을 기억합니다.",
            html: `<svg class="bias-curve" viewBox="0 0 240 90" role="img" aria-label="경험 곡선"><path data-curve d="M4 70 C40 66 60 62 80 52 S110 8 124 10 S150 60 176 62 S214 30 236 24"/><circle data-peak cx="124" cy="10" r="5"/><circle data-end cx="236" cy="24" r="5"/></svg><div class="sample-row">${btn("replay", "경험 다시 보기", "primary")}${btn("end", "끝을 좋게 만들기")}</div>`,
          }),
          sample({
            id: "bias-zeigarnik",
            title: "자이가르닉 효과",
            term: "Zeigarnik Effect",
            desc: "끝내지 못한 일이 더 오래 마음에 남습니다.",
            html: `<div class="workflow-heading"><div><small>프로필 완성</small><strong data-zeig-label>67%</strong></div></div><div class="bias-meter"><span data-meter></span></div><div class="workflow-list">${[
              ["사진 등록", true],
              ["소개 작성", true],
              ["관심사 선택", false],
            ]
              .map(
                ([t, c]) =>
                  `<label class="workflow-item"><input type="checkbox" class="ui-checkbox"${c ? " checked" : ""}><span>${t}</span></label>`,
              )
              .join("")}</div>`,
          }),
        ],
      },
    ],
  );
})();
