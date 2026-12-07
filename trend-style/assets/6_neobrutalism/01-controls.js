/* --------------------------------------------------------------------------
   1. VERSION SWITCHER ENGINE (6 THEMES)
   -------------------------------------------------------------------------- */
document.addEventListener("dh:theme-change", ({ detail: { theme } }) => {
  showToast(`THEME VARIANT ${theme} ACTIVATED`);
});

/* --------------------------------------------------------------------------
   2. ACCORDION SIDEBAR LOGIC
   -------------------------------------------------------------------------- */
function toggleAccordion(button) {
  const item = button.parentElement;
  item.classList.toggle("open");
}

function selectNav(element) {
  document.querySelectorAll(".nav-list a").forEach((a) => a.classList.remove("active"));
  element.classList.add("active");
}
