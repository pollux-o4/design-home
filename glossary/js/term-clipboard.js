import { outlineTerms } from "./term-outline.js";

// Copy formats an AI or a teammate can paste: name, English term, one-line meaning and the Patterns id to reuse.
// A term with choices lists them under it, so the reader sees which family the term belongs to and its siblings.
const line = (entry, english, translate) => {
  const head = english
    ? `- ${entry.term}: ${entry.en ?? entry.desc} [${entry.id}]`
    : `- ${entry.title} (${entry.term}): ${entry.desc} [${entry.id}]`;
  if (!entry.variants?.length) return head;
  const names = entry.variants.map((name) => (english ? translate(name) : name)).join(" · ");
  return `${head}\n  - ${names}`;
};

export function formatTerm(entry, english = false, translate = (text) => text) {
  return line(entry, english, translate).slice(2);
}

/** Markdown outline: category → group → term, in category order; O(n). */
export function formatTermList(entries, categories, english = false, translate = (text) => text) {
  const name = (text) => (english ? translate(text) : text);
  return outlineTerms(entries, categories)
    .map((category) =>
      [
        `## ${name(category.title)} (${category.groups.reduce((sum, group) => sum + group.entries.length, 0)})`,
        ...category.groups.map((group) =>
          [
            ...(group.title ? [`### ${name(group.title)}`] : []),
            ...group.entries.map((entry) => line(entry, english, translate)),
          ].join("\n"),
        ),
      ].join("\n\n"),
    )
    .join("\n\n");
}
