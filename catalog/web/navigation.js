import { bindClipboard } from "../../shared/js/clipboard.js";
import { kindOf, kindOfRoute } from "../src/kinds.js";

// Guide routes are `#/<kind route>/<id>`; anything else belongs to the Design Study list that owns it.
export function readRoute(hash = location.hash) {
  const [path, query = ""] = hash.slice(1).split("?");
  const [route, encoded] = (path ?? "").split("/").filter(Boolean);
  let id = null;
  try {
    id = encoded ? decodeURIComponent(encoded) : null;
  } catch {}
  return { kind: kindOfRoute(route), id, params: new URLSearchParams(query) };
}
export function routeUrl(kind, id, params = new URLSearchParams()) {
  const query = params.toString();
  return `#/${kindOf(kind).route}/${encodeURIComponent(id)}${query ? `?${query}` : ""}`;
}
export const studyUrl = (kind) => new URL(`../${kindOf(kind).study}`, document.baseURI).href;

const $ = (selector) => document.querySelector(selector);
function showPanel(name) {
  $("#detail").hidden = name !== "detail";
  $("#error").hidden = name !== "error";
}

export function startNavigation(show) {
  let generation = 0;
  async function update() {
    const route = readRoute();
    if (!route.kind || !route.id) {
      location.replace(studyUrl(route.kind?.id));
      return;
    }
    const version = ++generation,
      current = () => version === generation;
    $("main").setAttribute("aria-busy", "true");
    $("#link-status").textContent = "";
    $("#preview").src = "about:blank";
    try {
      await show(route, current);
      if (current()) {
        showPanel("detail");
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } catch (error) {
      if (current()) {
        showPanel("error");
        $("#error").textContent = error.message;
      }
    } finally {
      if (current()) $("main").setAttribute("aria-busy", "false");
    }
  }
  bindClipboard(
    $("#copy-link"),
    $("#link-status"),
    () => location.href,
    "주소 표시줄의 링크를 복사하세요.",
  );
  window.addEventListener("hashchange", update);
  update();
}
