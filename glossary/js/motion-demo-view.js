import { motionGroups, motionSpec } from "./motion-definitions.js";
import { motionScene } from "./motion-scenes.js";

const reference = "https://developer.mozilla.org/en-US/docs/Web/API/Element/animate";
const references = {
  blur: "https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur",
  gooey: "https://developer.mozilla.org/en-US/docs/Web/SVG/Element/feColorMatrix",
};
const gooeyFilter =
  '<svg class="gooey-filter" aria-hidden="true"><defs><filter id="glossary-gooey"><feGaussianBlur in="SourceGraphic" stdDeviation="8"/><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9"/></filter></defs></svg>';
const interactiveTypes = new Set(["ripple", "magnetic"]);

/** Objects come from the spec: `count` numbered objects, then an optional overlay that moves over them. */
function markup(spec, scene) {
  const count = spec.count ?? 1;
  const objects = Array.from(
    { length: count },
    (_, i) => `<span class="motion-object object-${i}">${scene.object(i)}</span>`,
  );
  if (spec.extra) objects.push(`<span class="${spec.extra}"></span>`);
  return objects.join("");
}

/** Keyframes for the i-th moving node; null keeps that node still. */
function keyframesFor(type, spec, frames, index) {
  const chosen = spec.keyframes ? spec.keyframes(index) : type;
  if (chosen === null) return null;
  return Array.isArray(chosen) ? chosen : (frames[chosen] ?? frames.fade);
}

export function createMotionDemo({ name, title, term, desc, type, group, category }, frames) {
  const spec = motionSpec(type);
  const scene = motionScene(type);
  return {
    id: `motion-${name}`,
    category: category ?? "motion",
    group: { id: group, title: motionGroups[group] },
    title,
    term,
    desc,
    visual: `motion-${type}`,
    samples: [`motion-${name}`],
    reference: references[name] ?? reference,
    render() {
      const interactive = interactiveTypes.has(type);
      return `<div class="sample motion-experiment motion-demo-${type}">${type === "gooey" ? gooeyFilter : ""}<div class="motion-lab" data-motion-lab${interactive ? ' tabindex="0"' : ""} role="${interactive ? "button" : "img"}" aria-label="${interactive ? `${desc} 이 영역을 조작해 보세요.` : desc}"><p class="motion-scene">${scene.caption}</p><div class="motion-objects">${markup(spec, scene)}</div></div><button type="button" class="ui-btn ui-btn-primary" data-play>재생</button><details class="motion-more"><summary>무엇이 달라지나요?</summary><p>${desc}</p></details><p class="sr-only" role="status" data-motion-status></p></div>`;
    },
    mount(root) {
      let animations = [];
      const play = root.querySelector("[data-play]");
      const lab = root.querySelector("[data-motion-lab]");
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      const cancel = () => {
        animations.forEach((animation) => animation.cancel());
        animations = [];
      };
      const run = () => {
        cancel();
        root.querySelectorAll(".motion-objects > *").forEach((node, index) => {
          const keyframes = keyframesFor(type, spec, frames, index);
          if (!keyframes) return;
          const { duration, easing, delay = 0 } = { ...spec, ...spec.timing?.(index) };
          animations.push(
            node.animate(keyframes, {
              duration: reduced.matches ? 1 : duration,
              delay: reduced.matches ? 0 : delay,
              easing,
              fill: "both",
            }),
          );
        });
        root.querySelector("[data-motion-status]").textContent = reduced.matches
          ? "움직임 줄이기: 변화 후 상태를 표시합니다."
          : `${title} 재생`;
      };
      play.addEventListener("click", run);
      const startRipple = (event) => {
        const rect = lab.getBoundingClientRect();
        const ripple = root.querySelector(".motion-ripple");
        ripple.style.left = `${event.clientX - rect.left - ripple.offsetWidth / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - ripple.offsetHeight / 2}px`;
        run();
      };
      const followPointer = (event) => {
        const rect = lab.getBoundingClientRect();
        const object = root.querySelector(".motion-object");
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        const distance = Math.hypot(x, y);
        const pull = Math.max(0, 1 - distance / 180) * 24;
        object.style.transform = `translate(${(x / (distance || 1)) * pull}px, ${(y / (distance || 1)) * pull}px)`;
      };
      const releasePointer = () => {
        root.querySelector(".motion-object").style.transform = "";
      };
      if (type === "ripple") lab.addEventListener("pointerdown", startRipple);
      if (type === "magnetic") {
        lab.addEventListener("pointermove", followPointer);
        lab.addEventListener("pointerleave", releasePointer);
      }
      reduced.addEventListener("change", cancel);
      return () => {
        cancel();
        play.removeEventListener("click", run);
        lab.removeEventListener("pointerdown", startRipple);
        lab.removeEventListener("pointermove", followPointer);
        lab.removeEventListener("pointerleave", releasePointer);
        reduced.removeEventListener("change", cancel);
      };
    },
  };
}
