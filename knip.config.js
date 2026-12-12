import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const ignoredDirectories = new Set([
  ".git",
  ".legacy-review",
  "dist",
  "node_modules",
  "impeccable",
  "mengto-skills",
]);

async function htmlFiles(directory, excludedDirectories = ignoredDirectories) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!excludedDirectories.has(entry.name)) {
        files.push(...(await htmlFiles(path.join(directory, entry.name), excludedDirectories)));
      }
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(path.join(directory, entry.name));
    }
  }

  return files;
}

async function browserScriptEntries(directory, excludedDirectories = ignoredDirectories) {
  const htmlPaths = await htmlFiles(directory, excludedDirectories);
  const entries = new Set();

  for (const htmlPath of htmlPaths) {
    const source = await readFile(htmlPath, "utf8");
    // Module scripts are already found through Vite's HTML entries; listing them again only adds hints.
    for (const [tag, , src] of source.matchAll(
      /<script\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1[^>]*>/giu,
    )) {
      if (/\btype\s*=\s*["']module["']/iu.test(tag)) continue;
      if (/^(?:[a-z]+:)?\/\//iu.test(src) || src.startsWith("data:")) continue;
      const localPath = src.startsWith("/") ? src.slice(1) : src;
      const resolved = path.resolve(path.dirname(htmlPath), localPath);
      const relative = path.relative(directory, resolved);
      if (!relative.startsWith("..") && !path.isAbsolute(relative)) {
        entries.add(relative.split(path.sep).join("/"));
      }
    }
  }

  return [...entries];
}

const rootBrowserEntries = await browserScriptEntries(root);

export default {
  workspaces: {
    ".": {
      entry: [
        ...rootBrowserEntries,
        "tests/**/*.test.mjs",
        "catalog/tests/**/*.test.js",
        "catalog/scripts/*.mjs",
        "scripts/quality/*.mjs",
        "scripts/glossary/cli.mjs",
      ],
      project: [
        "**/*.{js,mjs,cjs}",
        "!impeccable/**",
        "!mengto-skills/**",
        "!design-library/data/**",
      ],
      ignoreUnresolved: ["/ui-components/js/canvas-renderer.js"],
    },
  },
};
