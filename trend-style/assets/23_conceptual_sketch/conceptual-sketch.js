document.addEventListener("DOMContentLoaded", () => {
  const toggleNotes = document.getElementById("toggle-notes");
  const toggleNib = document.getElementById("toggle-nib");

  if (toggleNotes) {
    toggleNotes.addEventListener("click", () => {
      document.body.classList.toggle("hide-margin");
    });
  }

  if (toggleNib) {
    toggleNib.addEventListener("click", () => {
      const isBold = document.body.classList.toggle("bold-nib");
      toggleNib.textContent = isBold ? "Nib: 0.8mm" : "Nib: 0.4mm";
    });
  }
});
