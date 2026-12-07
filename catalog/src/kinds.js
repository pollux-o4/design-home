// Single source for catalog kinds: validation, routes and labels derive from this table.
const KINDS = Object.freeze({
  trend: Object.freeze({ id: "trend", route: "trends", label: "DESIGN TREND" }),
  component: Object.freeze({ id: "component", route: "components", label: "COMPONENT" }),
});
const byRoute = new Map(Object.values(KINDS).map((kind) => [kind.route, kind]));

export const kindOf = (id) => KINDS[id] ?? KINDS.trend;
export const kindOfRoute = (route) => byRoute.get(route) ?? null;
export function assertKind(id) {
  if (id && !Object.hasOwn(KINDS, id))
    throw new Error(`자료 종류: ${Object.keys(KINDS).join(" 또는 ")}`);
  return id;
}
