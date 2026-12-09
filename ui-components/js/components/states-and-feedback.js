(function () {
  const { status } = window.CanvasSamples;
  const { define: d, icon: i, register } = window.CanvasSamples;
  const EMPTY_MODES = [
    {
      mode: "first-use",
      label: "첫 사용",
      icon: "library",
      title: "아직 리포트가 없습니다.",
      desc: "첫 번째 리포트를 만들어보세요.",
      action: "리포트 만들기",
      reply: "새 리포트 초안을 생성했습니다.",
    },
    {
      mode: "search",
      label: "검색 결과 없음",
      icon: "search",
      title: "검색 결과가 없습니다.",
      desc: "다른 키워드로 다시 검색해보세요.",
      action: "검색어 초기화",
      reply: "검색어를 초기화했습니다.",
    },
    {
      mode: "filter",
      label: "필터 결과 없음",
      icon: "layers",
      title: "조건에 맞는 항목이 없습니다.",
      desc: "선택한 필터를 해제하면 전체 목록을 볼 수 있습니다.",
      action: "필터 초기화",
      reply: "모든 필터를 해제했습니다.",
    },
    {
      mode: "offline",
      label: "오프라인",
      icon: "info",
      title: "네트워크에 연결되어 있지 않습니다.",
      desc: "연결 상태를 확인한 뒤 다시 시도해주세요.",
      action: "다시 연결",
      reply: "네트워크 연결을 다시 확인하고 있습니다…",
    },
    {
      mode: "permission",
      label: "권한 없음",
      icon: "settings",
      title: "접근 권한이 필요합니다.",
      desc: "팀 관리자에게 편집 권한을 요청해주세요.",
      action: "권한 요청",
      reply: "관리자에게 접근 권한 요청을 보냈습니다.",
    },
    {
      mode: "done",
      label: "모두 완료",
      icon: "check",
      title: "모든 작업을 마쳤습니다.",
      desc: "남은 할 일이 없습니다. 새 작업을 추가할 수 있습니다.",
      action: "완료 내역 보기",
      reply: "완료된 작업 내역을 불러왔습니다.",
    },
  ];
  register("states-and-feedback", "상태와 피드백", "진행 상황과 결과를 이해하기 쉬운 언어로.", [
    {
      title: "진행과 복구",
      desc: "기다리는 동안에도 다음 행동이 분명합니다.",
      components: [
        d({
          id: "skeleton-ui",
          reference:
            "https://developer.apple.com/design/human-interface-guidelines/progress-indicators",
          title: "스켈레톤",
          term: "Skeleton UI",
          desc: "콘텐츠의 형태를 먼저 보여줍니다.",
          html: `<div class="sample-row" role="status" aria-label="프로필 불러오는 중"><div class="ui-skeleton ui-skeleton-circle" aria-hidden="true"></div><div class="skeleton-lines" aria-hidden="true"><div class="ui-skeleton ui-skeleton-text"></div><div class="ui-skeleton ui-skeleton-text"></div></div></div>`,
        }),
        d({
          id: "spinner",
          reference:
            "https://developer.apple.com/design/human-interface-guidelines/progress-indicators",
          title: "스피너",
          term: "Loading Spinner",
          desc: "처리 중임을 텍스트와 함께 표시합니다.",
          html: `<div class="sample-row" role="status"><span class="ui-spinner" aria-hidden="true"></span><span class="sample-muted">데이터 동기화 중…</span></div>`,
        }),
        d({
          id: "progress-bar",
          reference:
            "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress",
          title: "진행률",
          term: "Progress Bar",
          desc: "막대·원형·단계·미정 형태로 진행 상태를 시연합니다.",
          behavior: "progress",
          html: `<div class="mode-switch" data-mode-switch role="group" aria-label="진행률 표시 형태"><button type="button" data-mode="bar" aria-pressed="true">막대</button><button type="button" data-mode="ring" aria-pressed="false">원형</button><button type="button" data-mode="steps" aria-pressed="false">단계</button><button type="button" data-mode="indeterminate" aria-pressed="false">미정</button><button type="button" data-mode="checklist" aria-pressed="false">체크리스트</button><button type="button" data-mode="time-left" aria-pressed="false">남은 시간</button></div><div class="sample-between" data-mode-panel="bar ring steps"><span>업로드 진행률</span><output>0%</output></div><div data-mode-panel="bar"><p class="sample-muted">막대형 진행률</p><progress class="sample-progress" max="100" value="0" aria-label="업로드 진행률"></progress></div><div class="ui-progress-ring-wrap" data-mode-panel="ring"><p class="sample-muted">원형 진행률</p><svg class="ui-progress-ring" viewBox="0 0 64 64" width="96" height="96" aria-hidden="true"><circle class="ui-progress-ring-track" cx="32" cy="32" r="26" fill="none" stroke-width="6"></circle><circle class="ui-progress-ring-fill" data-ring-circle cx="32" cy="32" r="26" fill="none" stroke-width="6" stroke-dasharray="163.36" stroke-dashoffset="163.36"></circle></svg></div><ol class="ui-progress-steps" data-mode-panel="steps"><li data-step="0">준비</li><li data-step="1">업로드</li><li data-step="2">검증</li><li data-step="3">완료</li></ol><div class="ui-progress-indeterminate" data-mode-panel="indeterminate" role="progressbar" aria-label="처리 중"><span class="ui-progress-indeterminate-bar"></span></div><div class="ui-progress-checklist" data-mode-panel="checklist"><p class="sample-muted" data-checklist-summary>2/4 완료</p><ul class="ui-checklist-items"><li><button type="button" class="ui-check-item" data-check-item aria-pressed="true">계정 생성</button></li><li><button type="button" class="ui-check-item" data-check-item aria-pressed="true">프로필 입력</button></li><li><button type="button" class="ui-check-item" data-check-item aria-pressed="false">알림 설정</button></li><li><button type="button" class="ui-check-item" data-check-item aria-pressed="false">첫 프로젝트</button></li></ul></div><div class="ui-progress-timer" data-mode-panel="time-left"><div class="sample-between"><span>남은 시간</span><strong data-time-left>5초 남음</strong></div><progress class="sample-progress" data-timer-bar max="5" value="5" aria-label="남은 시간"></progress><button type="button" class="ui-btn ui-btn-secondary" data-timer-start>타이머 시작</button></div><button type="button" class="ui-btn ui-btn-secondary" data-mode-panel="bar ring steps" data-progress-run>실행</button>`,
          status: true,
        }),
        d({
          id: "empty-state",
          reference: "https://developer.apple.com/design/human-interface-guidelines/feedback",
          title: "빈 상태",
          term: "Empty State",
          desc: "상황별 빈 상태와 다음 행동을 제안하고 결과를 바로 표시합니다.",
          behavior: "empty",
          html: `<div class="mode-switch" data-mode-switch role="group" aria-label="빈 상태 유형">${EMPTY_MODES.map((m, idx) => `<button type="button" data-mode="${m.mode}" aria-pressed="${idx === 0}">${m.label}</button>`).join("")}</div>${EMPTY_MODES.map((m) => `<div class="ui-empty-state" data-mode-panel="${m.mode}">${i(m.icon)}<h3>${m.title}</h3><p class="sample-muted">${m.desc}</p><button type="button" class="ui-btn ui-btn-primary" data-empty-reply="${m.reply}">${m.action}</button></div>`).join("")}`,
          status: true,
        }),
        d({
          id: "error-retry",
          reference: "https://developer.apple.com/design/human-interface-guidelines/feedback",
          title: "오류와 재시도",
          term: "Error State / Retry",
          desc: "첫 시도는 실패, 다음 시도는 성공하는 복구 시나리오.",
          behavior: "retry",
          html: `<div class="sample-callout">${i("info")}<span>데이터 연결을 확인해주세요.</span></div><p class="sample-status" data-status role="status">일시적으로 연결할 수 없습니다.</p><button class="ui-btn ui-btn-secondary">다시 시도</button>`,
        }),
      ],
    },
    {
      title: "정보와 상태",
      desc: "의미 있는 색상과 명확한 텍스트.",
      components: [
        d({
          id: "alert-banner",
          reference:
            "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role",
          title: "안내 배너",
          term: "Callout / Alert Banner",
          desc: "색상에만 의존하지 않는 중요한 안내를 읽고 닫습니다.",
          behavior: "dismiss",
          html: `<aside class="sample-callout" role="note" data-dismissible>${i("info")}<div><strong>정기 점검 안내</strong><p>매주 일요일 02:00~04:00에 일부 기능이 제한됩니다.</p></div><button type="button" class="sample-dismiss" data-dismiss aria-label="안내 닫기">${i("close")}</button></aside>${status}`,
        }),
        d({
          id: "tooltip",
          reference:
            "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tooltip_role",
          title: "도움말 툴팁",
          term: "Tooltip",
          desc: "마우스 호버와 키보드 포커스 모두에서 표시됩니다.",
          html: `<div class="ui-tooltip-wrapper"><button class="ui-btn ui-btn-secondary" aria-describedby="security-tip">${i("info")}보안 정보</button><div class="ui-tooltip-text" id="security-tip" role="tooltip">전송 데이터는 암호화됩니다.</div></div>`,
        }),
        d({
          id: "badge",
          reference: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span",
          title: "상태 배지",
          term: "Status / Count Badge",
          desc: "짧은 상태와 확인하지 않은 개수를 전달합니다.",
          html: `<div class="sample-row"><button type="button" class="ui-btn ui-btn-secondary sample-badge-anchor" aria-label="알림 3개">${i("bell")}<span class="ui-badge-count" aria-hidden="true">3</span></button><span class="ui-badge ui-badge-success">활성</span><span class="ui-badge ui-badge-warning">검토 중</span><span class="ui-badge ui-badge-info">대기</span></div>`,
        }),
        d({
          id: "coach-mark",
          reference: "https://m3.material.io/foundations/interaction/onboarding",
          title: "코치마크",
          term: "Coach Mark",
          desc: "처음 보는 기능을 순서대로 짚어 안내합니다.",
          behavior: "coachmark",
          html: `<div class="sample-coach-stage"><div class="sample-between"><strong data-coach-step="새 리포트는 여기서 만듭니다.">리포트</strong><button type="button" class="ui-btn ui-btn-secondary" data-coach-step="필터로 원하는 기간만 볼 수 있습니다.">${i("settings")}필터</button></div><div class="sample-panel" data-coach-step="저장한 리포트가 이 목록에 모입니다.">저장된 리포트 2개</div><div class="sample-coach" data-coach role="dialog" aria-label="기능 안내" hidden><p data-coach-text></p><div class="sample-between"><span class="sample-muted" data-coach-count></span><div class="sample-row"><button type="button" class="ui-btn ui-btn-secondary" data-coach-skip>건너뛰기</button><button type="button" class="ui-btn ui-btn-primary" data-coach-next>다음</button></div></div></div></div><button type="button" class="ui-btn ui-btn-primary" data-coach-start>기능 둘러보기</button>${status}`,
        }),
        d({
          id: "avatar",
          reference: "https://developer.apple.com/design/human-interface-guidelines/images",
          title: "프로필 아바타",
          term: "Avatar",
          desc: "이니셜과 텍스트로 접속 상태를 표시합니다.",
          html: `<div class="sample-row"><span class="sample-avatar" aria-hidden="true">DH<span class="avatar-dot"></span></span><div><strong>Design Team</strong><p class="sample-muted">온라인</p></div></div>`,
        }),
      ],
    },
  ]);
})();
