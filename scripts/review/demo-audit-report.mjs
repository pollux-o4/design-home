// Pure presentation of judged demos: ranking, the console summary and the contact sheet.

/** Biggest gaps first, then by id so reruns diff cleanly; O(n log n). */
export const rankDemos = (items) =>
  items.toSorted((a, b) => b.score - a.score || a.id.localeCompare(b.id));

/** "flagged/total · flag count ..." with flags in order of frequency; O(n · flags). */
export function summarizeDemos(items) {
  const flagged = items.filter((item) => item.score);
  const counts = new Map();
  for (const flag of flagged.flatMap((item) => item.flags))
    counts.set(flag, (counts.get(flag) ?? 0) + 1);
  const parts = [...counts].sort((a, b) => b[1] - a[1]).map(([flag, n]) => `${flag} ${n}`);
  return [`${flagged.length}/${items.length} flagged`, ...parts].join(" · ");
}

const escape = (text) => String(text).replace(/[&<>"]/gu, (c) => `&#${c.charCodeAt(0)};`);
const card = ({ title, id, group, category, flags, score, metrics: m, shots }) =>
  `<article><h2>${escape(title)} <small>${id} · ${escape(group ?? category)}</small></h2><p class="flags">${flags.map((flag) => `<b>${flag}</b>`).join(" ") || "ok"} <span>점수 ${score} · 글자 ${m.textChars} · 아이콘 ${m.icons} · 색 ${m.colors} · 애니메이션 ${m.animations} (${Math.round(m.longestMs)}ms)</span></p><div class="strip">${shots.map((shot) => `<img loading="lazy" src="${shot}" alt="">`).join("")}</div></article>`;

/** Contact sheet: one card per demo with its frame strip, in the given order. */
export const renderContactSheet = (items, frameCount) =>
  `<!doctype html><meta charset="utf-8"><title>Demo audit</title><style>body{font:13px system-ui;margin:24px;background:#f4f4f5}article{background:#fff;border-radius:12px;padding:12px 16px;margin:0 0 12px}h2{font-size:15px;margin:0}small{color:#888;font-weight:400}.flags b{background:#fee2e2;color:#991b1b;border-radius:6px;padding:1px 6px;margin-right:4px}.flags span{color:#666}.strip{display:grid;grid-template-columns:repeat(${frameCount},1fr);gap:6px}.strip img{width:100%;border:1px solid #eee;border-radius:6px}</style><h1>데모 품질 감사 (${items.length})</h1><p>점수 높은 순 · 프레임 ${frameCount}장</p>${items.map(card).join("")}`;
