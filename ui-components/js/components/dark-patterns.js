/* Dark patterns: each sample pairs the deceptive flow with its honest alternative (UX, not a visual style). */
(function () {
  const { define, register } = window.CanvasSamples;
  const toggle = (id) =>
    `<div class="dark-toggle" role="radiogroup" aria-label="설계 비교"><label><input type="radio" name="mode-${id}" value="dark" checked>다크 패턴</label><label><input type="radio" name="mode-${id}" value="honest">정직한 설계</label></div>`;
  const shell = (id, dark, honest, why) =>
    `${toggle(id)}<div class="workflow-panel dark-panel"><div data-variant="dark">${dark}</div><div data-variant="honest" hidden>${honest}</div></div><p class="dark-why"><strong>왜 문제일까</strong>${why}</p>`;
  const sample = ({ dark, honest, why, ...rest }) =>
    define({
      behavior: "darkPattern",
      level: "basic",
      ...rest,
      html: shell(rest.id, dark, honest, why),
    });
  const head = (label, title) =>
    `<div class="workflow-heading"><div><small>${label}</small><strong>${title}</strong></div></div>`;
  const btn = (label, kind = "primary") =>
    `<button type="button" class="ui-btn ui-btn-${kind}">${label}</button>`;
  const link = (label) => `<button type="button" class="dark-link">${label}</button>`;
  const check = (label, checked) =>
    `<label class="ui-checkbox-label"><input type="checkbox" class="ui-checkbox"${checked ? " checked" : ""}>${label}</label>`;
  const row = (name, price, cls = "") =>
    `<div class="dark-line ${cls}"><span>${name}</span><span>${price}</span></div>`;
  const ref = "https://www.deceptive.design/types";
  register(
    "dark-patterns",
    "다크 패턴",
    "유저를 속이는 화면에도 이름이 있어요. 알아보고 피하는 법을 익힙니다.",
    [
      {
        title: "선택을 빼앗는 흐름",
        desc: "해지·동의·자동 결제처럼 사용자의 결정을 숨기거나 대신합니다.",
        components: [
          sample({
            id: "dark-roach-motel",
            title: "숨은 해지",
            term: "Roach Motel",
            reference: ref,
            desc: "가입은 한 번에, 해지는 깊이 숨깁니다.",
            dark: `${head("구독 관리", "프리미엄 이용 중")}<p class="sample-muted">혜택을 계속 누려보세요.</p>${btn("계속 이용하기")}${btn("혜택 더 보기", "secondary")}<p class="dark-fine">해지는 고객센터 &gt; 문의하기 &gt; 기타에서 신청할 수 있습니다.</p>`,
            honest: `${head("구독 관리", "프리미엄 이용 중")}<p class="sample-muted">다음 결제일 12월 31일 · 월 9,900원</p>${btn("계속 이용하기")}${btn("구독 해지", "secondary")}`,
            why: "가입만큼 쉽게 해지할 수 있어야 합니다. 해지 경로를 숨기면 신뢰를 잃습니다.",
          }),
          sample({
            id: "dark-pre-checked",
            title: "미리 체크된 동의",
            term: "Pre-checked Consent",
            reference: ref,
            desc: "선택 동의를 기본값으로 켜 둡니다.",
            dark: `${head("가입 약관", "약관에 동의해주세요")}${check("서비스 이용약관 (필수)", true)}${check("개인정보 수집 (필수)", true)}${check("마케팅 정보 수신 (선택)", true)}${check("제3자 정보 제공 (선택)", true)}`,
            honest: `${head("가입 약관", "약관에 동의해주세요")}${check("서비스 이용약관 (필수)", false)}${check("개인정보 수집 (필수)", false)}${check("마케팅 정보 수신 (선택)", false)}${check("제3자 정보 제공 (선택)", false)}`,
            why: "선택 동의는 사용자가 직접 켜야 합니다. 기본값이 곧 결정이 되기 때문입니다.",
          }),
          sample({
            id: "dark-forced-continuity",
            title: "몰래 자동 결제",
            term: "Forced Continuity",
            level: "advanced",
            reference: ref,
            desc: "무료 체험이 끝나면 알림 없이 결제됩니다.",
            dark: `${head("7일 무료 체험", "무료 4일 남음")}<progress class="dark-progress" max="7" value="3" aria-label="체험 기간"></progress>`,
            honest: `${head("7일 무료 체험", "무료 4일 남음")}<progress class="dark-progress" max="7" value="3" aria-label="체험 기간"></progress><p class="sample-muted">12월 12일부터 월 9,900원이 결제됩니다. 결제 3일 전에 알려드려요.</p>${btn("자동 결제 끄기", "secondary")}`,
            why: "체험 종료 시점과 금액, 끄는 방법을 미리 알려야 합니다.",
          }),
        ],
      },
      {
        title: "압박과 감정",
        desc: "시간·수량·죄책감으로 서두르게 만듭니다.",
        components: [
          sample({
            id: "dark-fake-countdown",
            title: "가짜 마감 시계",
            term: "Fake Countdown",
            reference: ref,
            desc: "새로고침하면 다시 시작되는 마감 시계.",
            dark: `<div class="dark-center"><small class="dark-alert">마감까지 단 2초</small><strong class="dark-timer" data-timer>00:00:02</strong></div>`,
            honest: `<div class="dark-center"><small class="sample-muted">할인 종료</small><strong class="dark-timer is-calm">12월 15일 자정</strong></div>`,
            why: "실제 마감이 없는 카운트다운은 거짓 압박입니다. 진짜 날짜를 보여주세요.",
          }),
          sample({
            id: "dark-confirmshaming",
            title: "죄책감 버튼",
            term: "Confirmshaming",
            reference: ref,
            desc: "거절 버튼에 죄책감을 담습니다.",
            dark: `<div class="dark-center">${head("", "할인 쿠폰 받으시겠어요?")}${btn("쿠폰 받기")}${link("아니요, 할인 따윈 필요 없어요")}</div>`,
            honest: `<div class="dark-center">${head("", "할인 쿠폰 받으시겠어요?")}${btn("쿠폰 받기")}${btn("괜찮아요", "secondary")}</div>`,
            why: "거절도 중립적인 말과 같은 무게의 버튼으로 제공해야 합니다.",
          }),
          sample({
            id: "dark-fake-scarcity",
            title: "가짜 희소성",
            term: "Fake Scarcity",
            level: "advanced",
            reference: ref,
            desc: "근거 없는 재고·인원 수로 서두르게 합니다.",
            dark: `${head("국내선 특가", "남은 자리 2석")}<p class="dark-alert">지금 18명이 보고 있어요</p>`,
            honest: `${head("국내선 특가", "제주 왕복 89,000원")}<p class="sample-muted">특가 좌석은 실제 잔여 수량 기준으로 표시됩니다.</p>`,
            why: "확인할 수 없는 수량과 인원은 불안을 만들 뿐입니다. 실제 데이터만 보여주세요.",
          }),
          sample({
            id: "dark-nagging",
            title: "끝없는 권유",
            term: "Nagging",
            reference: ref,
            desc: "거절해도 같은 요청이 계속 돌아옵니다.",
            dark: `${head("알림 설정", "알림을 켜시겠어요?")}<div class="sample-row">${btn("켜기")}${btn("나중에", "secondary")}</div><p class="dark-fine">‘나중에’를 누르면 다음 화면에서 다시 물어봅니다.</p>`,
            honest: `${head("알림 설정", "알림을 켜시겠어요?")}<div class="sample-row">${btn("켜기")}${btn("다시 묻지 않기", "secondary")}</div><p class="sample-muted">설정에서 언제든 바꿀 수 있어요.</p>`,
            why: "거절을 영구적으로 존중하는 선택지가 있어야 합니다.",
          }),
        ],
      },
      {
        title: "가격 속임수",
        desc: "결제 직전에 금액과 항목을 바꿉니다.",
        components: [
          sample({
            id: "dark-sneak-into-basket",
            title: "끼워 팔기",
            term: "Sneak into Basket",
            reference: ref,
            desc: "고르지 않은 상품이 장바구니에 담겨 있습니다.",
            dark: `${head("장바구니", "주문 상품")}${row("무선 이어폰", "20,000원")}${row("파손 보험 (자동 추가)", "9,900원", "is-sneaky")}${row("합계", "29,900원", "is-total")}`,
            honest: `${head("장바구니", "주문 상품")}${row("무선 이어폰", "20,000원")}${check("파손 보험 추가 +9,900원", false)}${row("합계", "20,000원", "is-total")}`,
            why: "부가 상품은 사용자가 직접 담아야 합니다.",
          }),
          sample({
            id: "dark-hidden-costs",
            title: "숨은 비용",
            term: "Hidden Costs",
            level: "advanced",
            reference: ref,
            desc: "마지막 단계에서야 수수료가 붙습니다.",
            dark: `${head("결제 금액", "33,900원")}<p class="dark-fine">서비스 이용료 +4,000원 · 배송비 +3,000원 포함</p>`,
            honest: `${head("결제 금액", "33,900원")}${row("상품 금액", "26,900원")}${row("서비스 이용료", "4,000원")}${row("배송비", "3,000원")}`,
            why: "총비용은 처음부터 항목별로 보여야 합니다.",
          }),
        ],
      },
    ],
  );
})();
