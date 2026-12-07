import { createRemoteSource, createStaticSource } from "./data-source.js";
import { startNavigation } from "./navigation.js";
import { createDetailView } from "./detail.js";

// Composition root: the only place that knows which data strategy this page runs with.
const source =
  document.documentElement.dataset.mode === "static"
    ? createStaticSource({
        dataRoot: new URL("data/", document.baseURI),
        siteRoot: new URL("../", document.baseURI),
      })
    : createRemoteSource();
startNavigation(createDetailView(source).show);
