/* ==========================================================================
   Modal Slide-Over Handler ("+ New Project")
   ========================================================================== */
window.dhDashboard.installModal("projectModal", "active");

function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("btnDeploy");
  btn.innerHTML = "Deploying...";

  setTimeout(() => {
    btn.innerHTML = "<span>Deploy Project</span>";
    closeModal();
    showToast("🚀 Project deployed to Edge network successfully!");
  }, 650);
}

function showToast(message) {
  window.dhDashboard.showToast(message, {
    containerSelector: "#toastContainer",
    toastClass: "toast-glass",
    html: true,
    durationMs: 3500,
    fadeStyle: true,
  });
}

/* ==========================================================================
   On Load Initialization
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
  runAllCountUps();
});
