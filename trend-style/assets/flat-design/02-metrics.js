// 4. Tab Switcher with Skeleton Loading & Count-Up Animation
// --------------------------------------------------------------------------
function switchDataTab(mode, btn) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  triggerDataRefresh();
}

function triggerDataRefresh() {
  const container = document.getElementById("dashboardContent");
  container.classList.add("is-loading");

  setTimeout(() => {
    container.classList.remove("is-loading");

    // Generate subtle metric variation based on mode
    const randomMult = 0.85 + Math.random() * 0.4;
    animateKPI("kpi-revenue", Math.round(128450 * randomMult), "$");
    animateKPI("kpi-users", Math.round(24892 * randomMult), "");
    animateKPI("kpi-aov", parseFloat((482.1 * (0.95 + Math.random() * 0.1)).toFixed(2)), "$");
    animateKPI("kpi-conv", parseFloat((4.38 * (0.9 + Math.random() * 0.2)).toFixed(2)), "", "%");

    // Update Chart paths randomly
    refreshChartData();
  }, 450);
}

// Smooth Count-Up Animation
function animateKPI(elementId, targetValue, prefix = "", suffix = "") {
  const el = document.getElementById(elementId);
  if (!el) return;
  const decimals = suffix === "%" ? 2 : 0;
  window.dhCountUp(el, targetValue, { prefix, suffix, decimals, duration: 800 });
}

// --------------------------------------------------------------------------
