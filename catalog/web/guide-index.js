import { kindOf, subjectOf } from "../src/kinds.js";

/**
 * Public contract for Design Study pages: which Study items have an application guide.
 * One request for the exported catalog, then O(1) lookups by `<kind>:<subject>`.
 * @param {URL|string} siteRoot the site root as seen from the calling page
 */
export async function loadGuideIndex(siteRoot, { fetch: fetchJSON = fetch } = {}) {
  const root = new URL(siteRoot, globalThis.document?.baseURI);
  const guides = new Map();
  try {
    const response = await fetchJSON(new URL("design-library/data/catalog.json", root));
    if (response.ok)
      for (const design of (await response.json()).designs)
        guides.set(`${design.kind}:${subjectOf(design)}`, {
          design,
          href: new URL(
            `design-library/#/${kindOf(design.kind).route}/${encodeURIComponent(design.id)}`,
            root,
          ).href,
        });
  } catch {
    /* Guides are an enhancement; Study lists stay complete without them. */
  }
  return { find: (kind, subject) => guides.get(`${kind}:${subject}`) ?? null };
}
