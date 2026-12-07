// --------------------------------------------------
// 1. Theme Switcher (6 Kinetic Variations)
// --------------------------------------------------
document.addEventListener("dh:theme-change", ({ detail: { theme } }) => {
  showToast(`Switched to Kinetic Style V${theme}`);
});

// --------------------------------------------------
// 2. Accordion Sidebar Submenus
// --------------------------------------------------
function toggleAccordion(id) {
  const clickedItem = document.getElementById(id);
  const isOpen = clickedItem.classList.contains("open");

  // Close all
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("open");
  });

  // Toggle clicked
  if (!isOpen) {
    clickedItem.classList.add("open");
  }
}

// --------------------------------------------------
