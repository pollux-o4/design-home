import { mountCarousel } from "./carousel.js";
import { labelSpotlight, renderCollection } from "./collection-cards.js";
import { mountCollectionFilter } from "./collection-filter.js";
import { trendStyles } from "./trend-registry.js";

const carousel = document.querySelector(".style-carousel");
renderCollection(document.querySelector("#style-collection"), trendStyles);
labelSpotlight(carousel, trendStyles);
mountCarousel(carousel);
mountCollectionFilter();
