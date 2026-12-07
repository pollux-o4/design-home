const pad = (number) => String(number).padStart(2, "0");

function card({ page, preview, moods, title, description, number }) {
  const link = document.createElement("a");
  link.href = `${page}.html`;
  link.className = "card";
  link.dataset.moods = moods.join(" ");
  link.innerHTML = `
    <div class="card-art">
      <img src="../design-library/previews/${preview}.png" alt="" width="640" height="450" loading="lazy" />
    </div>
    <div>
      <div class="card-num">Trend ${pad(number)}</div>
      <h2 class="card-title"></h2>
      <p class="card-desc" data-i18n="trend_card_${number}"></p>
    </div>
    <div class="card-footer">
      <span data-i18n="trend_card_explore">스타일 탐색</span>
      <div class="card-arrow" aria-hidden="true">→</div>
    </div>`;
  link.querySelector(".card-title").textContent = title;
  link.querySelector(".card-desc").textContent = description;
  return link;
}

export function renderCollection(grid, styles) {
  grid.replaceChildren(...styles.map(card));
}

export function labelSpotlight(carousel, styles) {
  const numbers = new Map(styles.map(({ page, number }) => [`${page}.html`, number]));
  for (const slide of carousel.querySelectorAll("[data-slide]")) {
    const eyebrow = slide.querySelector("[data-spotlight-label]");
    const number = numbers.get(slide.getAttribute("href"));
    if (!eyebrow || number === undefined)
      throw new Error(`Spotlight slide is not registered: ${slide.getAttribute("href")}`);
    eyebrow.textContent = `STYLE SPOTLIGHT · ${pad(number)} / ${pad(styles.length)}`;
  }
}
