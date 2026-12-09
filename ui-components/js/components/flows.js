/* Flows: permission request, first run and login methods. Panels are generated from tables;
   the step map and labels come from the state tables in samples/flows.js. */
(function () {
  const { register } = window.CanvasSamples;

  const { btn, panel, stage, chips, flow } = window.FlowMarkup;
  // Permission copy is bound by key ([data-perm]) so one machine serves notifications, location and camera.
  const perm = (key) => `<span data-perm="${key}"></span>`;

  const permissionScreens = [
    panel("idle", {
      title: perm("feature"),
      copy: perm("featureCopy"),
      actions: [["START", perm("cta"), true]],
      hidden: false,
    }),
    panel("preprompt", {
      title: perm("preTitle"),
      copy: perm("preCopy"),
      actions: [
        ["ALLOW", "계속", true],
        ["LATER", "나중에"],
      ],
    }),
    `<div class="fl-panel fl-system" data-view="system" hidden>
      <div class="fl-os-dialog" role="alertdialog" aria-label="시스템 권한 요청">
        <p class="fl-os-title">${perm("sysTitle")}</p>
        <p class="fl-os-copy">${perm("sysCopy")}</p>
        <div class="fl-os-actions">${[
          ["GRANT", "허용"],
          ["ONCE", "한 번만 허용"],
          ["DENY", "허용 안 함"],
        ]
          .map(btn)
          .join("")}</div>
      </div>
    </div>`,
    panel("granted", { title: "허용됨", copy: perm("granted"), actions: [["RESET", "처음으로"]] }),
    panel("limited", {
      title: "이번만 허용됨",
      copy: "앱을 다시 열면 한 번 더 물어봅니다.",
      actions: [["RESET", "처음으로"]],
    }),
    panel("denied", {
      title: "허용하지 않음",
      copy: perm("denied"),
      actions: [
        ["GUIDE", "켜는 방법 보기", true],
        ["RESET", "처음으로"],
      ],
    }),
    panel("settings", {
      title: "설정에서 켜기",
      body: `<ol class="fl-howto"><li>설정 열기</li><li>앱 선택</li><li>${perm("setting")} 켜기</li></ol>`,
      actions: [
        ["REPROMPT", "설정 열기", true],
        ["LATER", "나중에"],
      ],
    }),
    panel("reprompt", {
      title: "다시 돌아왔어요",
      copy: perm("reprompt"),
      actions: [
        ["ALLOW", "다시 요청", true],
        ["LATER", "나중에"],
      ],
    }),
    panel("later", {
      title: "나중에 켜도 돼요",
      copy: "기능을 쓸 때 다시 안내합니다.",
      actions: [["RESET", "처음으로"]],
    }),
  ].join("");

  const intro = (n, title, copy) =>
    panel(`intro-${n}`, {
      title,
      copy,
      body: `<div class="fl-art fl-art-${n}" aria-hidden="true"></div><p class="fl-dots" aria-label="3쪽 중 ${n}쪽">${[1, 2, 3].map((i) => `<span${i === n ? ' class="is-on"' : ""}></span>`).join("")}</p>`,
      actions: [
        ["NEXT", n === 3 ? "시작하기" : "다음", true],
        ["SKIP", "건너뛰기"],
      ],
    });
  const firstRunScreens = [
    `<div class="fl-panel fl-splash" data-view="splash"><span class="fl-logo" aria-hidden="true">DH</span><strong>Design Home</strong>${btn(["START", "시작", true])}</div>`,
    intro(1, "패턴을 찾아보세요", "필요한 화면 패턴을 주제별로 모았어요."),
    intro(2, "직접 눌러 보세요", "모든 예시는 실제로 조작할 수 있어요."),
    intro(3, "내 화면에 적용하세요", "적용 가이드로 바로 옮겨 쓸 수 있어요."),
    panel("permission", {
      title: "학습 알림을 받을까요?",
      copy: "하루 한 번 새 패턴을 알려 드려요.",
      actions: [
        ["NEXT", "알림 받기", true],
        ["NEXT", "나중에"],
      ],
    }),
    panel("terms", {
      title: "약관에 동의해 주세요",
      body: `<label class="fl-check fl-check-all"><input type="checkbox" data-terms-all><span>전체 동의</span></label>
        <div class="fl-check-list">${[
          ["서비스 이용약관", true],
          ["개인정보 처리방침", true],
          ["새 소식 받기", false],
        ]
          .map(
            ([t, req]) =>
              `<label class="fl-check"><input type="checkbox" data-term-item${req ? " data-required" : ""}><span>[${req ? "필수" : "선택"}] ${t}</span></label>`,
          )
          .join("")}</div>`,
      actions: [
        ["NEXT", "동의하고 계속", true],
        ["BACK", "뒤로"],
      ],
    }),
    panel("profile", {
      title: "어떻게 불러 드릴까요?",
      body: '<label class="fl-field"><span>이름</span><input class="fl-input" type="text" autocomplete="off" placeholder="예: 민지" data-profile-name></label>',
      actions: [
        ["NEXT", "다음", true],
        ["BACK", "뒤로"],
      ],
    }),
    panel("interests", {
      title: "관심 분야를 골라 주세요",
      body: `<div class="fl-interests">${["모션", "타이포그래피", "AI 화면", "커머스", "데이터 시각화", "접근성"].map((t) => `<button type="button" class="fl-pick" aria-pressed="false">${t}</button>`).join("")}</div>`,
      actions: [
        ["NEXT", "완료", true],
        ["BACK", "뒤로"],
      ],
    }),
    panel("welcome", {
      title: "준비됐어요",
      copy: "<span data-welcome-name></span>님을 위한 패턴을 골라 두었어요.",
      body: '<span class="fl-done" aria-hidden="true"></span>',
      actions: [["RESTART", "처음부터"]],
    }),
  ].join("");

  register(
    "flows",
    "첫 실행과 로그인 흐름",
    "앱을 처음 열 때부터 권한 요청과 로그인까지, 여러 단계의 흐름을 직접 지나가 봅니다.",
    [
      {
        title: "첫 실행과 로그인 흐름",
        desc: "휴대폰 화면 옆의 단계 지도에서 지금 어디에 있는지 확인하며 흐름을 따라갑니다.",
        components: [
          flow(
            "permission-flow",
            "권한 요청 흐름",
            "Permission Request Flow",
            "https://developer.apple.com/design/human-interface-guidelines/privacy",
            "왜 필요한지 먼저 설명하고, 거절해도 다시 켤 길을 열어 두는 권한 요청 9단계입니다.",
            stage(
              "권한 요청 단계",
              permissionScreens,
              chips("권한 종류", [
                ["notify", "알림"],
                ["location", "위치"],
                ["camera", "카메라"],
              ]),
            ),
          ),
          flow(
            "first-run-flow",
            "첫 실행 흐름",
            "First-Run Experience",
            "https://developer.apple.com/design/human-interface-guidelines/onboarding",
            "시작 화면부터 소개·알림·약관·프로필·관심사를 거쳐 환영 화면까지 9단계입니다.",
            stage("첫 실행 단계", firstRunScreens),
          ),
        ],
      },
    ],
  );
})();
