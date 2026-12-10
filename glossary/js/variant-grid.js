import { mount } from "../../ui-components/js/samples/runtime.js";
import { createAutoplay } from "./variants/autoplay.js";
import { kinds } from "./variants/kinds.js";

/** Render a side-by-side variant grid and start generic autoplay for cells with [data-replay]. */
export function renderVariantGrid({ root, stage, definition, entry, english }) {
  const kind = kinds[entry.variantKind];
  if (!kind) return () => {};
  const { cells, dispose: disposeMount } = kind.mount({
    stage,
    definition,
    names: entry.variants,
    english,
    mount,
  });
  const disposeAutoplay = createAutoplay({ root, stage, cells });
  return () => {
    disposeAutoplay();
    disposeMount?.();
  };
}
