/* Gestures: each sample responds to the real pointer gesture and offers a keyboard or button fallback. */
(function () {
  const { define, icon: i, register } = window.CanvasSamples;
  const status = '<p class="sample-status" data-status role="status"></p>';
  const sample = ({ html, ...rest }) =>
    define({
      behavior: "gesture",
      level: "basic",
      reference: "https://developer.apple.com/design/human-interface-guidelines/gestures",
      ...rest,
      html: `<div class="workflow-panel gesture-panel">${html}</div>${status}`,
    });
  const rows = (names) =>
    names.map((n) => `<li class="gesture-row" tabindex="0"><span>${n}</span></li>`).join("");
  register(
    "gestures",
    "제스처",
    "무심코 하는 손짓에도 이름이 있어요. 마우스나 터치로 직접 해보세요.",
    [
      {
        title: "누르기",
        desc: "탭·길게 누르기·두 번 탭.",
        components: [
          sample({
            id: "gesture-tap",
            title: "탭",
            term: "Tap",
            desc: "가장 기본적인 선택. 누른 자리에서 물결이 퍼집니다.",
            html: `<button type="button" class="ui-btn ui-btn-primary gesture-tap" data-tap>지원하기</button><p class="sample-muted">탭한 횟수 <strong data-taps>0</strong></p>`,
          }),
          sample({
            id: "gesture-long-press",
            title: "길게 누르기",
            term: "Long Press",
            desc: "꾹 누르면 숨은 메뉴가 열립니다.",
            html: `<button type="button" class="gesture-hold" data-hold aria-describedby="hold-hint"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/></svg><span>사진</span></button><p class="sample-muted" id="hold-hint">0.6초 동안 누르기 · 키보드는 Space 길게</p><div class="gesture-menu" data-menu hidden><button type="button" class="ui-btn ui-btn-secondary">복사</button><button type="button" class="ui-btn ui-btn-secondary">공유</button></div>`,
          }),
          sample({
            id: "gesture-double-tap",
            title: "두 번 탭",
            term: "Double Tap",
            desc: "빠르게 두 번 누르면 좋아요가 터집니다.",
            html: `<button type="button" class="gesture-photo" data-double aria-label="사진, 두 번 눌러 좋아요"><span class="gesture-heart" aria-hidden="true"></span></button><p class="sample-muted">좋아요 <strong data-likes>28</strong></p>`,
          }),
        ],
      },
      {
        title: "밀기",
        desc: "스와이프·밀어서 삭제·가장자리 스와이프.",
        components: [
          sample({
            id: "gesture-swipe",
            title: "스와이프",
            term: "Swipe",
            desc: "옆으로 밀어 다음 카드로 넘깁니다.",
            html: `<div class="gesture-viewport" data-swipe tabindex="0" aria-label="카드, 좌우 방향키로 넘기기"><div class="gesture-track">${["A사 마케팅", "B사 디자인", "C사 개발"].map((t, n) => `<article class="gesture-card" data-tone="${n}"><small>채용 중</small><strong>${t}</strong></article>`).join("")}</div></div><div class="gesture-dots" data-dots><span></span><span></span><span></span></div>`,
          }),
          sample({
            id: "gesture-swipe-delete",
            title: "밀어서 삭제",
            term: "Swipe to Delete",
            desc: "항목을 왼쪽으로 밀면 삭제 버튼이 드러납니다.",
            level: "advanced",
            html: `<ul class="gesture-list" data-swipe-delete>${["A사 지원서", "B사 지원서", "C사 지원서"].map((n) => `<li class="gesture-swipe-row"><button type="button" class="gesture-delete" tabindex="-1">${i("trash")}삭제</button><div class="gesture-row" tabindex="0" aria-label="${n}, Delete 키로 삭제"><span>${n}</span></div></li>`).join("")}</ul>`,
          }),
          sample({
            id: "gesture-edge-swipe",
            title: "가장자리 스와이프",
            term: "Edge Swipe",
            desc: "화면 왼쪽 끝에서 밀면 이전 화면으로 돌아갑니다.",
            level: "advanced",
            html: `<div class="gesture-screen" data-edge><div class="gesture-page is-back"><small>공고 목록</small><ul class="gesture-list">${rows(["A사 디자이너", "B사 마케터"])}</ul></div><div class="gesture-page is-front" tabindex="0" aria-label="공고 상세, 왼쪽 방향키로 뒤로 가기"><span class="gesture-edge-hint" aria-hidden="true"></span><small>공고 상세</small><strong>A사 디자이너</strong><p class="sample-muted">왼쪽 가장자리에서 오른쪽으로 밀어보세요.</p></div></div><button type="button" class="ui-btn ui-btn-secondary" data-reset hidden>상세로 다시 들어가기</button>`,
          }),
        ],
      },
      {
        title: "끌기와 확대",
        desc: "드래그·당겨서 새로고침·핀치.",
        components: [
          sample({
            id: "gesture-drag-drop",
            title: "드래그",
            term: "Drag and Drop",
            desc: "항목을 끌어 원하는 자리에 놓습니다.",
            html: `<ol class="gesture-list" data-drag>${rows(["포트폴리오 정리", "자기소개 수정", "면접 준비"])}</ol><p class="sample-muted">끌어서 순서 바꾸기 · 키보드는 Alt+방향키</p>`,
          }),
          sample({
            id: "gesture-pull-refresh",
            title: "당겨서 새로고침",
            term: "Pull to Refresh",
            desc: "목록을 아래로 당겼다 놓으면 새 항목을 불러옵니다.",
            level: "advanced",
            html: `<div class="gesture-pull" data-pull tabindex="0" aria-label="알림 목록, R 키로 새로고침"><div class="gesture-spinner" aria-hidden="true"></div><ul class="gesture-list">${rows(["A사 서류 합격", "B사 면접 일정"])}</ul></div>`,
          }),
          sample({
            id: "gesture-pinch",
            title: "핀치",
            term: "Pinch to Zoom",
            desc: "두 손가락을 벌리면 확대, 모으면 축소합니다.",
            html: `<div class="gesture-zoom" data-pinch tabindex="0" aria-label="지도, + - 키로 확대 축소"><div class="gesture-map"><span></span><span></span><span></span><b>연봉 5,000+</b></div></div><div class="sample-row"><button type="button" class="ui-btn ui-btn-secondary" data-zoom="-1" aria-label="축소">−</button><output data-scale>100%</output><button type="button" class="ui-btn ui-btn-secondary" data-zoom="1" aria-label="확대">+</button></div><p class="sample-muted">터치는 두 손가락 · 마우스는 Ctrl+휠</p>`,
          }),
        ],
      },
    ],
  );
})();
