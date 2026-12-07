import { bindClipboard } from "../../shared/js/clipboard.js";
export function readRoute() {
  const [path, query = ""] = location.hash.slice(1).split("?");
  const parts = (path ?? "").split("/").filter(Boolean);
  const category = Object.hasOwn(sections, parts[0]) ? parts[0] : "features";
  let id;
  try {
    id = parts[1] ? decodeURIComponent(parts[1]) : null;
  } catch {
    id = null;
  }
  return { category, id, params: new URLSearchParams(query) };
}
export function routeUrl(category, id, params = new URLSearchParams()) {
  const query = params.toString();
  return `#/${category}${id ? `/${encodeURIComponent(id)}` : ""}${query ? `?${query}` : ""}`;
}
export function navigate(category, id, params, replace = false) {
  const url = routeUrl(category, id, params);
  history[replace ? "replaceState" : "pushState"]({ hub: true, from: location.hash }, "", url);
  window.dispatchEvent(new Event("hubnavigate"));
}

const sections = {
  features: [
    "Design System Library",
    "디자인 트렌드와 컴포넌트를 실제 화면과 설명으로 살펴보세요.",
    "DESIGN SYSTEM LIBRARY",
    "둘러보기",
  ],
  trends: [
    "디자인 트렌드",
    "화면의 색, 질감, 분위기를 살펴보세요.",
    "DESIGN TRENDS",
    "전체 트렌드",
  ],
  components: [
    "컴포넌트",
    "조작 요소의 구조와 상호작용을 살펴보세요.",
    "COMPONENT LIBRARY",
    "전체 컴포넌트",
  ],
};
const $ = (selector) => document.querySelector(selector);
function panels(active) {
  for (const name of ["library-list", "feature-index", "detail"])
    $(`#${name}`).hidden = name !== active;
  $("#error").hidden = true;
}
function setLoading(active) {
  const main = document.querySelector("main");
  main.setAttribute("aria-busy", String(active));
  main.classList.toggle("is-loading", active);
}
export function startNavigation(show) {
  let generation = 0;
  async function update() {
    setLoading(true);
    const version = ++generation,
      route = readRoute(),
      current = () => version === generation;
    const { category, id, params } = route,
      [title, description, eyebrow, listTitle] = sections[category];
    document.title = `${title} · Design System Library`;
    for (const link of document.querySelectorAll(".app-header nav a"))
      link.setAttribute("aria-current", link.hash === `#/${category}` ? "page" : "false");
    $("#screen-title").textContent = title;
    $("#screen-description").textContent = description;
    $("#eyebrow").textContent = eyebrow;
    $("#list-title").textContent = listTitle;
    $("#screen-heading").hidden = !!id;
    $("#detail-toolbar").hidden = !id;
    $("#parent-crumb").textContent = title;
    $("#parent-crumb").href = routeUrl(category, null, params);
    $("#link-status").textContent = "";
    $("#preview").src = "about:blank";
    panels(category === "features" ? "feature-index" : id ? "detail" : "library-list");
    try {
      await show(route, current);
      if (current() && id) window.scrollTo({ top: 0, behavior: "instant" });
    } catch (error) {
      if (current()) {
        panels(null);
        $("#error").hidden = false;
        $("#error").textContent = error.message;
      }
    } finally {
      if (current()) {
        setLoading(false);
      }
    }
  }
  $("#back").addEventListener("click", () => {
    const route = readRoute();
    const params = new URLSearchParams(route.params);
    params.delete("view");
    navigate(route.category, null, params, true);
  });
  bindClipboard(
    $("#copy-link"),
    $("#link-status"),
    () => location.href,
    "주소 표시줄의 링크를 복사하세요.",
  );
  window.addEventListener("hashchange", update);
  window.addEventListener("hubnavigate", update);
  update();
}
