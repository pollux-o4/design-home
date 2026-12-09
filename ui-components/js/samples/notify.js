/* Feedback Command keeps status text, optional Undo and expiry in one place. */
export function notify(message, { action, actionLabel = "실행 취소", kind = "success" } = {}) {
  let stack = document.getElementById("toast-container");
  if (!stack) {
    stack = document.createElement("div");
    stack.id = "toast-container";
    stack.setAttribute("aria-label", "알림");
    document.body.append(stack);
  }
  while (stack.children.length >= 3) stack.firstElementChild.remove();
  const toast = document.createElement("div");
  toast.className = `ui-toast ${kind}`;
  const text = document.createElement("span");
  text.setAttribute("role", kind === "error" ? "alert" : "status");
  text.textContent = message;
  toast.append(text);
  if (action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "toast-action";
    button.textContent = actionLabel;
    button.addEventListener("click", () => {
      action();
      remove();
    });
    toast.append(button);
  }
  const dismiss = document.createElement("button");
  dismiss.type = "button";
  dismiss.className = "toast-dismiss";
  dismiss.setAttribute("aria-label", "알림 닫기");
  dismiss.textContent = "×";
  dismiss.addEventListener("click", remove);
  toast.append(dismiss);
  stack.append(toast);
  let timer;
  function remove() {
    clearTimeout(timer);
    if (toast.contains(document.activeElement))
      document.querySelector(".component-body button")?.focus();
    toast.remove();
  }
  function start() {
    clearTimeout(timer);
    timer = setTimeout(remove, action ? 10000 : 4000);
  }
  toast.addEventListener("mouseenter", () => clearTimeout(timer));
  toast.addEventListener("focusin", () => clearTimeout(timer));
  toast.addEventListener("mouseleave", start);
  toast.addEventListener("focusout", start);
  start();
  return remove;
}
