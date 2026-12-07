// --------------------------------------------------------------------------
// 1. Accordion Navigation Logic
// --------------------------------------------------------------------------
function toggleAccordion(header) {
  window.dhDashboard.toggleAccordion(header);
}

// --------------------------------------------------------------------------
// 3. Dropdown Menu Handlers
// --------------------------------------------------------------------------
function toggleDropdown(id) {
  window.dhDashboard.toggleDropdown(id, {
    closeAll: closeAllDropdowns,
  });
}

const closeAllDropdowns = () => window.dhDashboard.closeDropdowns();

window.addEventListener("click", function (e) {
  if (!e.target.closest(".dropdown")) {
    closeAllDropdowns();
  }
});

function selectDateRange(rangeLabel) {
  document.getElementById("selectedDateLabel").innerText = rangeLabel;
  closeAllDropdowns();
  triggerDataRefresh();
}

// --------------------------------------------------------------------------
