import { createRemoteSource, createStaticSource } from "./data-source.js";
import { startNavigation } from "./navigation.js";
import { createLibraryView } from "./library.js";

// Composition root: the only place that knows which data strategy this page runs with.
const source =
  document.documentElement.dataset.mode === "static"
    ? createStaticSource({
        dataRoot: new URL("data/", document.baseURI),
        siteRoot: new URL("../", document.baseURI),
      })
    : createRemoteSource();
const library = createLibraryView(source);
const views = { features: { show() {} }, trends: library, components: library };
startNavigation((route, current) => views[route.category].show(route, current));
