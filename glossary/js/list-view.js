import { matchesTerm, outlineTerms } from "./term-outline.js";

/** The sample's choices under a term, so its family is visible at a glance; null for single-form terms. */
function variantList(entry, el, className) {
  if (!entry.variants?.length) return null;
  const list = el("ul", className);
  list.setAttribute("aria-label", "하위 방식");
  for (const name of entry.variants) list.append(el("li", "", name));
  return list;
}
function groupRow(group, context) {
  const row = context.el("tr", "term-group-row");
  const cell = context.el("th", "term-group", group.title);
  cell.scope = "colgroup";
  cell.colSpan = 3;
  cell.id = `group-${group.id}`;
  row.append(cell);
  return row;
}
function table(groups, context) {
  const table = context.el("table", "terms-table");
  const caption = context.el("caption", "sr-only", "용어, 뜻, 시각적 예시와 체험");
  const head = context.el("thead");
  const labels = context.el("tr");
  ["용어", "한 줄 뜻", "예시"].forEach((title) => {
    const cell = context.el("th", "", title);
    cell.scope = "col";
    labels.append(cell);
  });
  head.append(labels);
  const body = context.el("tbody");
  for (const group of groups) {
    if (group.title) body.append(groupRow(group, context));
    for (const entry of group.entries) body.append(...termRows(entry, context));
  }
  table.append(caption, head, body);
  return table;
}
function termRows(entry, context) {
  const row = context.el("tr", "term-row");
  row.dataset.term = entry.id;
  const name = context.el("th", "term-name");
  name.scope = "row";
  const title = context.link(
    entry.title,
    { ...context.state, category: entry.category, id: entry.id, example: "" },
    "term-link",
  );
  const english = context.el("span", "term-english", entry.term);
  english.lang = "en";
  const copyButton = context.button("복사", "copy-term", () => context.onCopy(entry, copyButton));
  copyButton.setAttribute("aria-label", `${entry.title} 복사`);
  name.append(title, english, copyButton);
  const definition = context.el("td", "term-definition", entry.desc);
  const variants = variantList(entry, context.el, "term-variants");
  if (variants) definition.append(variants);
  const preview = context.el("td", "term-preview");
  const trigger = context.button("", "try-button", () => context.onExpand(entry, row, trigger));
  trigger.dataset.expand = entry.id;
  trigger.setAttribute("aria-label", `${entry.title} 예시 체험`);
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", `example-${entry.id}`);
  trigger.append(context.visual(entry.visual), context.el("span", "try-label", "체험"));
  preview.append(trigger);
  row.append(name, definition, preview);
  const extra = context.el("tr", "expanded-row");
  extra.id = `example-${entry.id}`;
  extra.hidden = true;
  const extraCell = context.el("td");
  extraCell.colSpan = 3;
  extra.append(extraCell);
  return [row, extra];
}
export function renderGlossaryList(context) {
  const { state, entries, categories, search, container, status, el, button } = context;
  const query = state.query.trim();
  const filtered = entries.filter((entry) => matchesTerm(entry, query));
  search.value = state.query;
  document.querySelector("#clear-search").hidden = !state.query;
  document.querySelector("#term-count").textContent = filtered.length;
  document.querySelector("#empty-state").hidden = filtered.length !== 0;
  container.replaceChildren();
  for (const category of outlineTerms(filtered, categories)) {
    const count = category.groups.reduce((sum, group) => sum + group.entries.length, 0);
    const section = el("section", `term-category category-${category.id}`);
    const heading = el("h2");
    const isOpen = state.category === category.id || Boolean(query);
    const toggle = button("", "category-toggle", () => {
      // Search reveals matching categories; choosing a category exits search into that list.
      context.navigate({
        category: state.category === category.id && !query ? "" : category.id,
        query: "",
      });
    });
    toggle.id = `category-${category.id}`;
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-controls", `panel-${category.id}`);
    const copy = el("span", "category-copy");
    copy.append(
      el("span", "category-title", category.title),
      el("span", "category-subtitle", category.subtitle),
    );
    toggle.append(
      el("span", "category-mark", category.mark),
      copy,
      el("span", "category-count", String(count)),
      el("span", "category-chevron", isOpen ? "−" : "+"),
    );
    heading.append(toggle);
    const panel = el("div", "category-panel");
    panel.id = `panel-${category.id}`;
    panel.hidden = !isOpen;
    if (isOpen) panel.append(table(category.groups, context));
    section.append(heading, panel);
    container.append(section);
  }
  status.textContent = state.invalid
    ? "찾을 수 없는 용어 주소입니다. 용어집에서 다시 선택하세요."
    : `용어 ${filtered.length}개`;
  if (state.invalid) {
    const notice = el(
      "p",
      "route-notice",
      "이 주소의 용어를 찾을 수 없어요. 아래에서 다시 찾아보세요.",
    );
    container.prepend(notice);
  }
  return filtered;
}
