/* Sign-in methods: one row per method; OTP and PIN share the cell input (samples/cell-input.js). */
(function () {
  const { register } = window.CanvasSamples;
  const { panel, stage, chips, flow } = window.FlowMarkup;
  const cells = (n) =>
    `<div class="fl-cells" data-cells>${Array.from({ length: n }, (_, i) => `<input class="fl-cell" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="1" data-cell aria-label="${i + 1}번째 숫자">`).join("")}</div>`;
  const methods = [
    [
      "social",
      "소셜",
      "간편 로그인",
      "쓰던 계정으로 바로 시작해요.",
      '<div class="fl-social">' +
        ["구글로 계속하기", "애플로 계속하기", "카카오로 계속하기"]
          .map((t) => `<button type="button" class="fl-btn" data-verify>${t}</button>`)
          .join("") +
        "</div>",
    ],
    ["otp", "인증번호", "인증번호 입력", "문자로 받은 6자리를 입력하세요.", cells(6), "확인"],
    [
      "magic",
      "매직 링크",
      "메일로 로그인",
      "받은 메일의 링크를 누르면 로그인돼요.",
      '<label class="fl-field"><span>이메일</span><input class="fl-input" type="email" autocomplete="off" placeholder="name@example.com"></label>',
      "메일 확인했어요",
    ],
    [
      "passkey",
      "패스키",
      "패스키로 로그인",
      "비밀번호 없이 기기 잠금으로 확인해요.",
      '<span class="fl-bio fl-bio-key" aria-hidden="true"></span>',
      "패스키 사용",
    ],
    [
      "face",
      "얼굴",
      "얼굴로 로그인",
      "화면을 바라봐 주세요.",
      '<span class="fl-bio fl-bio-face" aria-hidden="true"></span>',
      "얼굴 인식",
    ],
    [
      "touch",
      "지문",
      "지문으로 로그인",
      "센서에 손가락을 올려 주세요.",
      '<span class="fl-bio fl-bio-touch" aria-hidden="true"></span>',
      "지문 인식",
    ],
    ["pin", "PIN", "간편 비밀번호", "숫자 4자리를 입력하세요.", cells(4), "확인"],
    [
      "qr",
      "QR",
      "QR로 로그인",
      "휴대폰 카메라로 화면의 코드를 찍어 주세요.",
      '<span class="fl-qr" aria-hidden="true"></span>',
      "스캔했어요",
    ],
    [
      "remember",
      "로그인 유지",
      "로그인 상태 유지",
      "이 기기에서는 다음에 바로 들어와요.",
      '<label class="fl-check"><input type="checkbox" checked><span>이 기기에서 로그인 유지</span></label>',
      "로그인",
    ],
  ];
  const loginScreens =
    methods
      .map(
        ([mode, , title, copy, body, verify], i) =>
          `<div class="fl-panel" data-view="${mode}"${i ? " hidden" : ""}><h3 class="fl-title">${title}</h3><p class="fl-copy">${copy}</p>${body}${verify ? `<div class="fl-actions"><button type="button" class="fl-btn fl-btn-primary" data-verify>${verify}</button></div>` : ""}</div>`,
      )
      .join("") +
    panel("success", {
      title: "로그인했어요",
      copy: "<span data-login-result></span>",
      body: '<span class="fl-done" aria-hidden="true"></span>',
      actions: [["RESET", "다른 방식 보기"]],
    });

  register("sign-in", "로그인 방식", "같은 로그인 화면에서 인증 방식만 바꿔 차이를 비교합니다.", [
    {
      title: "로그인 방식",
      desc: "방식을 고르고 실제로 로그인까지 해 봅니다. 학습용 예시라 입력값은 저장하지 않습니다.",
      components: [
        flow(
          "login-methods",
          "로그인 방식 9가지",
          "Sign-in Methods",
          "https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API",
          "소셜·인증번호·매직 링크·패스키·생체·PIN·QR·로그인 유지를 같은 화면에서 바꿔 비교합니다.",
          stage(
            "로그인 단계",
            loginScreens,
            chips(
              "로그인 방식",
              methods.map(([m, label]) => [m, label]),
            ),
            false,
          ),
        ),
      ],
    },
  ]);
})();
