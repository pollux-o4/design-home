#!/usr/bin/env node
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { library, workspaceRoot } from "./home-library.js";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

function send(response, status, body, type = "application/json; charset=utf-8", headers = {}) {
  response.writeHead(status, { "Content-Type": type, ...headers });
  response.end(body);
}
const json = (response, value) =>
  send(response, 200, JSON.stringify(value), undefined, { "Cache-Control": "no-store" });

// Command table: one handler per API path; everything else is a static file.
const API = {
  "/api/search": (url) =>
    library.search(
      url.searchParams.get("q") ?? "",
      url.searchParams.getAll("tag"),
      url.searchParams.get("kind"),
    ),
  "/api/context": (url) => library.context(url.searchParams.get("id") ?? ""),
};

async function serveFile(base, path, response) {
  if (path === "/design-library") {
    response.writeHead(302, { Location: "/design-library/" });
    response.end();
    return;
  }
  const file = resolve(base, path.endsWith("/") ? `.${path}index.html` : `.${path}`);
  if (!file.startsWith(base + sep)) return send(response, 403, "");
  let data = await readFile(file);
  // The same page runs from exported JSON when static; this server switches it to live search.
  if (file === resolve(base, "design-library/index.html"))
    data = data.toString("utf8").replace('data-mode="static"', 'data-mode="local"');
  // shortcut: 로컬 편집 서버는 압축·장기 캐시 없이 원본 응답, 공용 배포 시 정적 호스트의 압축과 버전별 자산 캐시 확인.
  send(response, 200, data, TYPES[extname(file)] ?? "application/octet-stream");
}

// Local learning server: site files plus live catalog search over the Markdown documents.
export function createCatalogServer({ root = workspaceRoot } = {}) {
  const base = resolve(root);
  return createServer(async (request, response) => {
    try {
      if (request.method !== "GET") return send(response, 405, "");
      const url = new URL(request.url, "http://localhost");
      const api = API[url.pathname];
      if (api) return json(response, await api(url));
      await serveFile(base, decodeURIComponent(url.pathname), response);
    } catch (error) {
      send(response, error.code === "ENOENT" ? 404 : 400, JSON.stringify({ error: error.message }));
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 4184);
  createCatalogServer().listen(port, "127.0.0.1", () =>
    console.log(`Design Home: http://127.0.0.1:${port}/`),
  );
}
