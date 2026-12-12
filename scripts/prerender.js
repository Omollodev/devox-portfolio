// Post-build step: inject the server-rendered App into build/index.html.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "build");
const ssrDir = path.join(root, "build-ssr");

const { render } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
let appHtml = render("/");

// React emits resource hints (e.g. the LCP image preload from
// fetchPriority="high") at the start of its output; they belong in <head>.
const headTags = [];
appHtml = appHtml.replace(/^(?:<link [^>]*\/>)+/, (links) => {
  headTags.push(links);
  return "";
});

if (!appHtml || appHtml.length < 500) {
  throw new Error("prerender: render() returned too little HTML");
}

const indexPath = path.join(outDir, "index.html");
const template = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in build/index.html`);
}
await writeFile(
  indexPath,
  template
    .replace("</head>", `${headTags.join("")}</head>`)
    .replace(marker, `<div id="root">${appHtml}</div>`),
);
await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${appHtml.length} chars of HTML into build/index.html`);
