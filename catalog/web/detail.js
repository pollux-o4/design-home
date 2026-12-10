import { readRoute, routeUrl, studyUrl } from "./navigation.js";
import { renderContext } from "./context.js";
import { kindOf, subjectOf } from "../src/kinds.js";
const $ = (selector) => document.querySelector(selector);

// The way back leads to the Study item this guide explains, so the guide never needs its own list.
function studyItemUrl(design) {
  const url = new URL(studyUrl(design.kind));
  if (design.kind === "component") {
    url.searchParams.set("view", "specimen");
    url.searchParams.set("component", subjectOf(design));
  } else url.pathname = url.pathname.replace(/index\.html$/, `${subjectOf(design)}.html`);
  return url.href;
}

export function createDetailView(source) {
  function applyTab() {
    const preview = readRoute().params.get("view") === "preview";
    $("#preview-panel").hidden = !preview;
    $("#guide-panel").hidden = preview;
    $("#show-preview").setAttribute("aria-pressed", String(preview));
    $("#show-guide").setAttribute("aria-pressed", String(!preview));
  }
  function setViewport(mode) {
    $("#preview").classList.toggle("mobile", mode === "mobile");
    for (const option of ["desktop", "mobile"])
      $(`#${option}`).setAttribute("aria-pressed", String(mode === option));
  }
  for (const [id, view] of [
    ["show-preview", "preview"],
    ["show-guide", "guide"],
  ]) {
    $(`#${id}`).addEventListener("click", () => {
      const route = readRoute(),
        params = new URLSearchParams(route.params);
      params.set("view", view);
      history.replaceState(history.state, "", routeUrl(route.kind.id, route.id, params));
      applyTab();
    });
  }
  for (const mode of ["desktop", "mobile"])
    $(`#${mode}`).addEventListener("click", () => setViewport(mode));

  return {
    async show({ kind, id, params }, current) {
      const design = await source.context(id);
      if (!current()) return;
      if (design.kind !== kind.id) {
        history.replaceState(history.state, "", routeUrl(design.kind, id, params));
      }
      setViewport("desktop");
      renderContext(design, source);
      $("#back").href = studyItemUrl(design);
      $("#back-label").textContent =
        `${kindOf(design.kind).id === "component" ? "Patterns" : "트렌드 스타일"}에서 보기`;
      $("#study-home").href = studyUrl(design.kind);
      applyTab();
      $("#title").focus({ preventScroll: true });
      document.title = `${design.title} · 적용 가이드`;
    },
  };
}
