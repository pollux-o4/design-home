import { createMotionDemo } from "./motion-demo-view.js";
import { motionDefinitions, motionFrames, motionGroups } from "./motion-definitions.js";

// Listed in group order, so the outline reads principles first; the sort is stable within a group.
const order = Object.keys(motionGroups);
export const motionDemos = motionDefinitions
  .toSorted((a, b) => order.indexOf(a.group) - order.indexOf(b.group))
  .map((definition) => createMotionDemo(definition, motionFrames));
