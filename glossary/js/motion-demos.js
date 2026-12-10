import { createMotionDemo } from "./motion-demo-view.js";
import { motionDefinitions, motionFrames } from "./motion-definitions.js";

export const motionDemos = motionDefinitions.map((definition) =>
  createMotionDemo(definition, motionFrames),
);
