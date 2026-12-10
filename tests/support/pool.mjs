// Runs independent browser work on a bounded number of workers; each worker owns its own page.
export async function forEachConcurrent(items, workers, task) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(workers, items.length) }, async (_, worker) => {
      while (next < items.length) await task(items[next++], worker);
    }),
  );
}
