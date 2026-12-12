// Top-down view shared by the page, the copied Markdown and the CLI: category → group → term.

/** Text a query is matched against: names in both languages, meaning, choices and other names. */
const haystack = (entry) =>
  [
    entry.id,
    entry.title,
    entry.term,
    entry.desc,
    entry.en,
    ...(entry.variants ?? []),
    ...(entry.aliases ?? []),
  ]
    .join(" ")
    .toLocaleLowerCase();

/** Case-insensitive substring match; an empty query matches everything. */
export function matchesTerm(entry, query) {
  const needle = query.trim().toLocaleLowerCase();
  return !needle || haystack(entry).includes(needle);
}

/** Categories in their order, each with its groups in first-seen order; O(n), one pass. */
export function outlineTerms(entries, categories) {
  const byCategory = new Map(categories.map((category) => [category.id, new Map()]));
  for (const entry of entries) {
    const groups = byCategory.get(entry.category);
    if (!groups) throw new Error(`Unknown glossary category: ${entry.category} (${entry.id})`);
    const key = entry.group?.id ?? "";
    if (!groups.has(key)) groups.set(key, { ...entry.group, id: key, entries: [] });
    groups.get(key).entries.push(entry);
  }
  return categories
    .map((category) => ({ ...category, groups: [...byCategory.get(category.id).values()] }))
    .filter((category) => category.groups.length);
}
