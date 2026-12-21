// Runs after the Vite builds. Turns every route into a static HTML page with its
// own head tags, and writes sitemap.xml, robots.txt and 404.html.
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const serverDir = join(root, "dist-ssr");

const { absoluteUrl, getPageMeta, getStructuredData, render, routes } = await import(
  pathToFileURL(join(serverDir, "entry-server.js")).href
);

const template = await readFile(join(dist, "index.html"), "utf8");
const HEAD = /<!-- page-head:start -->[\s\S]*<!-- page-head:end -->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error("index.html is missing the prerender markers");

const font = (await readdir(join(dist, "assets"))).find((f) => /^manrope-latin.*\.woff2$/.test(f));
if (!font) throw new Error("The Manrope font is missing from the build");

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function head(path) {
  const meta = getPageMeta(path);
  const title = escape(meta.title);
  const description = escape(meta.description);
  const url = absoluteUrl(meta.canonical ?? path);
  const image = absoluteUrl("/og-image.png");
  const data = getStructuredData(path);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.canonical ? "index, follow" : "noindex"}" />`,
    meta.canonical && `<link rel="canonical" href="${url}" />`,
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="NEXIFORCE" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="NEXIFORCE: Digital Solutions for Growing Businesses" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    data && `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

// Replacement functions keep "$" in page content literal.
const page = (path) => template.replace(HEAD, () => head(path)).replace(ROOT, () => `<div id="root">${render(path)}</div>`);

for (const path of routes) {
  const file = join(dist, path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(path));
}
await writeFile(join(dist, "404.html"), page("/404"));

await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`);

await rm(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml and robots.txt`);
