const ID_REF_ATTRS = [
  "for",
  "aria-controls",
  "aria-labelledby",
  "aria-describedby",
  "aria-owns",
  "aria-activedescendant",
  "list",
];

/** Rewrite element IDs and IDREF attributes inside a container so multiple instances don't collide. */
export function rewriteIds(container, suffix) {
  const idMap = new Map();
  for (const node of container.querySelectorAll("[id]")) {
    const oldId = node.id;
    if (!oldId) continue;
    const nextId = `${oldId}${suffix}`;
    idMap.set(oldId, nextId);
    node.id = nextId;
  }
  if (!idMap.size) return;
  const selector = ID_REF_ATTRS.map((attr) => `[${attr}]`).join(",");
  for (const node of container.querySelectorAll(selector)) {
    for (const attr of ID_REF_ATTRS) {
      const value = node.getAttribute(attr);
      if (!value) continue;
      const next = value
        .split(/\s+/)
        .map((token) => idMap.get(token) ?? token)
        .join(" ");
      if (next !== value) node.setAttribute(attr, next);
    }
  }
}
