import { readFile, realpath } from "node:fs/promises";
import { dirname, extname, resolve, relative, isAbsolute, sep } from "node:path";

const MAX_TEXT = 24000;
const REMOTE = /^(https?:)?\/\//;
const links = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

// Strategy per source type: role, excerpt budget and how local dependencies are discovered.
const SOURCE_TYPES = {
  ".html": {
    role: "markup",
    excerpt: 3000,
    dependencies: (text) => links(text, /(?:src|href)="([^"]+\.(?:js|css)(?:\?[^" ]*)?)"/g),
  },
  ".css": {
    role: "styles",
    excerpt: 1000,
    dependencies: (text) => links(text, /@import\s+url\(["']([^"']+)["']\)/g),
  },
};
const SCRIPT_TYPE = { role: "interaction", excerpt: 1000, dependencies: () => [] };
const sourceType = (path) => SOURCE_TYPES[extname(path)] ?? SCRIPT_TYPE;

const INTERACTION_SIGNALS = [
  [/class="[^"]*(?:theme-btn|version-btn)/, "테마 변형 전환"],
  [/toggleAccordion/, "탐색 아코디언 펼침·접힘"],
  [/openModal/, "프로젝트 생성 모달"],
  [/draggable="true"/, "위젯 드래그 정렬"],
  [/tooltip/, "차트 툴팁"],
  [/<form/, "입력 폼"],
];

const ADOPTION = Object.freeze([
  "원본 HTML을 시작점으로 선택",
  "styles.css의 @import 순서와 script 순서 유지",
  "상대 경로에 연결된 assets와 shared 의존성 함께 가져오기",
  "콘텐츠 교체 후 반응형·키보드·대비·모션 검증",
]);

const outside = (path) => path === ".." || path.startsWith(`..${sep}`) || isAbsolute(path);

// Depth-first walk over local dependencies; each file is read once, O(F + total bytes).
async function collectSources(root, entry) {
  const visited = new Set(),
    remote = new Set(),
    sourceFiles = [],
    texts = new Map();
  let remaining = MAX_TEXT;
  async function visit(path) {
    if (REMOTE.test(path)) {
      remote.add(path);
      return;
    }
    const fullPath = resolve(root, path),
      localPath = relative(root, fullPath);
    if (localPath.startsWith("..") || visited.has(localPath)) return;
    if (outside(relative(root, await realpath(fullPath))))
      throw new Error("원본 파일은 sourceRoot 내부에 있어야 합니다.");
    visited.add(localPath);
    const text = await readFile(fullPath, "utf8"),
      type = sourceType(localPath);
    texts.set(localPath, text);
    const excerpt = text.slice(0, Math.min(remaining, type.excerpt));
    remaining -= excerpt.length;
    sourceFiles.push({
      path: localPath,
      absolutePath: fullPath,
      role: type.role,
      text: excerpt,
      truncated: excerpt.length < text.length,
    });
    for (const dependency of type.dependencies(text))
      await visit(
        REMOTE.test(dependency)
          ? dependency
          : relative(root, resolve(dirname(fullPath), dependency)),
      );
    for (const url of links(text, /(?:src|href)="(https?:\/\/[^" ]+)"/g)) remote.add(url);
  }
  await visit(entry);
  return {
    visited,
    remote,
    sourceFiles,
    remaining,
    entryText: texts.get(relative(root, resolve(root, entry))),
  };
}

export async function getDesignContext(design, { sourceRoot } = {}) {
  if (!sourceRoot) throw new Error("원본 프로젝트 sourceRoot 설정 필요");
  const root = await realpath(resolve(sourceRoot));
  const { visited, remote, sourceFiles, remaining, entryText } = await collectSources(
    root,
    design.sourcePath,
  );
  const detected = INTERACTION_SIGNALS.filter(([pattern]) => pattern.test(entryText)).map(
    ([, label]) => label,
  );
  return {
    schemaVersion: 1,
    status: "context",
    ...design,
    interactions: [...new Set([...design.interactions, ...detected])],
    sourceFiles,
    dependencies: { local: [...visited], remote: [...remote] },
    budget: {
      maxCharacters: MAX_TEXT,
      emittedCharacters: MAX_TEXT - remaining,
      truncated: sourceFiles.some((file) => file.truncated),
    },
    adoption: ADOPTION,
  };
}
