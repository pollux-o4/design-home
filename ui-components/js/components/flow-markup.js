/* Shared markup for the flow samples (flows.js, sign-in.js): buttons, panels, mode chips and the phone stage. */
(function () {
  const { define } = window.CanvasSamples;
  const btn = ([event, label, primary]) =>
    `<button type="button" class="fl-btn${primary ? " fl-btn-primary" : ""}" data-event="${event}">${label}</button>`;
  const panel = (view, { title, copy, body = "", actions = [], hidden = true }) =>
    `<div class="fl-panel" data-view="${view}"${hidden ? " hidden" : ""}>
      ${title ? `<h3 class="fl-title">${title}</h3>` : ""}${copy ? `<p class="fl-copy">${copy}</p>` : ""}${body}
      <div class="fl-actions">${actions.map(btn).join("")}</div>
    </div>`;
  const chips = (label, items, attr = "data-mode") =>
    `<div class="mode-switch fl-modes" data-mode-switch role="group" aria-label="${label}">${items
      .map(
        ([mode, text], i) =>
          `<button type="button" ${attr}="${mode}" aria-pressed="${i === 0}">${text}</button>`,
      )
      .join("")}</div>`;
  // Phone frame beside the step map; the map is filled from the state table at runtime.
  const stage = (label, screens, modes = "", rail = true) => `${modes}<div class="fl-stage">
    <div class="mock-phone"><div class="mock-screen fl-screen">
      <div class="fl-topbar"><span class="fl-badge">학습용 예시</span><span class="fl-step" data-flow-step></span></div>
      ${screens}
    </div></div>
    ${rail ? `<ol class="fl-rail" data-flow-rail aria-label="${label}"></ol>` : ""}
  </div>`;
  const flow = (id, title, term, reference, desc, html) =>
    define({
      id,
      title,
      term,
      reference,
      desc,
      level: "advanced",
      behavior: "flows",
      status: true,
      wide: true,
      html,
    });
  window.FlowMarkup = { btn, panel, chips, stage, flow };
})();
