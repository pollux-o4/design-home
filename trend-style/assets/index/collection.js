import { mountCarousel } from "./carousel.js";
import { attachGuides, labelSpotlight, renderCollection } from "./collection-cards.js";
import { mountCollectionFilter } from "./collection-filter.js";
import { trendStyles } from "./trend-registry.js";
import { loadGuideIndex } from "../../../catalog/web/guide-index.js";

const carousel = document.querySelector(".style-carousel");
const grid = document.querySelector("#style-collection");
renderCollection(grid, trendStyles);
labelSpotlight(carousel, trendStyles);
mountCarousel(carousel);
const filter = mountCollectionFilter();
loadGuideIndex("../").then((guides) => {
  attachGuides(grid, guides);
  filter.refresh();
});
