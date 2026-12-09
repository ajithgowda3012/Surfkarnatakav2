// Create crawlable static entries, keeping preview builds out of search.
const { mkdirSync, readFileSync, rmSync, writeFileSync } = require("node:fs");
const { createHash } = require("node:crypto");
const path = require("node:path");
const pages = require("../src/seo-pages.json");

const build = path.resolve(__dirname, "../build");
const hash = (content) => "sha384-" + createHash("sha384").update(content).digest("base64");
const scriptHashes = new Set();
let bundles = 0;
const template = readFileSync(path.join(build, "index.html"), "utf8")
  .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attrs, content) => {
    if (/\btype="application\/ld\+json"/i.test(attrs)) return tag;
    const source = /\bsrc="(\/static\/js\/[\w.-]+\.js)"/i.exec(attrs);
    if (source) {
      const integrity = hash(readFileSync(path.join(build, source[1])));
      scriptHashes.add(integrity);
      bundles++;
      return `<script${attrs} integrity="${integrity}"></script>`;
    }
    if (/\bsrc\s*=/i.test(attrs)) throw new Error("Unexpected script in built HTML: " + tag);
    scriptHashes.add(hash(content));
    return tag;
  });
if (!bundles) throw new Error("No local JavaScript bundle found in the built HTML.");
// Trust this build's scripts, not arbitrary scripts injected by the host.
const trusted = [...scriptHashes].map((value) => `'${value}'`).join(" ");
writeFileSync(path.join(build, "_headers"),
  `/*\n  Content-Security-Policy: script-src 'strict-dynamic' ${trusted} 'self' https://www.googletagmanager.com\n`);
const supplied = (process.env.REACT_APP_SITE_URL || "").trim();
const origin = supplied ? new URL(supplied) : null;
if (origin && (origin.protocol !== "https:" || origin.pathname !== "/" || origin.search || origin.hash || origin.username || origin.password)) {
  throw new Error("REACT_APP_SITE_URL must be the verified production HTTPS origin, without a path or credentials.");
}

const esc = (value) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const meta = (kind, key, value) => `<meta ${kind}="${key}" content="${esc(value)}">`;
const urls = [];
for (const [route, { title, description, heading, summary }] of Object.entries(pages)) {
  const notFound = route === "/404";
  const url = origin && !notFound ? new URL(route, origin).href : null;
  const tags = [
    meta("name", "description", description),
    meta("name", "robots", url ? "index, follow, max-image-preview:large" : "noindex, nofollow"),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    meta("name", "twitter:card", url ? "summary_large_image" : "summary"),
  ];
  if (origin) tags.push(meta("name", "sk-site-origin", origin.origin));
  if (url) {
    urls.push(url);
    const image = new URL("/assets/social-card.jpg", origin).href;
    tags.push(`<link rel="canonical" href="${esc(url)}">`, meta("property", "og:url", url),
      meta("property", "og:image", image), meta("property", "og:image:alt", "SurfKarnataka, surf lessons in Gokarna"),
      meta("name", "twitter:image", image));
  }
  const summaryHtml = `<main><h1>${esc(heading)}</h1><p>${esc(summary)}</p><p><a href="/">Home</a> · <a href="/lessons">Lessons</a> · <a href="/contact">Contact</a> · <a href="https://wa.me/918867564051">WhatsApp</a></p></main>`;
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>${tags.join("")}`)
    .replace(/<meta name="robots" content="noindex, nofollow"\s*\/?>(?=.*<title>)/s, "")
    .replace('<div id="root"></div>', `<div id="root">${summaryHtml}</div>`);
  const folder = path.join(build, notFound ? "/" : route);
  mkdirSync(folder, { recursive: true });
  writeFileSync(path.join(folder, notFound ? "404.html" : "index.html"), html);
}
for (const [oldRoute, destination] of Object.entries({ "surf-lessons": "/lessons", about: "/", gallery: "/" })) {
  const folder = path.join(build, oldRoute);
  mkdirSync(folder, { recursive: true });
  writeFileSync(path.join(folder, "index.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${destination}"><title>Page moved | SurfKarnataka</title><a href="${destination}">Continue to SurfKarnataka</a></html>`);
}
const sitemap = path.join(build, "sitemap.xml");
if (origin) {
  writeFileSync(sitemap, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `\n  <url><loc>${esc(url)}</loc></url>`).join("")}\n</urlset>\n`);
  const robots = path.join(build, "robots.txt");
  writeFileSync(robots, `${readFileSync(robots, "utf8").trimEnd()}\n\nSitemap: ${origin.origin}/sitemap.xml\n`);
} else {
  rmSync(sitemap, { force: true });
}
