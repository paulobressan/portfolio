// Puts the rendered page into each built index.html, so search engines and link previews
// see the full content without running JavaScript. Run after both Vite builds.
//
// The language is read once when the app is imported, so each language renders in its own process.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const pages = { en: "dist/index.html", pt: "dist/pt/index.html", es: "dist/es/index.html" };
const lang = process.argv[2];

if (!lang) {
  for (const code of Object.keys(pages)) {
    const run = spawnSync(process.execPath, [fileURLToPath(import.meta.url), code], { stdio: "inherit" });
    if (run.status !== 0) process.exit(run.status ?? 1);
  }
} else {
  if (!(lang in pages)) throw new Error(`prerender: unknown language "${lang}"`);
  globalThis.__PRERENDER_LANG__ = lang;
  const { render } = await import(pathToFileURL(root + "dist-ssr/entry-server.js").href);
  const file = root + pages[lang];
  const html = readFileSync(file, "utf8");
  const marker = '<div id="app"></div>';
  if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in ${file}`);
  const body = await render();
  writeFileSync(file, html.replace(marker, () => `<div id="app">${body}</div>`));
  console.log(`prerendered ${pages[lang]} (${Math.round(body.length / 1024)} kB)`);
}
