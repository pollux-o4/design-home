import * as stateMorphing from "./state-morphing.js";
import { createScope } from "./lifecycle.js";
import * as forms from "./forms.js";
import * as selection from "./selection.js";
import * as navigation from "./navigation.js";
import * as motion from "./motion.js";
import * as foundations from "./motion-foundations.js";
import * as spatial from "./motion-spatial.js";
import * as expressive from "./motion-expressive.js";
import * as motionScroll from "./motion-scroll.js";
import * as layoutPatterns from "./layout-patterns.js";
import * as dataPatterns from "./data-patterns.js";
import * as workflowPatterns from "./workflow-patterns.js";
import * as accessibilityPatterns from "./accessibility-patterns.js";
import * as layers from "./layers.js";
import * as feedback from "./feedback.js";
import * as darkPatterns from "./dark-patterns.js";
import * as ratings from "./ratings.js";
import * as commerce from "./commerce.js";
import * as aiInterface from "./ai-interface.js";
import * as dataViz from "./data-viz.js";
import * as typography from "./typography.js";
import * as datePickers from "./date-pickers.js";
import * as flows from "./flows.js";
import * as galleries from "./galleries.js";
import * as mockScreens from "./mock-screens.js";
import * as pointerEffects from "./pointer-effects.js";
import * as transitions from "./transitions.js";
import * as cognitiveBiases from "./cognitive-biases.js";
import * as gestures from "./gestures.js";
import * as screenNavigation from "./screen-navigation.js";
import { feed } from "./feed.js";
const strategies = {
  ...forms,
  ...selection,
  ...navigation,
  ...motion,
  ...foundations,
  ...stateMorphing,
  ...spatial,
  ...expressive,
  ...motionScroll,
  ...layoutPatterns,
  ...dataPatterns,
  ...workflowPatterns,
  ...accessibilityPatterns,
  ...layers,
  ...feedback,
  ...darkPatterns,
  ...ratings,
  ...commerce,
  ...aiInterface,
  ...dataViz,
  ...typography,
  ...transitions,
  ...pointerEffects,
  ...mockScreens,
  ...datePickers,
  ...flows,
  ...galleries,
  ...cognitiveBiases,
  ...gestures,
  ...screenNavigation,
  feed,
};
const active = new Map();
export function mount(root, behavior) {
  const scope = createScope(root);
  if (behavior && !strategies[behavior]) throw new Error(`Unknown sample behavior: ${behavior}`);
  const commands = behavior ? strategies[behavior](root, scope) : {};
  active.set(root.dataset.sampleId, { root, commands });
  scope.own(() => {
    if (active.get(root.dataset.sampleId)?.root === root) active.delete(root.dataset.sampleId);
  });
  return scope.dispose;
}
/* Legacy integration adapters; sample internals never depend on global handlers. */
export function command(id, name) {
  active.get(id)?.commands?.[name]?.();
}
export { notify } from "./notify.js";
