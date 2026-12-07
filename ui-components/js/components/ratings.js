/* Ratings & reviews: interactive rating inputs, NPS scoring, and review summaries. */
(function () {
  const { define, register } = window.CanvasSamples;
  const ref = "https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews";
  // Per-sample official references; the topic default covers the rest.
  const refs = {
    "rate-star": "https://www.w3.org/WAI/ARIA/apg/patterns/radio/",
    "rate-half-star": "https://www.w3.org/WAI/ARIA/apg/patterns/radio/",
    "rate-emoji": "https://www.w3.org/WAI/ARIA/apg/patterns/radio/",
    "rate-thumbs": "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
    "rate-slider": "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
    "rate-nps": "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
  };
  const status = `<p class="sample-status" data-status role="status" aria-live="polite"></p>`;
  const starSvg = `<svg class="rate-star-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>`;
  const thumbUpSvg = `<svg class="rate-thumb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9h3zm2 9h8.2c1 0 1.8-.7 2-1.7l1.2-6c.2-1.2-.7-2.3-1.9-2.3H14l.7-3.4c.1-.6-.1-1.2-.6-1.6L13 4l-4 5.2V20z" fill="currentColor"/></svg>`;
  const thumbDownSvg = `<svg class="rate-thumb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 13V4h3v9h-3zm-2-9H6.8c-1 0-1.8.7-2 1.7l-1.2 6c-.2 1.2.7 2.3 1.9 2.3H10l-.7 3.4c-.1.6.1 1.2.6 1.6L11 20l4-5.2V4z" fill="currentColor"/></svg>`;

  const faceSvg = (mood) => {
    const mouths = {
      1: "M7.5 17c1.6-2.2 7.4-2.2 9 0",
      2: "M8.5 16c1.5-1 5.5-1 7 0",
      3: "M8.5 15.5h7",
      4: "M8.5 14.5c1.5 1.3 5.5 1.3 7 0",
      5: "M7.5 13.5c1.6 3 7.4 3 9 0",
    };
    return `<svg class="rate-face-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9.5" r="1.3" fill="currentColor"/><circle cx="15" cy="9.5" r="1.3" fill="currentColor"/><path d="${mouths[mood]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  };

  const starRadios = (name, label) => {
    const items = [1, 2, 3, 4, 5]
      .map(
        (v) =>
          `<label class="rate-star-label" data-star="${v}"><input type="radio" class="rate-sr-input" name="${name}" value="${v}" aria-label="${v}점">${starSvg}</label>`,
      )
      .join("");
    return `<div class="rate-stars" role="radiogroup" aria-label="${label}">${items}</div>`;
  };

  const halfStarRadios = () => {
    const stars = [1, 2, 3, 4, 5]
      .map((n) => {
        const left = n - 0.5;
        return `<span class="rate-half-star">${starSvg}<label class="rate-half-label is-left" data-star="${left}"><input type="radio" class="rate-sr-input" name="rate-half-star" value="${left}" aria-label="${left}점">${starSvg}</label><label class="rate-half-label is-right" data-star="${n}"><input type="radio" class="rate-sr-input" name="rate-half-star" value="${n}" aria-label="${n}점">${starSvg}</label></span>`;
      })
      .join("");
    return `<div class="rate-half-stars" role="radiogroup" aria-label="반 별점">${stars}</div>`;
  };

  const sample = (opts) =>
    define({
      behavior: "rating",
      level: "basic",
      reference: refs[opts.id] ?? ref,
      ...opts,
      html: `<div class="mock-card" data-rating="${opts.id}"><p class="mock-prompt">${opts.prompt}</p>${opts.html}${status}</div>`,
    });

  register(
    "ratings",
    "평점·리뷰",
    "별점, 추천 점수, 요약 막대 등 평가와 리뷰 UI 패턴을 다룹니다.",
    [
      {
        title: "입력",
        desc: "사용자가 직접 점수와 만족도를 선택하는 입력 컨트롤입니다.",
        components: [
          sample({
            id: "rate-star",
            title: "별점",
            term: "Star Rating",
            prompt: "이번 주문은 어떠셨나요?",
            desc: "1~5점 단위로 만족도를 선택합니다.",
            html: `${starRadios("rate-star", "별점")}<p class="rate-readout">선택한 점수: <strong data-rate-value>0</strong></p>`,
          }),
          sample({
            id: "rate-half-star",
            title: "반 별점",
            term: "Half-Star Rating",
            prompt: "서비스 품질을 세밀하게 평가해 주세요.",
            desc: "0.5점 단위로 세밀하게 평가합니다.",
            html: `${halfStarRadios()}<p class="rate-readout">선택한 점수: <strong data-rate-value>0</strong></p>`,
          }),
          sample({
            id: "rate-emoji",
            title: "이모지 평가",
            term: "Emoji Rating",
            prompt: "오늘 상담 경험은 만족스러우셨나요?",
            desc: "표정 아이콘으로 직관적인 만족도를 선택합니다.",
            html: `<div class="rate-emoji" role="radiogroup" aria-label="만족도">${[
              [1, "별로예요"],
              [2, "아쉬워요"],
              [3, "보통이에요"],
              [4, "좋아요"],
              [5, "최고예요"],
            ]
              .map(
                ([v, lbl]) =>
                  `<label class="rate-emoji-item"><input type="radio" class="rate-sr-input" name="rate-emoji" value="${v}" aria-label="${lbl}"><span class="rate-face-circle">${faceSvg(v)}</span><span class="rate-emoji-label">${lbl}</span></label>`,
              )
              .join("")}</div>`,
          }),
          sample({
            id: "rate-thumbs",
            title: "좋아요·싫어요",
            term: "Thumbs Up / Down",
            prompt: "이 답변이 도움이 되었나요?",
            desc: "이진 피드백을 상호 배타적으로 토글합니다.",
            html: `<div class="rate-thumbs"><div class="rate-thumb-col"><button type="button" class="rate-thumb-btn" data-thumb="up" aria-label="좋아요" aria-pressed="false">${thumbUpSvg}</button><span class="rate-thumb-count">128</span></div><div class="rate-thumb-col"><button type="button" class="rate-thumb-btn" data-thumb="down" aria-label="싫어요" aria-pressed="false">${thumbDownSvg}</button><span class="rate-thumb-count">14</span></div></div>`,
          }),
          sample({
            id: "rate-slider",
            title: "점수 슬라이더",
            term: "Rating Slider",
            prompt: "전반적인 만족도를 점수로 매겨주세요.",
            desc: "0~10점 범위에서 연속적으로 점수를 조절합니다.",
            html: `<div class="rate-slider-wrap"><p class="rate-slider-readout"><strong data-rate-value>5 / 10</strong></p><input type="range" class="rate-slider" min="0" max="10" step="1" value="5" aria-label="평점"><div class="rate-slider-ticks"><span>0</span><span>5</span><span>10</span></div></div>`,
          }),
        ],
      },
      {
        title: "점수",
        desc: "추천 의향을 수치화하고 응답자 그룹을 분류합니다.",
        components: [
          sample({
            id: "rate-nps",
            title: "추천 점수 (NPS)",
            term: "Net Promoter Score",
            prompt: "지인에게 이 서비스를 추천할 의향이 있나요?",
            desc: "0~10점 척도로 비추천·중립·추천 그룹을 나눕니다.",
            html: `<div class="rate-nps-grid" role="group" aria-label="추천 점수">${Array.from(
              { length: 11 },
              (_, n) =>
                `<button type="button" class="rate-nps-btn" data-nps="${n}" data-nps-tier="${n >= 9 ? "promoter" : n >= 7 ? "passive" : "detractor"}" aria-pressed="false">${n}</button>`,
            ).join(
              "",
            )}</div><div class="rate-nps-ends"><span>전혀 아님</span><span>매우 추천</span></div><p class="rate-readout">분류: <strong data-nps-group>미선택</strong></p>`,
          }),
        ],
      },
      {
        title: "요약",
        desc: "수집된 리뷰 분포와 태그, 최신 평점을 요약해 보여줍니다.",
        components: [
          sample({
            id: "rate-summary",
            title: "평점 요약",
            term: "Rating Summary",
            level: "advanced",
            prompt: "실시간 리뷰 분포",
            desc: "점수 분포 막대와 평균 평점을 실시간으로 다시 계산합니다.",
            html: `<div class="rate-summary-grid"><div class="rate-summary-score"><strong class="rate-avg" data-rate-average>4.2</strong><span class="rate-summary-star">${starSvg}</span><span class="sample-muted" data-rate-count>(10개 리뷰)</span><button type="button" class="ui-btn ui-btn-primary" data-add-review>5점 리뷰 추가</button></div><div class="rate-bars">${[
              [5, 5],
              [4, 3],
              [3, 1],
              [2, 1],
              [1, 0],
            ]
              .map(
                ([star, cnt]) =>
                  `<div class="rate-bar-row" data-bar-star="${star}"><span>${star}점</span><div class="rate-bar-track"><div class="rate-bar-fill" data-bar-fill></div></div><span data-bar-count>${cnt}</span></div>`,
              )
              .join("")}</div></div>`,
          }),
          sample({
            id: "rate-tags",
            title: "리뷰 태그",
            term: "Review Tags",
            level: "advanced",
            prompt: "별점을 선택하고 좋았던 점을 골라주세요.",
            desc: "별점을 선택한 뒤 세부 평가 태그를 고를 수 있습니다.",
            html: `${starRadios("rate-tags-star", "별점")}<div class="rate-tags" data-rate-tags hidden>${[
              "친절해요",
              "빠른 응답",
              "깔끔해요",
              "재방문 의사",
            ]
              .map(
                (t) =>
                  `<button type="button" class="rate-tag-btn" aria-pressed="false">${t}</button>`,
              )
              .join("")}</div>`,
          }),
          sample({
            id: "rate-badge",
            title: "평점 배지",
            term: "Rating Badge",
            prompt: "상품 카드 위 실시간 평점",
            desc: "새 평가가 반영될 때 점수가 부드럽게 카운트업됩니다.",
            html: `<div class="rate-product-card"><div class="rate-product-thumb"><span class="rate-badge-pill">${starSvg}<strong data-rate-value>4.5</strong></span></div><div class="rate-product-meta"><strong>무선 노이즈 캔슬링 헤드폰</strong><span class="sample-muted">289,000원</span></div></div><button type="button" class="ui-btn ui-btn-secondary" data-refresh-badge>새 평가 반영</button>`,
          }),
        ],
      },
    ],
  );
})();
