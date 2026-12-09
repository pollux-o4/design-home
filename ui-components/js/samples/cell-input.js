/* One-digit cells for OTP and PIN: typing moves forward, Backspace on an empty cell moves back,
   and a pasted code fills the cells from the focused one. Values are never logged or stored. */
export function cellInput(group, scope) {
  const cells = [...group.querySelectorAll("[data-cell]")];
  const at = (event) => cells.indexOf(event.target);

  scope.on(group, "input", (event) => {
    const i = at(event);
    if (i < 0) return;
    const digit = event.target.value.replace(/\D/g, "").slice(-1);
    event.target.value = digit;
    if (digit) cells[i + 1]?.focus();
  });
  scope.on(group, "keydown", (event) => {
    const i = at(event);
    if (event.key !== "Backspace" || i <= 0 || event.target.value) return;
    event.preventDefault();
    cells[i - 1].value = "";
    cells[i - 1].focus();
  });
  scope.on(group, "paste", (event) => {
    const i = at(event);
    if (i < 0) return;
    event.preventDefault();
    const digits = (event.clipboardData?.getData("text") ?? "").replace(/\D/g, "");
    [...digits].slice(0, cells.length - i).forEach((d, k) => {
      cells[i + k].value = d;
    });
    cells[Math.min(i + digits.length, cells.length - 1)].focus();
  });

  return {
    complete: () => cells.every((cell) => /^\d$/.test(cell.value)),
    clear: () => {
      for (const cell of cells) cell.value = "";
    },
  };
}
