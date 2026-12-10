/* Pointer & hover effects: two 3x3 grids (cursor 9, hover 9) rendered from data tables. */
(function () {
  const { define, register } = window.CanvasSamples;
  const pointerRef = "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events";

  const cursorItems = [
    {
      key: "lift",
      ko: "호버 강조",
      en: "Hover lift",
      preview: '<div class="pe-lift-box" aria-hidden="true"><span>카드</span></div>',
    },
    {
      key: "magnetic",
      ko: "자석 버튼",
      en: "Magnetic button",
      preview: '<span class="pe-mag-btn" aria-hidden="true">가까이</span>',
    },
    {
      key: "cursorLabel",
      ko: "커서 라벨",
      en: "Cursor label",
      preview:
        '<div class="pe-label-stage" aria-hidden="true"><span class="pe-cursor-tag">보기</span></div>',
    },
    {
      key: "spotlight",
      ko: "스포트라이트",
      en: "Spotlight",
      preview: '<div class="pe-spot-stage" aria-hidden="true"><span>빛 비추기</span></div>',
    },
    {
      key: "follower",
      ko: "따라오는 원",
      en: "Follower cursor",
      preview:
        '<div class="pe-follow-stage" aria-hidden="true"><span class="pe-follow-dot"></span></div>',
    },
    {
      key: "hoverPreview",
      ko: "호버 미리보기",
      en: "Hover preview",
      preview:
        '<div class="pe-preview-wrap" aria-hidden="true"><span class="pe-preview-trigger">항목 보기</span><span class="pe-preview-pop">미리보기 카드</span></div>',
    },
    {
      key: "tooltip",
      ko: "툴팁",
      en: "Tooltip",
      preview:
        '<div class="pe-tip-wrap" aria-hidden="true"><span class="pe-tip-btn">도움말</span><span class="pe-tip-bubble">단축키 Ctrl+K</span></div>',
    },
    {
      key: "grab",
      ko: "잡기 커서",
      en: "Grab cursor",
      preview:
        '<div class="pe-grab-track" data-grab-track><span class="pe-grab-fill" aria-hidden="true"></span><span class="pe-grab-thumb" data-grab-thumb role="slider" tabindex="0" aria-label="잡기 커서 슬라이더" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></span></div>',
    },
    {
      key: "underline",
      ko: "밑줄 그리기",
      en: "Underline hover",
      preview: '<span class="pe-underline-text" aria-hidden="true">자세히 알아보기</span>',
    },
  ];

  const hoverItems = [
    {
      key: "zoom",
      ko: "이미지 확대",
      en: "Image zoom",
      preview: '<div class="pe-zoom-frame" aria-hidden="true"><div class="pe-art-one"></div></div>',
    },
    {
      key: "swap",
      ko: "이미지 바꿔 보기",
      en: "Image swap",
      preview:
        '<div class="pe-swap-frame" aria-hidden="true"><div class="pe-art-one"></div><div class="pe-art-two"></div></div>',
    },
    {
      key: "tilt",
      ko: "카드 기울기",
      en: "Tilt card",
      preview: '<div class="pe-tilt-card" aria-hidden="true"><span>3D</span></div>',
    },
    {
      key: "overlay",
      ko: "설명 오버레이",
      en: "Overlay reveal",
      preview:
        '<div class="pe-overlay-frame" aria-hidden="true"><div class="pe-art-one"></div><div class="pe-overlay-scrim"><span>요약 설명</span></div></div>',
    },
    {
      key: "fill",
      ko: "버튼 채우기",
      en: "Fill button",
      preview: '<span class="pe-fill-btn" aria-hidden="true"><span>시작하기</span></span>',
    },
    {
      key: "iconSlide",
      ko: "아이콘 밀기",
      en: "Icon slide",
      preview:
        '<span class="pe-slide-btn" aria-hidden="true"><span>다음</span><svg class="pe-arrow" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>',
    },
    {
      key: "dimOthers",
      ko: "나머지 흐리게",
      en: "Dim others",
      preview:
        '<div class="pe-dim-group" aria-hidden="true"><span class="pe-dim-chip">A</span><span class="pe-dim-chip is-focus">B</span><span class="pe-dim-chip">C</span></div>',
    },
    {
      key: "magnifier",
      ko: "돋보기 확대",
      en: "Magnifier lens",
      preview:
        '<div class="pe-mag-frame" aria-hidden="true"><div class="pe-art-grid"></div><span class="pe-mag-lens"></span></div>',
    },
    {
      key: "rowHover",
      ko: "행 강조",
      en: "Row hover",
      preview:
        '<div class="pe-rows" aria-hidden="true"><span class="pe-row">첫 번째 행</span><span class="pe-row is-active">선택된 행</span><span class="pe-row">세 번째 행</span></div>',
    },
  ];

  const renderCard = ({ key, ko, en, preview }) =>
    `<div class="pe-card pe-${key}" data-pe-effect="${key}" data-replay="pointer" ${key === "grab" ? "" : 'tabindex="0"'} role="group" aria-label="${ko} (${en})">
  <div class="pe-preview">${preview}</div>
  <div class="pe-meta"><strong>${ko}</strong><small>${en}</small></div>
</div>`;

  const renderGrid = (label, items) =>
    `<div class="pe-grid" role="region" aria-label="${label}">${items.map(renderCard).join("")}</div>`;

  register(
    "pointer-effects",
    "커서와 호버 효과",
    "마우스를 올리거나 움직일 때 답하는 효과를 직접 움직여 비교합니다.",
    [
      {
        title: "커서와 호버 효과",
        desc: "포인터 움직임과 호버·포커스 상태에 반응하는 18가지 커서·호버 패턴.",
        components: [
          define({
            id: "cursor-effects",
            wide: true,
            title: "커서 효과 9가지",
            term: "Cursor Effects",
            level: "basic",
            reference: pointerRef,
            desc: "마우스를 올리거나 키보드로 포커스해 9가지 커서 반응 패턴을 확인해 보세요.",
            behavior: "pointerEffects",
            status: true,
            html: renderGrid("커서 효과 9가지", cursorItems),
          }),
          define({
            id: "hover-effects",
            wide: true,
            title: "호버 효과 9가지",
            term: "Hover Effects",
            level: "advanced",
            reference: pointerRef,
            desc: "이미지 확대·교체·기울기·오버레이 등 9가지 호버 패턴을 비교해 보세요.",
            behavior: "pointerEffects",
            status: true,
            html: renderGrid("호버 효과 9가지", hoverItems),
          }),
        ],
      },
    ],
  );
})();
