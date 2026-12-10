import { searchFacets } from "./facets.js";
import { validateTags } from "./tags.js";
import { rankReferences } from "./selection.js";
import { assertKind } from "./kinds.js";

// Pure search shared by the local HTTP server and the static browser adapter.
export function searchDocuments(documents, query = "", selectedTags = [], kind) {
  validateTags(selectedTags);
  assertKind(kind);
  const { results, unmatchedTerms } = rankReferences(
    query,
    kind ? documents.filter((item) => item.kind === kind) : documents,
    selectedTags,
  );
  return {
    schemaVersion: 1,
    status: "searched",
    query,
    method: "document-usage-and-tags",
    results,
    ...searchFacets(results, selectedTags),
    unmatchedTerms,
    notice: "문서의 용도·이름·태그를 근거로 검색. 추천 적합성·접근성 검증을 의미하지 않음.",
  };
}
