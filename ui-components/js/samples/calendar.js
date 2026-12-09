/* Pure calendar helpers for date-pickers. */
export const TODAY = new Date(2026, 9, 12);

export function sameDay(a, b) {
  return (
    Boolean(a && b) &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function addDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  return next;
}

export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const startOffset = first.getDay();
  const start = addDays(first, -startOffset);
  return Array.from({ length: 42 }, (_, i) => {
    const date = addDays(start, i);
    return {
      date,
      inMonth: date.getMonth() === month,
    };
  });
}

export function formatKoDate(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

export function isoDate(date) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

export function parseIsoDate(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}
