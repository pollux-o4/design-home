/* Profile Dropdown Toggle */
function toggleProfileDropdown(e) {
  e.stopPropagation();
  const dropdown = document.getElementById("profileDropdown");
  dropdown.classList.toggle("show");
}

function selectWorkspace(name) {
  document.querySelector(".profile-meta .name").textContent = name;
}

window.addEventListener("click", () => {
  document.getElementById("profileDropdown").classList.remove("show");
});

/* Accordion Menu Handler */
function toggleAccordion(header) {
  const wasOpen = header.parentElement.classList.contains("open");
  document.querySelectorAll(".accordion-header").forEach((el) => el.classList.remove("active"));
  window.dhDashboard.toggleAccordion(header, {
    itemSelector: ".accordion-item",
    exclusive: true,
  });
  if (!wasOpen) {
    header.classList.add("active");
  }
}

/* Toggle Switches */
function toggleSwitch(toggleEl) {
  toggleEl.classList.toggle("active");
}
