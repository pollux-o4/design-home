/* Web hero layout definitions for mock-screens. */
(function () {
  const heroRows = [
    {
      mode: "fullscreen",
      label: "풀스크린 히어로",
      title: "바다 앞 하루를 예약하세요",
      sub: "엄선된 전국 오션뷰 숙소 모음",
      cta: "숙소 둘러보기",
      kind: "full",
    },
    {
      mode: "split",
      label: "좌우 분할",
      title: "가볍게 떠나는 주말",
      sub: "체크인부터 결제까지 한 번에",
      cta: "지금 시작",
      kind: "split",
    },
    {
      mode: "centered",
      label: "가운데 정렬",
      title: "머무는 순간이 여행이 됩니다",
      sub: "검증된 1,200개 스테이",
      cta: "컬렉션 보기",
      kind: "center",
    },
    {
      mode: "search",
      label: "검색창 중심",
      title: "어디로 떠나시나요?",
      sub: "도시, 숙소 이름, 날짜로 바로 찾기",
      cta: "검색",
      kind: "search",
    },
    {
      mode: "video-bg",
      label: "영상 배경",
      title: "움직이는 배경으로 분위기 전달",
      sub: "감속 설정 시 정지 화면 유지",
      cta: "영상 보기",
      kind: "video",
    },
    {
      mode: "carousel",
      label: "슬라이드 배너",
      title: "이달의 추천 테마",
      sub: "버튼으로 배너를 넘겨 보세요",
      kind: "carousel",
    },
    {
      mode: "bento",
      label: "벤토 그리드",
      title: "한눈에 보는 인기 지역",
      sub: "제주 · 부산 · 강릉 · 여수",
      kind: "bento",
    },
    {
      mode: "card-grid",
      label: "카드 그리드형",
      title: "이번 주 인기 숙소",
      sub: "후기 4.8 이상만 모았어요",
      kind: "cards",
    },
    {
      mode: "scroll-expand",
      label: "스크롤 확장",
      title: "스크롤에 맞춰 커지는 히어로",
      sub: "아래로 스크롤해 보세요",
      kind: "scroll",
    },
  ];

  const heroPanel = (row) => {
    const bar = `<div class="ms-address-bar" aria-hidden="true">stay.example.kr</div>`;
    if (row.kind === "search") {
      return `${bar}<div class="ms-hero ms-hero--center">
        <strong>${row.title}</strong>
        <p>${row.sub}</p>
        <div class="ms-search-row">
          <input type="search" class="ms-input" aria-label="여행지 또는 숙소 검색" placeholder="예: 제주 오션뷰" />
          <button type="button" class="ms-btn" data-reply="검색 결과를 불러왔어요.">${row.cta}</button>
        </div>
      </div>`;
    }
    if (row.kind === "carousel") {
      const slides = ["제주 바다 앞 독채", "부산 야경 스위트", "강릉 숲속 한옥"]
        .map(
          (t, i) =>
            `<div class="ms-slide" data-slide="${i}"${i === 0 ? "" : " hidden"}><strong>${t}</strong><small>추천 테마 ${i + 1} / 3</small></div>`,
        )
        .join("");
      const dots = [0, 1, 2]
        .map(
          (i) =>
            `<button type="button" class="ms-dot" data-slide-dot="${i}" aria-label="${i + 1}번 배너 보기" aria-pressed="${i === 0}"></button>`,
        )
        .join("");
      return `${bar}<div class="ms-hero ms-hero--carousel">
        <div class="ms-slides">${slides}</div>
        <div class="ms-dots" role="group" aria-label="배너 선택">${dots}</div>
      </div>`;
    }
    if (row.kind === "bento") {
      return `${bar}<div class="ms-bento">
        <div class="ms-bento-main"><strong>${row.title}</strong><small>${row.sub}</small></div>
        <div class="ms-bento-cell">제주</div>
        <div class="ms-bento-cell">부산</div>
      </div>`;
    }
    if (row.kind === "cards") {
      return `${bar}<div class="ms-hero-cards">
        <strong>${row.title}</strong>
        <div class="ms-mini-grid">
          <div class="ms-mini-card">제주 오션뷰</div>
          <div class="ms-mini-card">부산 스위트</div>
          <div class="ms-mini-card">강릉 한옥</div>
        </div>
      </div>`;
    }
    if (row.kind === "scroll") {
      return `${bar}<div class="ms-scroller" data-scroll-box tabindex="0" aria-label="스크롤 확장 미리보기">
        <div class="ms-scroll-hero" data-scroll-panel>
          <strong>${row.title}</strong>
          <small>${row.sub}</small>
        </div>
        <div class="ms-scroll-spacer">계속 내려서 크기 변화를 확인하세요.</div>
      </div>`;
    }
    if (row.kind === "split") {
      return `${bar}<div class="ms-hero ms-hero--split">
        <div><strong>${row.title}</strong><p>${row.sub}</p><button type="button" class="ms-btn" data-reply="${row.cta} 화면으로 이동했어요.">${row.cta}</button></div>
        <div class="ms-hero-media" aria-hidden="true"></div>
      </div>`;
    }
    return `${bar}<div class="ms-hero ms-hero--${row.kind}">
      <strong>${row.title}</strong>
      <p>${row.sub}</p>
      <button type="button" class="ms-btn" data-reply="${row.cta} 화면으로 이동했어요.">${row.cta}</button>
    </div>`;
  };

  Object.assign(window.MockScreensData, { heroRows, heroPanel });
})();
