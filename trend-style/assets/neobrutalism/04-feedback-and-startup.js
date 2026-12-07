/* --------------------------------------------------------------------------
   7. MODAL SLIDE-OVER & TOAST LOGIC
   -------------------------------------------------------------------------- */
window.dhDashboard.installModal("projectModal", "active");

function handleBackdropClick(e) {
  if (e.target.id === "projectModal") {
    closeModal();
  }
}

function selectColorBadge(element) {
  document.querySelectorAll(".color-badge").forEach((b) => b.classList.remove("selected"));
  element.classList.add("selected");
}

function submitNewProject(e) {
  e.preventDefault();
  const name = document.getElementById("projectNameInput").value;
  closeModal();
  showToast(`PROJECT "${name.toUpperCase()}" CREATED`);
  document.getElementById("projectNameInput").value = "";
}

function showToast(msg) {
  window.dhDashboard.showToast(msg, {
    toastSelector: "#toast",
    showClass: "show",
    durationMs: 3000,
  });
}

/* --------------------------------------------------------------------------
   8. INITIALIZATION ON DOM READY
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  triggerMetricCountUp();
  initChartTooltips();
  initDragAndDrop();
});
