import { createListView } from "./list.js";
import { createDetailView } from "./detail.js";
import { createLibrarySource } from "./library-source.js";

// Facade: navigation only knows show(route, current), not the internal views.
export function createLibraryView(source) {
  const library = createLibrarySource(source),
    list = createListView(library, source),
    detail = createDetailView(library, source);
  return {
    show(route, current) {
      list.cancelPendingSearch();
      return (route.id ? detail : list).show(route, current);
    },
  };
}
