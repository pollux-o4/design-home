// Modal Controls
window.dhDashboard.installModal("projectModal", "open");

function closeModalOnBackdrop(e) {
  window.dhDashboard.closeModalOnBackdrop(e, ".modal-overlay", {
    onClose: closeModal,
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  closeModal();
  triggerSkeletonAndRefresh();
}

// Keyboard Shortcut Escape for Modal
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeModal();
});

// Initialize animations on page load
window.addEventListener("DOMContentLoaded", () => {
  animateMetrics();
});
