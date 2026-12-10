(() => {
  function resolveElement(target) {
    if (!target) return null;
    if (typeof target === "string") {
      return document.getElementById(target) || document.querySelector(target);
    }
    return target;
  }

  function toggleAccordion(target, options = {}) {
    const {
      itemSelector = null,
      openClass = "open",
      exclusive = false,
      useParent = typeof target !== "string",
    } = options;

    const el = resolveElement(target);
    const item = useParent && el ? el.parentElement : el;
    if (!item) return;

    const isOpen = item.classList.contains(openClass);

    if (exclusive && itemSelector) {
      document.querySelectorAll(itemSelector).forEach((node) => {
        if (node !== item) node.classList.remove(openClass);
      });
    }

    item.classList.toggle(openClass, !isOpen);
  }

  function toggleDropdown(target, options = {}) {
    const { dropdownSelector = ".dropdown", openClass = "open", closeAll = null } = options;

    const dropdown = resolveElement(target);
    if (!dropdown) return;

    const isOpen = dropdown.classList.contains(openClass);

    if (typeof closeAll === "function") {
      closeAll();
    } else {
      closeDropdowns(dropdownSelector, openClass);
    }

    if (!isOpen) {
      dropdown.classList.add(openClass);
    }
  }

  function switchDataTab(btn, options = {}) {
    const {
      tabSelector = ".tab-btn",
      activeClass = "active",
      containerSelector = null,
      loadingClass = "is-loading",
      delayMs = 400,
      onSwitch = null,
      onComplete = null,
    } = options;

    document.querySelectorAll(tabSelector).forEach((node) => {
      node.classList.remove(activeClass);
    });
    if (btn) {
      btn.classList.add(activeClass);
    }

    if (typeof onSwitch === "function") {
      onSwitch(btn);
    }

    if (containerSelector) {
      const container = resolveElement(containerSelector);
      if (container) {
        container.classList.add(loadingClass);
        setTimeout(() => {
          container.classList.remove(loadingClass);
          if (typeof onComplete === "function") {
            onComplete();
          }
        }, delayMs);
        return;
      }
    }

    if (typeof onComplete === "function") {
      onComplete();
    }
  }

  function showToast(message, options = {}) {
    const {
      toastSelector = null,
      containerSelector = null,
      toastClass = "toast",
      showClass = "show",
      html = false,
      showDelayMs = 0,
      durationMs = 3000,
      fadeDurationMs = 300,
      fadeStyle = false,
    } = options;

    if (toastSelector) {
      const toast = resolveElement(toastSelector);
      if (!toast) return;
      if (html) {
        toast.innerHTML = message;
      } else {
        toast.textContent = message;
      }
      toast.classList.add(showClass);
      setTimeout(() => {
        toast.classList.remove(showClass);
      }, durationMs);
      return;
    }

    const container = resolveElement(containerSelector);
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = toastClass;
    if (html) {
      toast.innerHTML = message;
    } else {
      toast.textContent = message;
    }
    container.appendChild(toast);

    if (showDelayMs > 0) {
      setTimeout(() => {
        toast.classList.add(showClass);
      }, showDelayMs);
    }

    setTimeout(() => {
      if (fadeStyle) {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
      } else if (showClass) {
        toast.classList.remove(showClass);
      }
      setTimeout(() => toast.remove(), fadeDurationMs);
    }, durationMs);
  }

  // Returns the item the dragged one should go before the pointer.
  // axis "y" orders a column, "x" a single row, "grid" a wrapping grid in reading order.
  function isBefore(box, x, y, axis) {
    if (axis === "y") return y < box.top + box.height / 2;
    if (axis === "x") return x < box.left + box.width / 2;
    return y < box.top || (y <= box.bottom && x < box.left + box.width / 2);
  }

  function dragAfter(container, point, options = {}) {
    const { itemSelector = ".kpi-card", draggingClass = "dragging", axis = "grid" } = options;
    const items = container.querySelectorAll(`${itemSelector}:not(.${draggingClass})`);
    return (
      Array.from(items).find((item) =>
        isBefore(item.getBoundingClientRect(), point.x, point.y, axis),
      ) ?? null
    );
  }

  function initDragAndDrop(options = {}) {
    const {
      containerSelector,
      itemSelector,
      draggingClass = "dragging",
      dragOverClass = "drag-over",
      mode = "reorder",
      axis = "y",
      onDrop = null,
    } = options;

    const container = resolveElement(containerSelector);
    if (!container) return;

    let draggedItem = null;

    container.addEventListener("dragstart", (e) => {
      const item = e.target.closest(itemSelector);
      if (!item || !container.contains(item)) return;
      draggedItem = item;
      item.classList.add(draggingClass);
    });

    container.addEventListener("dragend", (e) => {
      const item = e.target.closest(itemSelector);
      if (item) {
        item.classList.remove(draggingClass);
      }
      container.querySelectorAll(itemSelector).forEach((node) => {
        node.classList.remove(draggingClass, dragOverClass);
      });
      draggedItem = null;
    });

    container.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (!draggedItem) return;

      if (mode === "swap") {
        const target = e.target.closest(itemSelector);
        container.querySelectorAll(itemSelector).forEach((node) => {
          node.classList.remove(dragOverClass);
        });
        if (target && target !== draggedItem) {
          target.classList.add(dragOverClass);
        }
        return;
      }

      const afterElement = dragAfter(
        container,
        { x: e.clientX, y: e.clientY },
        {
          itemSelector,
          draggingClass,
          axis,
        },
      );
      if (afterElement == null) {
        container.appendChild(draggedItem);
      } else {
        container.insertBefore(draggedItem, afterElement);
      }
    });

    container.addEventListener("drop", (e) => {
      e.preventDefault();
      if (!draggedItem) return;
      if (mode === "swap") {
        const target = e.target.closest(itemSelector);
        if (target && target !== draggedItem && target.parentNode === container) {
          const allItems = Array.from(container.children);
          const draggedIdx = allItems.indexOf(draggedItem);
          const targetIdx = allItems.indexOf(target);
          if (draggedIdx < targetIdx) {
            container.insertBefore(draggedItem, target.nextSibling);
          } else {
            container.insertBefore(draggedItem, target);
          }
        }
      }
      if (typeof onDrop === "function") {
        onDrop(draggedItem);
      }
    });
  }

  function openModal(target, options = {}) {
    const { activeClass = "active", onOpen = null } = options;
    const modal = resolveElement(target);
    if (!modal) return;
    modal.classList.add(activeClass);
    if (typeof onOpen === "function") {
      onOpen(modal);
    }
  }

  function closeModal(target, options = {}) {
    const { activeClass = "active", onClose = null } = options;
    const modal = resolveElement(target);
    if (!modal) return;
    modal.classList.remove(activeClass);
    if (typeof onClose === "function") {
      onClose(modal);
    }
  }

  function closeModalOnBackdrop(event, target, options = {}) {
    const modal = resolveElement(target);
    if (modal && event.target === modal) {
      closeModal(modal, options);
    }
  }

  function closeDropdowns(selector = ".dropdown", openClass = "open") {
    document.querySelectorAll(selector).forEach((node) => {
      node.classList.remove(openClass);
    });
  }

  // Binds the page's global openModal()/closeModal() handlers to one modal element.
  function installModal(target, activeClass) {
    window.openModal = () => openModal(target, { activeClass });
    window.closeModal = () => closeModal(target, { activeClass });
  }

  window.dhDashboard = {
    closeDropdowns,
    installModal,
    dragAfter,
    toggleAccordion,
    toggleDropdown,
    switchDataTab,
    showToast,
    initDragAndDrop,
    openModal,
    closeModal,
    closeModalOnBackdrop,
  };
})();
