import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Word Trails learning app", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Word Trails \| A kinder crossword for curious kids<\/title>/i);
  assert.match(html, /Warming up your word trail/);
  assert.match(html, /AppShell/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("keeps the static deployment contract in the project", async () => {
  const [packageJson, azureConfig, swaConfig, manifest, serviceWorker] =
    await Promise.all([
      readFile(new URL("../package.json", import.meta.url), "utf8"),
      readFile(new URL("../staticwebapp.config.json", import.meta.url), "utf8"),
      readFile(new URL("../swa-cli.config.json", import.meta.url), "utf8"),
      readFile(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"),
      readFile(new URL("../public/sw.js", import.meta.url), "utf8"),
    ]);

  assert.match(packageJson, /"build:azure": "next build"/);
  assert.match(azureConfig, /"navigationFallback"/);
  assert.match(swaConfig, /"outputLocation": "out"/);
  assert.match(manifest, /"Word Trails"/);
  assert.match(serviceWorker, /word-trails-v1/);
  await access(new URL("../public/og.png", import.meta.url));
});
