// ----------------------------------------------------
// 1. Theme Switcher Logic (6 Versions)
// ----------------------------------------------------
const themeSwitcher = document.getElementById("themeSwitcher");
document.addEventListener("dh:theme-change", (event) => {
  document.body.classList.remove(
    "v1-nordic",
    "v2-dawn",
    "v3-cyber",
    "v4-emerald",
    "v5-mono",
    "v6-pastel",
  );
  document.body.classList.add(event.detail.theme);
  triggerCountUp();
  showToast(`Theme switched to: ${themeSwitcher.options[themeSwitcher.selectedIndex].text}`);
});

// ----------------------------------------------------
// 2. Count-Up Animation for Metrics
// ----------------------------------------------------
function triggerCountUp() {
  document.querySelectorAll(".kpi-value").forEach((el) => {
    const val = parseFloat(el.getAttribute("data-value"));
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    window.dhCountUp(el, val, { prefix, suffix, decimals: val > 100 ? 0 : 2 });
  });
}

window.addEventListener("DOMContentLoaded", triggerCountUp);

// ----------------------------------------------------
