import { element } from "./dom.js";
import { kindOf } from "../src/kinds.js";

export function renderContext(design, { previewUrl, downloadUrl }) {
  const detail = document.querySelector("#detail");
  detail.hidden = false;
  document.querySelector("#detail-kind").textContent = kindOf(design.kind).label;
  document.querySelector("#title").textContent = design.title;
  document.querySelector("#summary").textContent = design.summary;
  const preview = document.querySelector("#preview");
  preview.onload = () => {
    if (!design.capture?.openSelector) return;
    try {
      preview.contentDocument?.querySelector(design.capture.openSelector)?.click();
    } catch {
      /* External sample servers own their interaction state. */
    }
  };
  const openPreview = document.querySelector("#open-preview");
  let missing = document.querySelector("#preview-unavailable");
  if (!missing) {
    missing = element("p", "이 자료에는 연결된 미리보기 화면이 없습니다.", "muted");
    missing.id = "preview-unavailable";
    preview.before(missing);
  }
  const available = Boolean(design.previewPath);
  missing.hidden = available;
  preview.hidden = !available;
  openPreview.hidden = !available;
  if (available) {
    preview.src = previewUrl(design.previewPath);
    openPreview.href = previewUrl(design.previewPath);
  } else {
    preview.removeAttribute("src");
    openPreview.removeAttribute("href");
  }
  const context = document.querySelector("#context");
  context.replaceChildren();
  if (design.documentation) {
    const body = element("div", "", "guide-notes");
    for (const block of design.documentation.split(/\n\s*\n/)) {
      const heading = /^(#{1,6}) (.+)$/.exec(block);
      if (heading) body.append(element(`h${Math.min(heading[1].length + 1, 6)}`, heading[2]));
      else if (block.split("\n").every((line) => /^[-*] /.test(line))) {
        const list = element("ul");
        for (const line of block.split("\n")) list.append(element("li", line.slice(2)));
        body.append(list);
      } else body.append(element("p", block));
    }
    context.append(body);
  }
  const sources = element("details");
  sources.append(element("summary", `구현 원본 · ${(design.sourceFiles ?? []).length}개 파일`));
  for (const file of design.sourceFiles ?? []) sources.append(element("p", file.path, "source"));
  context.append(sources);
  document.querySelector("#download").href = downloadUrl(design.id);
  document.querySelector("#download").download = `${design.id}.json`;
}
