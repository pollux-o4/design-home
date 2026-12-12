import { test } from "node:test";
import assert from "node:assert/strict";
import { loadGlossaryEntries, loadPatternIds } from "../scripts/glossary/entries.mjs";

test("glossary references only Patterns samples and sketches that exist", async () => {
  const entries = await loadGlossaryEntries();
  assert.ok(entries.some((entry) => entry.category === "ui"));
  // A missing description silently stays Korean in the English view.
  assert.deepEqual(
    entries.filter((entry) => !entry.en).map((entry) => entry.id),
    [],
  );
  // The English term doubles as the English title, so Korean there leaks into the English view.
  assert.deepEqual(
    entries.filter((entry) => !entry.term || /[가-힣]/u.test(entry.term)).map((entry) => entry.id),
    [],
  );
});

test("glossary lists every Patterns sample exactly once", async () => {
  const ids = (await loadGlossaryEntries()).map((entry) => entry.id);
  // An AI choosing from the glossary must see the whole Patterns vocabulary, each term once.
  assert.deepEqual(
    [...(await loadPatternIds())].filter((id) => !ids.includes(id)),
    [],
  );
  assert.equal(new Set(ids).size, ids.length);
});

test("glossary names concepts, not sample counts, and lists each sample's choices under it", async () => {
  const entries = await loadGlossaryEntries();
  // "로그인 방식 9가지" goes stale when a sample is added; the count belongs to the demo.
  assert.deepEqual(
    entries.filter((entry) => /\d+\s*가지/u.test(entry.title)).map((entry) => entry.id),
    [],
  );
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  assert.equal(byId.get("login-methods").variants.length, 9);
  assert.ok(byId.get("login-methods").variants.includes("패스키"));
  assert.equal(byId.get("cursor-effects").variants.length, 9);
  assert.equal(byId.get("icon-morphs").variants.length, 9);
});

test("copied terms carry their family's choices in both languages", async () => {
  const { formatTerm } = await import("../glossary/js/term-clipboard.js");
  const english = {
    ...(await import("../glossary/js/messages-en-patterns.js")).default,
    ...(await import("../glossary/js/messages-en.js")).default,
    ...(await import("../glossary/js/messages-en-screens.js")).default,
  };
  const entries = await loadGlossaryEntries();
  // An untranslated choice would leak Korean into an English prompt.
  assert.deepEqual(
    entries.flatMap((entry) =>
      (entry.variants ?? []).filter((name) => /[가-힣]/u.test(name) && !english[name]),
    ),
    [],
  );
  const login = entries.find((entry) => entry.id === "login-methods");
  assert.match(
    formatTerm(login),
    /^로그인 방식 \(Sign-in Methods\): .+\n {2}- 소셜 · 인증번호 · .*패스키/u,
  );
  assert.match(
    formatTerm(login, true, (text) => english[text] ?? text),
    /\n {2}- Social · Code · .*Passkey/u,
  );
});
