/* Definition Factory: canonical markup and sample metadata have one source. */
(function () {
  const sprite = new URL("../../shared/assets/interface-icons.svg", document.currentScript.src)
    .href;
  function icon(name) {
    return `<svg class="ui-icon" aria-hidden="true"><use href="${sprite}#${name}"></use></svg>`;
  }
  // One live region per sample; `status: true` appends it so markup never repeats the string.
  const status = `<p class="sample-status" data-status role="status"></p>`;
  function define({
    id,
    title,
    term,
    reference,
    desc,
    html,
    behavior,
    level = "basic",
    status: withStatus = false,
    wide = false,
    glossary,
    library,
  }) {
    const body = html.trim() + (withStatus ? status : "");
    // Galleries compare many variants side by side; `wide` lifts the default sample width.
    const size = wide ? ' data-size="wide"' : "";
    const markup = `<div class="sample" data-sample-id="${id}"${size}>${body}</div>`;
    return {
      id,
      title,
      term,
      reference,
      desc,
      behavior,
      level,
      glossary,
      library,
      render: () => markup,
    };
  }
  function register(id, title, desc, groups) {
    window.ComponentModules ||= {};
    window.ComponentModules[id] = {
      id,
      title,
      desc,
      tag: "COMPONENT COLLECTION",
      groups,
    };
  }
  window.CanvasSamples = { define, icon, register, status };
})();
