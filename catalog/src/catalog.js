import { isAbsolute } from "node:path";
import { validateTags, tagDetails } from "./tags.js";
import { isCategory, categoryOf } from "./categories.js";

const textList = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");
const text = (value) => typeof value === "string" && value.trim().length > 0;
const viewportSize = (value) => Number.isInteger(value) && value >= 200 && value <= 3000;

// Specification table: each metadata rule lives once, in declaration order, with its message.
const RULES = [
  [
    (data) => data?.schemaVersion === 1 && /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(data.id ?? ""),
    "schemaVersion 1과 유효한 ID 필요",
  ],
  ...["title", "summary", "sourcePath", "previewPath"].map((key) => [
    (data) => text(data[key]),
    `${key} 필요`,
  ]),
  [
    ({ sourcePath }) =>
      !isAbsolute(sourcePath) &&
      !sourcePath.includes("\\") &&
      !sourcePath.split("/").includes(".."),
    "sourcePath는 프로젝트 내부 상대 경로 필요",
  ],
  [
    ({ previewPath }) =>
      previewPath.startsWith("/") &&
      !previewPath.startsWith("//") &&
      !/[\\\u0000- ]/u.test(previewPath),
    "previewPath는 같은 서버의 경로 필요",
  ],
  ...["structure", "interactions", "constraints"].map((key) => [
    (data) => textList(data[key]),
    `${key} 문자열 목록 필요`,
  ]),
  [
    ({ viewport }) => viewportSize(viewport?.width) && viewportSize(viewport?.height),
    "viewport 정수 200~3000 필요",
  ],
  ...["keywords", "useCases", "sources"].map((key) => [
    (data) => data[key] === undefined || textList(data[key]),
    `${key} 문자열 목록 필요`,
  ]),
  [
    ({ kind, category }) => kind !== "component" || isCategory(category),
    "component는 정의된 category 필요",
  ],
  [
    ({ capture }) =>
      capture === undefined ||
      (text(capture?.selector) && typeof capture.parts === "object" && capture.parts !== null),
    "capture selector와 parts 필요",
  ],
];

export function parseDesignDocument(source, documentPath = "<document>") {
  const match = /^```json\r?\n([\s\S]*?)\r?\n```(?:\r?\n|$)/.exec(source);
  if (!match) throw new Error(`${documentPath}: 첫 JSON 블록에 디자인 메타데이터 필요`);
  let data;
  try {
    data = JSON.parse(match[1]);
  } catch {
    throw new Error(`${documentPath}: 잘못된 JSON 메타데이터`);
  }
  for (const [valid, message] of RULES)
    if (!valid(data)) throw new Error(`${documentPath}: ${message}`);
  const tags = validateTags(data.tags),
    details = tagDetails(tags);
  return {
    ...data,
    kind: data.kind === "page" || !data.kind ? "trend" : data.kind,
    tags,
    tagDetails: details,
    categoryLabel: categoryOf(data.category)?.label ?? null,
    intent: details.map((tag) => tag.label),
    documentation: source.slice(match[0].length).trim(),
    documentPath,
  };
}
