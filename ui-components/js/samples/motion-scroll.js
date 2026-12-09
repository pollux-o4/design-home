/* Scroll-driven motion samples: snap carousel, shrinking sticky header, scale-in reveal. */
import { prefersReducedMotion } from "./tween.js";
import { announce } from "./lifecycle.js";
import { observeScroll } from "./scroll-effects.js";

export function scrollSnap(root, scope) {
  const track = root.querySelector("[data-snap-track]");
  const cards = [...track.querySelectorAll("[data-snap-card]")];
  const dots = [...root.querySelectorAll("[data-snap-dot]")];
  let activeIndex = 0;

  const setActive = (index, shouldAnnounce = true) => {
    activeIndex = index;
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
    if (shouldAnnounce) {
      announce(root, `${index + 1} / ${cards.length} 카드`);
    }
  };

  dots.forEach((dot, index) => {
    scope.on(dot, "click", () => {
      const card = cards[index];
      const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({
        left,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  });

  scope.on(track, "scroll", () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = index;
      }
    });
    if (closest !== activeIndex) {
      setActive(closest, true);
    }
  });
}

export function stickyShrink(root, scope) {
  const scroller = root.querySelector("[data-shrink-scroller]");
  const header = root.querySelector("[data-shrink-header]");
  let shrunk = false;

  observeScroll(scope, scroller, {
    progress(_ratio, scrollTop) {
      const next = scrollTop > 24;
      if (next === shrunk) return;
      shrunk = next;
      header.classList.toggle("is-shrunk", shrunk);
    },
  });
}

export function scaleIn(root, scope) {
  const scroller = root.querySelector("[data-scale-scroller]");
  const cards = [...scroller.querySelectorAll("[data-reveal]")];
  if (prefersReducedMotion()) {
    cards.forEach((card) => card.classList.add("is-in"));
    return;
  }
  observeScroll(scope, scroller, {
    reveal(target, isIntersecting) {
      if (isIntersecting) target.classList.add("is-in");
    },
  });
}
