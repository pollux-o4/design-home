import { element } from "./dom.js";
import { icon } from "../../shared/js/icons.js";
import { kindOf } from "../src/kinds.js";
import { groupByCategory } from "../src/categories.js";

function thumbnail(design, previewUrl) {
  const image = element("img", null, "design-thumbnail");
  image.src = previewUrl(`/design-library/previews/${encodeURIComponent(design.id)}.png`);
  image.alt = `${design.title} 미리보기`;
  image.loading = "lazy";
  image.decoding = "async";
  image.width = 640;
  image.height = 400;
  return image;
}

// Browsing groups by category; a search keeps relevance order in one flat list.
export function renderResults(result, { select, reset, previewUrl, grouped }) {
  document.querySelector("#count").textContent = `${result.results.length}개`;
  document.querySelector("#notice").textContent = result.unmatchedTerms?.length
    ? `다른 표현으로도 검색해보세요: ${result.unmatchedTerms.join(", ")}`
    : "";
  const list = document.querySelector("#results");
  list.replaceChildren();
  if (!result.results.length) {
    const empty = element("div", null, "empty-state");
    empty.append(
      element("strong", "일치하는 디자인이 없습니다."),
      element("p", "다른 용도나 분위기로 검색해보세요."),
    );
    const clear = element("button", "전체 디자인 보기");
    clear.type = "button";
    clear.addEventListener("click", reset);
    empty.append(clear);
    list.append(empty);
  }
  for (const { category, items } of grouped
    ? groupByCategory(result.results)
    : [{ category: null, items: result.results }]) {
    if (category) {
      const heading = element("h3", category.label, "result-group");
      heading.dataset.category = category.id;
      list.append(heading);
    }
    for (const design of items) list.append(designCard(design, select, previewUrl));
  }
}

function designCard(design, select, previewUrl) {
  const card = element("button", null, "design-card");
  card.type = "button";
  card.dataset.id = design.id;
  card.append(
    thumbnail(design, previewUrl),
    element("span", kindOf(design.kind).label, "card-label"),
    element("strong", design.title),
    element("p", design.summary),
    element("span", null, "card-action"),
  );
  card.querySelector(".card-action").append(icon("chevron"));
  const reasons = design.reasons?.map((reason) =>
    typeof reason === "string" ? reason : `${reason.term} → ${reason.matched}`,
  );
  if (reasons?.length) card.title = reasons.join(" · ");
  const tags = element("div", null, "tags");
  for (const tag of (design.tagDetails ?? []).slice(0, 2)) {
    const badge = element("span", tag.label);
    badge.title = `${tag.groupLabel} · ${tag.id}`;
    tags.append(badge);
  }
  card.append(tags);
  card.addEventListener("click", () => select(design.id));
  return card;
}
