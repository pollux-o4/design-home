// `pnpm glossary [query] [--category ui|ux|motion] [--json] [--en]`: the glossary page's outline as text.
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { categories } from "../../glossary/js/catalog.js";
import { glossaryMessages } from "../../glossary/js/localization.js";
import patternMessages from "../../glossary/js/messages-en-patterns.js";
import { formatTermList } from "../../glossary/js/term-clipboard.js";
import { matchesTerm } from "../../glossary/js/term-outline.js";
import { loadGlossaryEntries } from "./entries.mjs";

const fields = [
  "id",
  "category",
  "group",
  "title",
  "term",
  "desc",
  "en",
  "aliases",
  "variants",
  "samples",
];

/** Returns the output instead of printing, so tests call it without a child process. */
export async function runGlossaryCli(args) {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { category: { type: "string" }, json: { type: "boolean" }, en: { type: "boolean" } },
  });
  const query = positionals.join(" ");
  const entries = (await loadGlossaryEntries()).filter(
    (entry) =>
      (!values.category || entry.category === values.category) && matchesTerm(entry, query),
  );
  if (values.json)
    return JSON.stringify(
      entries.map((entry) => Object.fromEntries(fields.map((key) => [key, entry[key]]))),
      null,
      2,
    );
  const messages = { ...patternMessages, ...glossaryMessages(entries) };
  const body = formatTermList(entries, categories, values.en, (text) => messages[text] ?? text);
  return `# ${values.en ? "Glossary" : "용어집"} (${entries.length})\n\n${body}`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href)
  console.log(await runGlossaryCli(process.argv.slice(2)));
