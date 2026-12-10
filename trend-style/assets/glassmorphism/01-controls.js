/* ==========================================================================
   Accordion Menu Toggle
   ========================================================================== */
function toggleAccordion(itemId) {
  window.dhDashboard.toggleAccordion(itemId, {
    itemSelector: ".accordion-item",
    exclusive: true,
  });
}

/* ==========================================================================
   Dropdown Switchers (Profile & Date Range)
   ========================================================================== */
function toggleDropdown(dropdownId) {
  window.dhDashboard.toggleDropdown(dropdownId);
}

// Close dropdowns when clicking outside
window.addEventListener("click", function (e) {
  if (!e.target.closest(".dropdown")) {
    document.querySelectorAll(".dropdown").forEach((d) => d.classList.remove("open"));
  }
});

function selectProfile(name) {
  document.getElementById("selectedProfile").innerText = name;
  document.querySelectorAll("#profileDropdown .dropdown-item").forEach((item) => {
    item.classList.toggle("selected", item.innerText.includes(name));
  });
}

function selectDateRange(range) {
  document.getElementById("selectedDateRange").innerText = range;
  document.querySelectorAll("#dateDropdown .dropdown-item").forEach((item) => {
    item.classList.toggle("selected", item.innerText.includes(range));
  });
  triggerSkeletonReload();
}

/* ==========================================================================
   Live Sync Toggle
   ========================================================================== */
let liveSyncActive = true;
function toggleLiveSync() {
  liveSyncActive = !liveSyncActive;
  const toggle = document.getElementById("liveSyncToggle");
  const pulse = document.getElementById("syncPulse");
  const text = document.getElementById("syncText");

  if (liveSyncActive) {
    toggle.classList.add("checked");
    pulse.classList.remove("off");
    text.innerText = "Live Telemetry";
  } else {
    toggle.classList.remove("checked");
    pulse.classList.add("off");
    text.innerText = "Sync Paused";
  }
}
