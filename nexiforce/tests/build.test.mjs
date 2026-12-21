// Checks the prerendered site in dist/. Run "npm run build" first.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const dist = join(import.meta.dirname, "..", "dist");
const origin = "https://www.nexiforce.co.za";
const read = (file) => readFileSync(join(dist, file), "utf8");
const paths = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const pages = new Map(paths.map((p) => [p, read(join(p, "index.html"))]));
const first = (html, pattern) => html.match(pattern)?.[1];

test("the sitemap lists every page on the production domain", () => {
  assert.equal(paths.length, 15);
  assert.ok([...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].every((m) => m[1].startsWith(`${origin}/`)));
  assert.ok(read("robots.txt").includes(`Sitemap: ${origin}/sitemap.xml`));
});

test("every page has a unique title and description of a sensible length", () => {
  for (const [name, pattern, max] of [["title", /<title>(.*?)<\/title>/, 65], ["description", /name="description" content="(.*?)"/, 165]]) {
    const values = [...pages].map(([path, html]) => {
      const value = first(html, pattern);
      assert.ok(value && value.replace(/&amp;/g, "&").length <= max, `${name} on ${path}: ${value}`);
      return value;
    });
    assert.equal(new Set(values).size, values.length, `duplicate ${name}`);
  }
});

test("every page has its own canonical URL, one h1 and valid structured data", () => {
  for (const [path, html] of pages) {
    assert.equal(first(html, /rel="canonical" href="(.*?)"/), `${origin}${path}`);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `h1 count on ${path}`);
    assert.ok(JSON.parse(first(html, /<script type="application\/ld\+json">(.*?)<\/script>/))["@graph"].length);
  }
});

test("every internal link and asset exists", () => {
  for (const [path, html] of pages) {
    for (const [, target] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
      const { pathname, hash } = new URL(target, origin + path);
      const file = existsSync(join(dist, pathname, "index.html")) ? join(pathname, "index.html") : pathname;
      assert.ok(existsSync(join(dist, file)), `${path} links to missing ${target}`);
      if (hash) assert.ok(read(file).includes(`id="${hash.slice(1)}"`), `${path} links to missing ${target}`);
    }
  }
});

test("pages have no inline scripts or styles that the security policy would block", () => {
  for (const [path, html] of pages) {
    assert.ok(!/ style="/.test(html), `inline style on ${path}`);
    assert.ok(!/<script(?![^>]*(?:src=|ld\+json))/.test(html), `inline script on ${path}`);
  }
});

test("the 404 page is kept out of search results", () => {
  assert.match(read("404.html"), /name="robots" content="noindex"/);
  assert.ok(!read("404.html").includes('rel="canonical"'));
});
