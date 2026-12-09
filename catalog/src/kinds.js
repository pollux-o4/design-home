// Single source for catalog kinds: validation, routes, labels and Study links derive from this table.
// `subject` names the Study item a document explains (Strategy per kind).
const componentOf = ({ previewPath }) =>
  new URLSearchParams(previewPath.split("?")[1] ?? "").get("component");
const KINDS = Object.freeze({
  trend: Object.freeze({
    id: "trend",
    route: "trends",
    label: "DESIGN TREND",
    study: "trend-style/index.html",
    subject: ({ id }) => id,
  }),
  component: Object.freeze({
    id: "component",
    route: "components",
    label: "COMPONENT",
    study: "ui-components/index.html",
    subject: componentOf,
  }),
});
const byRoute = new Map(Object.values(KINDS).map((kind) => [kind.route, kind]));

export const kindOf = (id) => KINDS[id] ?? KINDS.trend;
export const kindOfRoute = (route) => byRoute.get(route) ?? null;
export const subjectOf = (design) => kindOf(design.kind).subject(design);
export function assertKind(id) {
  if (id && !Object.hasOwn(KINDS, id))
    throw new Error(`자료 종류: ${Object.keys(KINDS).join(" 또는 ")}`);
  return id;
}
