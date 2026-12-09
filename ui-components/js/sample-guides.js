/* Decorator: cards keep their own markup; documented samples gain an application guide link.
   Only nodes added after the first pass are scanned, so cost follows what is rendered. */
export function decorateSampleGuides(container, guides) {
  function decorate(root) {
    for (const reference of root.querySelectorAll(".component-reference[data-comp-id]")) {
      if (reference.previousElementSibling?.matches(".component-guide")) continue;
      const guide = guides.find("component", reference.dataset.compId);
      if (!guide) continue;
      const link = document.createElement("a");
      link.className = "component-guide";
      link.href = guide.href;
      link.textContent = "적용 가이드";
      link.setAttribute("aria-label", `${guide.design.title} 적용 가이드`);
      reference.before(link);
    }
  }
  decorate(container);
  const observer = new MutationObserver((records) => {
    for (const record of records)
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) decorate(node);
  });
  observer.observe(container, { childList: true, subtree: true });
  return () => observer.disconnect();
}
