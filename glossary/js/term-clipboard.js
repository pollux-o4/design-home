// Copy formats an AI or a teammate can paste: name, English term, one-line meaning and the Patterns id to reuse.
const line = (entry, english) =>
  english
    ? `- ${entry.term}: ${entry.en ?? entry.desc} [${entry.id}]`
    : `- ${entry.title} (${entry.term}): ${entry.desc} [${entry.id}]`;

export function formatTerm(entry, english = false) {
  return line(entry, english).slice(2);
}

/** Markdown grouped by category, in category order; O(n) with one pass to group. */
export function formatTermList(entries, categories, english = false, translate = (text) => text) {
  const groups = Map.groupBy(entries, (entry) => entry.category);
  return categories
    .filter((category) => groups.has(category.id))
    .map((category) => {
      return [
        `## ${english ? translate(category.title) : category.title}`,
        ...groups.get(category.id).map((entry) => line(entry, english)),
      ].join("\n");
    })
    .join("\n\n");
}
