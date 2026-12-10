import { TAGS, resolveTagIds } from "./tags.js";
import { categoryOf } from "./categories.js";

const stopWords = new Set([
  "화면",
  "페이지",
  "스타일",
  "디자인",
  "원해",
  "만들",
  "있는",
  "만들려고",
]);
const SCORE = { usage: 3, "curated-intent": 1, name: 1 };

// Query is parsed once; per-term tag resolution is shared by every candidate.
function parseQuery(intent) {
  const normalized = intent.normalize("NFKC").toLowerCase().trim();
  const terms = [
    ...new Set(
      normalized
        .split(/[^\p{L}\p{N}-]+/u)
        .filter((term) => term.length > 1 && !stopWords.has(term)),
    ),
  ];
  return { normalized, terms: terms.map((term) => ({ term, tagIds: resolveTagIds(term) })) };
}

// Search fields depend only on the immutable document; compute them once per document.
const searchFields = new WeakMap();
function fieldsOf(item) {
  let fields = searchFields.get(item);
  if (!fields) {
    fields = {
      usage: [
        ...(item.keywords ?? []),
        ...(item.useCases ?? []),
        item.category,
        ...(categoryOf(item.category)?.aliases ?? []),
        ...(item.tags ?? []).filter((tag) => !TAGS[tag]),
      ]
        .filter(Boolean)
        .map((word) => ({ word, lower: word.toLowerCase() })),
      name: `${item.id} ${item.title}`.toLowerCase(),
      tags: new Set(item.tags ?? []),
    };
    searchFields.set(item, fields);
  }
  return fields;
}

function reasonsFor(item, { normalized, terms }, matched) {
  const fields = fieldsOf(item),
    reasons = [];
  for (const { word, lower } of fields.usage)
    if (normalized.includes(lower)) {
      const term = terms.find(({ term }) => term.includes(lower))?.term ?? word;
      reasons.push({ term, matched: word, basis: "usage", tagId: null, group: null });
      matched.add(term);
    }
  for (const { term, tagIds } of terms) {
    const tag = tagIds.find((id) => fields.tags.has(id));
    if (tag) {
      reasons.push({
        term,
        matched: TAGS[tag].label,
        basis: "curated-intent",
        tagId: tag,
        group: TAGS[tag].group,
      });
      matched.add(term);
    }
    if (fields.name.includes(term)) {
      reasons.push({ term, matched: item.title, basis: "name", tagId: null, group: null });
      matched.add(term);
    }
  }
  return [
    ...new Map(
      reasons.map((reason) => [reason.tagId ?? `${reason.basis}:${reason.matched}`, reason]),
    ).values(),
  ];
}

// O(N·(K+T)) for N candidates, K usage words and T query terms; sorting adds O(R log R).
export function rankReferences(intent, candidates, selectedTags = []) {
  const query = parseQuery(intent),
    matched = new Set(),
    results = [];
  for (const item of candidates) {
    // Every candidate contributes matched terms, so unmatchedTerms ignores tag filters.
    const reasons = reasonsFor(item, query, matched);
    const score = reasons.reduce((sum, reason) => sum + SCORE[reason.basis], 0);
    const tags = fieldsOf(item).tags;
    if (
      (!query.normalized || score > 0) &&
      selectedTags.every((tag) => tags.has(tag) || item.category === tag)
    )
      results.push({ ...item, reasons, score });
  }
  results.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return {
    results,
    unmatchedTerms: query.terms.map(({ term }) => term).filter((term) => !matched.has(term)),
  };
}
