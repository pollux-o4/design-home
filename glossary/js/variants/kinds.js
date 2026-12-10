import { rewriteIds } from "./scoped-ids.js";

const text = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

function mountSample(definition, container, mount) {
  return definition.mount
    ? definition.mount(container.firstElementChild)
    : mount(container.firstElementChild, definition.behavior);
}

// English name under the Korean one, as the term list shows it; the English view hides it (glossary.css).
function englishName(name, english, decorative = false) {
  const node = document.createElement("span");
  node.className = "variant-english";
  node.lang = "en";
  node.textContent = english(name);
  // Inside a button the English stays visual so the accessible name keeps one language.
  if (decorative) node.setAttribute("aria-hidden", "true");
  return node;
}

function mountSingleSample(stage, definition, mount) {
  const sample = document.createElement("div");
  sample.className = "example-content";
  sample.innerHTML = definition.render();
  stage.append(sample);
  const dispose = mountSample(definition, sample, mount);
  return { sample, dispose };
}

const mode = {
  id: "mode",
  names(html) {
    const group = /data-mode-switch[^>]*>([\s\S]*?)<\/div>/.exec(html);
    return group
      ? [...group[1].matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => m[1])
      : [];
  },
  mount({ stage, definition, names, english, mount }) {
    const grid = document.createElement("div");
    grid.className = "variant-grid";
    const cells = [];
    const disposes = [];

    names.forEach((name, index) => {
      const cell = document.createElement("div");
      cell.className = "variant-cell";
      cell.dataset.plays = "0";

      const label = document.createElement("div");
      label.className = "variant-name";
      label.textContent = name;
      const caption = document.createElement("div");
      caption.className = "variant-caption";
      caption.append(label, englishName(name, english));

      const host = document.createElement("div");
      host.className = "variant-sample";
      host.innerHTML = definition.render();

      cell.append(caption, host);
      grid.append(cell);

      const dispose = mountSample(definition, host, mount);
      rewriteIds(host, `--v${index}`);
      disposes.push(dispose);

      // Select by name, the same key the names were read by, so de-duplicated names never shift a cell.
      const buttons = [...host.querySelectorAll("[data-mode-switch] button")];
      buttons.find((button) => text(button.innerHTML) === name)?.click();
      // Choosing the cell's own variant is setup, not a learner action: drop the "switched mode" notice it leaves.
      for (const status of host.querySelectorAll("[data-status]")) status.textContent = "";
      // The label names the variant; the switch stays out of reach and out of the tree.
      for (const group of host.querySelectorAll("[data-mode-switch]")) group.inert = true;
      cells.push(cell);
    });

    stage.append(grid);
    return {
      cells,
      dispose: () => disposes.forEach((fn) => fn?.()),
    };
  },
};

const effects = {
  id: "effects",
  names(html) {
    return [...html.matchAll(/data-pe-effect="[^"]*"[\s\S]*?<strong>([\s\S]*?)<\/strong>/g)].map(
      (m) => m[1],
    );
  },
  mount({ stage, definition, mount }) {
    const { sample, dispose } = mountSingleSample(stage, definition, mount);
    const cards = [...sample.querySelectorAll("[data-pe-effect]")];
    cards.forEach((card) => {
      card.classList.add("variant-cell");
      card.dataset.plays = "0";
      card.querySelector("strong")?.classList.add("variant-name");
    });
    return { cells: cards, dispose: () => dispose?.() };
  },
};

const icons = {
  id: "icons",
  names(html) {
    return [
      ...html.matchAll(/data-icon-toggle="[^"]*"[\s\S]*?<span>([^<]*)<\/span><\/button>/g),
    ].map((m) => m[1]);
  },
  mount({ stage, definition, english, mount }) {
    const { sample, dispose } = mountSingleSample(stage, definition, mount);
    const tiles = [...sample.querySelectorAll("[data-icon-toggle]")];
    tiles.forEach((tile) => {
      tile.classList.add("variant-cell");
      tile.dataset.plays = "0";
      const spans = tile.querySelectorAll("span");
      const name = spans[spans.length - 1];
      name?.classList.add("variant-name");
      name?.after(englishName(name.textContent.trim(), english, true));
    });
    return { cells: tiles, dispose: () => dispose?.() };
  },
};

const kindList = [mode, effects, icons];
export const kinds = Object.fromEntries(kindList.map((k) => [k.id, k]));

/** Classify a sample's markup into its variant kind and unique variant names, or null. */
export function classify(html) {
  for (const kind of kindList) {
    const names = [...new Set(kind.names(html).map(text).filter(Boolean))];
    if (names.length > 1) return { kind: kind.id, names };
  }
  return null;
}
