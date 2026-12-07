const pad = (number) => String(number).padStart(2, "0");

function card({ id, moods, title, description, number }) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = id;
  card.dataset.moods = moods.join(" ");
  card.innerHTML = `
    <div class="card-art">
      <img src="../design-library/previews/${id}.png" alt="" width="640" height="450" loading="lazy" />
    </div>
    <div>
      <div class="card-num">Trend ${pad(number)}</div>
      <h2 class="card-title"><a class="card-link" href="${id}.html"></a></h2>
      <p class="card-desc" data-i18n="trend_card_${id}"></p>
    </div>
    <div class="card-footer">
      <span data-i18n="trend_card_explore">스타일 탐색</span>
      <div class="card-arrow" aria-hidden="true">→</div>
    </div>`;
  card.querySelector(".card-link").textContent = title;
  card.querySelector(".card-desc").textContent = description;
  return card;
}

// Decorator: a documented trend gains a guide link and its intent tags join the search text.
export function attachGuides(grid, guides) {
  for (const card of grid.querySelectorAll(".card")) {
    const guide = guides.find("trend", card.dataset.id);
    if (!guide) continue;
    const link = document.createElement("a");
    link.className = "card-guide";
    link.href = guide.href;
    link.dataset.i18n = "trend_card_guide";
    link.textContent = "적용 가이드";
    card.querySelector(".card-footer").append(link);
    card.dataset.keywords = guide.design.tagDetails
      .flatMap((tag) => [tag.label, ...tag.aliases])
      .join(" ");
  }
}

export function renderCollection(grid, styles) {
  grid.replaceChildren(...styles.map(card));
}

export function labelSpotlight(carousel, styles) {
  const numbers = new Map(styles.map(({ id, number }) => [`${id}.html`, number]));
  for (const slide of carousel.querySelectorAll("[data-slide]")) {
    const eyebrow = slide.querySelector("[data-spotlight-label]");
    const number = numbers.get(slide.getAttribute("href"));
    if (!eyebrow || number === undefined)
      throw new Error(`Spotlight slide is not registered: ${slide.getAttribute("href")}`);
    eyebrow.textContent = `STYLE SPOTLIGHT · ${pad(number)} / ${pad(styles.length)}`;
  }
}
