// Trend page theme switcher.
// Contract: a container with [data-theme-switcher] holding buttons with [data-theme-value].
// The root element's data-theme is the single source of truth; button state is derived from it.
// data-theme-switcher="html" targets <html>, any other value targets <body>.
// Page-specific side effects subscribe to the "dh:theme-change" event (detail.theme).
(function () {
  function mount(switcher) {
    var root = switcher.dataset.themeSwitcher === "html" ? document.documentElement : document.body;
    var isSelect = switcher.tagName === "SELECT";
    var buttons = isSelect
      ? []
      : Array.prototype.slice.call(switcher.querySelectorAll("[data-theme-value]"));
    if (!isSelect && !buttons.length) return;

    function render() {
      var theme = root.dataset.theme;
      for (var i = 0; i < buttons.length; i++) {
        var on = buttons[i].dataset.themeValue === theme;
        buttons[i].classList.toggle("active", on);
        buttons[i].setAttribute("aria-pressed", String(on));
      }
    }

    function select(theme) {
      if (root.dataset.theme === theme) return;
      root.dataset.theme = theme;
      render();
      document.dispatchEvent(new CustomEvent("dh:theme-change", { detail: { theme: theme } }));
    }

    if (isSelect) {
      if (!root.dataset.theme && switcher.value) root.dataset.theme = switcher.value;
      switcher.addEventListener("change", function () {
        select(switcher.value);
      });
      return;
    }

    if (!root.dataset.theme) root.dataset.theme = buttons[0].dataset.themeValue;
    for (var i = 0; i < buttons.length; i++) {
      if (!buttons[i].hasAttribute("type")) buttons[i].type = "button";
    }
    switcher.addEventListener("click", function (event) {
      var button = event.target.closest("[data-theme-value]");
      if (button && switcher.contains(button)) select(button.dataset.themeValue);
    });
    render();
  }

  var switchers = document.querySelectorAll("[data-theme-switcher]");
  for (var i = 0; i < switchers.length; i++) mount(switchers[i]);
})();
