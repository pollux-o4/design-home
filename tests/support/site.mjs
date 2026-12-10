// One owner for the server + browser pair every browser test needs: open, hand out, close in order.
import { after, before } from "node:test";
import { chromium } from "playwright";
import { createStaticServer } from "./static-server.mjs";

/** Starts any http.Server on a free local port. */
export async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  return {
    origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

/** Opens a site for one test body and always closes it, whether the body passes or throws. */
export async function withSite(run, { server = createStaticServer(), engine = chromium } = {}) {
  const site = await listen(server);
  let browser;
  try {
    browser = await engine.launch();
    return await run({ origin: site.origin, browser });
  } finally {
    await browser?.close();
    await site.close();
  }
}

/** Shares one site across a test file through hooks; read its fields inside tests only. */
export function useSite({ createServer = createStaticServer, engine = chromium } = {}) {
  const site = {};
  let handle;
  before(async () => {
    handle = await listen(createServer());
    site.origin = handle.origin;
    site.browser = await engine.launch();
  });
  after(async () => {
    await site.browser?.close();
    await handle?.close();
  });
  return site;
}
