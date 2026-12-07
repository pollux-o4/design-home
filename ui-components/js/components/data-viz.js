/* Data visualization: bar, line, donut, sparkline, gauge, progress ring, heatmap, KPI, stacked bar. */
(function () {
  const { define, register } = window.CanvasSamples;
  const ref = "https://developer.apple.com/design/human-interface-guidelines/charts";
  // Per-sample official references; the topic default covers the rest.
  const refs = {
    "chart-gauge": "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
    "chart-line": "https://developer.mozilla.org/en-US/docs/Web/SVG",
    "chart-sparkline": "https://developer.mozilla.org/en-US/docs/Web/SVG",
  };
  const status = `<p class="sample-status" data-status role="status" aria-live="polite"></p>`;

  const sample = (opts) =>
    define({
      behavior: "dataViz",
      level: "basic",
      reference: refs[opts.id] ?? ref,
      ...opts,
      html: `<div class="mock-card" data-viz="${opts.id}"><p class="mock-prompt">${opts.prompt}</p>${opts.html}<p class="viz-summary" data-chart-summary>${opts.summary}</p>${status}</div>`,
    });

  register(
    "data-viz",
    "데이터 시각화",
    "막대·선·도넛·게이지·히트맵 등 핵심 차트와 접근성 요약 패턴을 다룹니다.",
    [
      {
        title: "비교",
        desc: "범주 간 크기와 구성 비율을 나란히 비교합니다.",
        components: [
          sample({
            id: "chart-bar",
            title: "막대 차트",
            term: "Bar Chart",
            prompt: "주간 활성 사용자 수 (단위: 천 명)",
            summary: "월~금 주간 활성 사용자 수는 42, 68, 55, 84, 73천 명입니다.",
            desc: "0 기준선에서 자라는 막대로 범주별 수치를 직관적으로 비교합니다.",
            html: `<svg class="viz-svg" viewBox="0 0 240 124" role="img" aria-label="주간 활성 사용자 막대 차트"><line class="viz-axis" x1="16" y1="100" x2="224" y2="100"/>${[
              ["월", 42, 28],
              ["화", 68, 70],
              ["수", 55, 112],
              ["목", 84, 154],
              ["금", 73, 196],
            ]
              .map(
                ([lbl, val, x]) =>
                  `<rect class="viz-bar" data-chart-bar data-value="${val}" x="${x}" y="20" width="24" height="80" rx="4"/><text class="viz-bar-val" data-bar-label x="${x + 12}" y="14">${val}</text><text class="viz-axis-label" x="${x + 12}" y="116">${lbl}</text>`,
              )
              .join(
                "",
              )}</svg><button type="button" class="ui-btn ui-btn-secondary" data-viz-period>기간 바꾸기</button>`,
          }),
          sample({
            id: "chart-stacked",
            title: "누적 막대",
            term: "Stacked Bar Chart",
            level: "advanced",
            prompt: "채널별 유입 비중 (유기적 / 유료)",
            summary: "1~3분기 유기적 유입과 유료 유입의 누적 비율을 비교합니다.",
            desc: "범례 버튼으로 시리즈를 켜고 끄며 구성 변화를 확인합니다.",
            html: `<div class="viz-legend" data-chart-legend><button type="button" class="viz-legend-btn" data-series="organic" aria-pressed="true"><span class="viz-swatch is-primary"></span>유기적</button><button type="button" class="viz-legend-btn" data-series="paid" aria-pressed="true"><span class="viz-swatch is-soft is-hatched"></span>유료</button></div><svg class="viz-svg" viewBox="0 0 240 110" role="img" aria-label="채널별 유입 누적 막대 차트"><defs><pattern id="viz-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="viz-hatch-bg"/><line x1="0" y1="0" x2="0" y2="6" class="viz-hatch-line"/></pattern></defs><line class="viz-axis" x1="16" y1="92" x2="224" y2="92"/>${[
              ["1분기", 44, 52, 26],
              ["2분기", 98, 60, 22],
              ["3분기", 152, 68, 18],
            ]
              .map(
                ([lbl, x, org, paid]) =>
                  `<rect class="viz-stack is-primary" data-chart-series="organic" x="${x}" y="${92 - org}" width="36" height="${org}" rx="3"/><rect class="viz-stack is-soft" data-chart-series="paid" x="${x}" y="${92 - org - paid}" width="36" height="${paid}" rx="3"/><text class="viz-axis-label" x="${x + 18}" y="106">${lbl}</text>`,
              )
              .join("")}</svg>`,
          }),
          sample({
            id: "chart-heatmap",
            title: "히트맵",
            term: "Activity Heatmap",
            level: "advanced",
            prompt: "최근 3주 요일별 활동량",
            summary: "3주간 21일 동안의 활동 강도를 색상 단계로 보여줍니다.",
            desc: "셀을 선택하면 해당 날짜의 정확한 활동 수치를 확인할 수 있습니다.",
            html: `<div class="viz-heatmap">${Array.from({ length: 21 }, (_, i) => {
              const val = ((i * 7 + 3) % 12) + 1;
              const lvl = val > 9 ? 4 : val > 6 ? 3 : val > 3 ? 2 : 1;
              return `<button type="button" class="viz-cell" data-chart-cell data-level="${lvl}" data-day="${i + 1}" data-value="${val}" aria-label="${i + 1}일차 ${val}건"></button>`;
            }).join(
              "",
            )}</div><div class="viz-heat-legend"><span>적음</span><span class="viz-heat-scale" aria-hidden="true"><i data-level="1"></i><i data-level="2"></i><i data-level="3"></i><i data-level="4"></i></span><span>많음</span></div><p class="viz-detail" data-chart-detail>셀을 눌러 상세 수치를 확인하세요.</p>`,
          }),
        ],
      },
      {
        title: "추세",
        desc: "시간에 따른 변화 방향과 핵심 지표의 증감을 보여줍니다.",
        components: [
          sample({
            id: "chart-line",
            title: "선 그래프",
            term: "Line Chart",
            level: "advanced",
            prompt: "월간 전환율 추이 (%)",
            summary: "1월부터 5월까지 전환율은 2.4%, 3.1%, 2.8%, 4.2%, 4.9%입니다.",
            desc: "데이터 포인트에 포커스하거나 마우스를 올리면 정확한 수치를 툴팁으로 보여줍니다.",
            html: `<div class="viz-line-wrap"><div class="viz-tooltip" data-chart-tooltip hidden></div><svg class="viz-svg" viewBox="0 0 240 120" role="img" aria-label="월간 전환율 선 그래프"><defs><linearGradient id="viz-area-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" class="viz-grad-top"/><stop offset="100%" class="viz-grad-bottom"/></linearGradient></defs><line class="viz-grid-line" x1="16" y1="28" x2="224" y2="28"/><line class="viz-grid-line" x1="16" y1="52" x2="224" y2="52"/><line class="viz-grid-line" x1="16" y1="76" x2="224" y2="76"/><line class="viz-axis" x1="16" y1="100" x2="224" y2="100"/><polygon class="viz-area" points="24,100 24,78 72,62 120,70 168,40 216,24 216,100"/><polyline class="viz-line" data-chart-line points="24,78 72,62 120,70 168,40 216,24"/>${[
              ["1월", 2.4, 24, 78],
              ["2월", 3.1, 72, 62],
              ["3월", 2.8, 120, 70],
              ["4월", 4.2, 168, 40],
              ["5월", 4.9, 216, 24],
            ]
              .map(
                ([m, v, cx, cy]) =>
                  `<circle class="viz-point" data-chart-point data-label="${m}: ${v}%" cx="${cx}" cy="${cy}" r="5" tabindex="0" aria-label="${m} ${v}%"/><text class="viz-axis-label" x="${cx}" y="114">${m}</text>`,
              )
              .join("")}</svg></div>`,
          }),
          sample({
            id: "chart-sparkline",
            title: "스파크라인",
            term: "Sparkline",
            prompt: "최근 7일 응답 속도 추이",
            summary: "최근 7일간 응답 속도 변화와 전기 대비 증감률(+12%)을 표시합니다.",
            desc: "축과 눈금을 생략한 초소형 선 그래프로 흐름만 빠르게 전달합니다.",
            html: `<div class="viz-spark-row"><svg class="viz-spark-svg" viewBox="0 0 140 40" aria-hidden="true"><polyline class="viz-line" data-spark-line points="4,30 26,24 48,28 70,16 92,20 114,10 136,6"/></svg><strong class="viz-delta" data-chart-delta>+12%</strong></div><button type="button" class="ui-btn ui-btn-secondary" data-spark-refresh>새 데이터</button>`,
          }),
          sample({
            id: "chart-kpi",
            title: "KPI 카드",
            term: "KPI Card",
            prompt: "이번 달 순수익",
            summary: "현재 순수익은 1,240만원이며 전월 대비 8.4% 상승했습니다.",
            desc: "핵심 수치와 증감 배지를 한눈에 들어오게 배치합니다.",
            html: `<div class="viz-kpi-row"><strong class="viz-kpi-val" data-chart-value>1,240만원</strong><span class="viz-kpi-badge" data-kpi-delta>+8.4%</span></div><button type="button" class="ui-btn ui-btn-secondary" data-kpi-refresh>새로고침</button>`,
          }),
        ],
      },
      {
        title: "비율과 목표",
        desc: "전체 대비 비중과 목표 달성도를 원호 형태로 표현합니다.",
        components: [
          sample({
            id: "chart-donut",
            title: "도넛 차트",
            term: "Donut Chart",
            prompt: "기기별 방문 비중",
            summary: "모바일 58%, 데스크톱 30%, 태블릿 12% 비중으로 구성되어 있습니다.",
            desc: "범례 버튼을 누르면 해당 영역의 비중을 중앙에 강조합니다.",
            html: `<div class="viz-donut-wrap"><svg class="viz-ring-svg" viewBox="0 0 120 120" aria-hidden="true"><circle class="viz-ring-bg" cx="60" cy="60" r="44"/><circle class="viz-ring-seg is-c1 is-active" data-donut-seg="0" cx="60" cy="60" r="44"/><circle class="viz-ring-seg is-c2" data-donut-seg="1" cx="60" cy="60" r="44"/><circle class="viz-ring-seg is-c3" data-donut-seg="2" cx="60" cy="60" r="44"/></svg><strong class="viz-ring-center" data-chart-center>모바일 58%</strong></div><div class="viz-legend" data-chart-legend><button type="button" class="viz-legend-btn" data-seg="모바일 58%" data-idx="0" aria-pressed="true"><span class="viz-swatch is-primary"></span>모바일</button><button type="button" class="viz-legend-btn" data-seg="데스크톱 30%" data-idx="1" aria-pressed="false"><span class="viz-swatch is-soft"></span>데스크톱</button><button type="button" class="viz-legend-btn" data-seg="태블릿 12%" data-idx="2" aria-pressed="false"><span class="viz-swatch is-muted"></span>태블릿</button></div>`,
          }),
          sample({
            id: "chart-gauge",
            title: "목표 게이지",
            term: "Goal Gauge",
            prompt: "분기 목표 달성률",
            summary: "현재 목표 달성률은 60%입니다.",
            desc: "반원 게이지로 목표 대비 현재 위치를 직관적으로 보여줍니다.",
            html: `<div class="viz-gauge-wrap"><svg class="viz-gauge-svg" viewBox="0 0 140 84" aria-hidden="true"><path class="viz-gauge-bg" d="M 20 72 A 50 50 0 0 1 120 72"/><path class="viz-gauge-arc" data-gauge-arc d="M 20 72 A 50 50 0 0 1 120 72"/></svg><strong class="viz-gauge-val" data-chart-value>60%</strong></div><input type="range" class="viz-slider" min="0" max="100" step="5" value="60" aria-label="목표 달성률">`,
          }),
          sample({
            id: "chart-progress-ring",
            title: "진행 링",
            term: "Progress Ring",
            prompt: "온보딩 완료율",
            summary: "현재 온보딩 진행률은 45%입니다.",
            desc: "단계가 진행될 때마다 원형 링과 중앙 숫자가 함께 채워집니다.",
            html: `<div class="viz-donut-wrap"><svg class="viz-ring-svg" viewBox="0 0 120 120" aria-hidden="true"><circle class="viz-ring-bg" cx="60" cy="60" r="44"/><circle class="viz-ring-arc" data-ring-arc cx="60" cy="60" r="44"/></svg><strong class="viz-ring-center" data-chart-value>45%</strong></div><button type="button" class="ui-btn ui-btn-primary" data-ring-advance>진행</button>`,
          }),
        ],
      },
    ],
  );
})();
