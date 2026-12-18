import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const serverDir = resolve(root, "dist-server");
const distDir = resolve(root, "dist");

const { headingText, notFoundRoute, render, routes, site } = await import(
  pathToFileURL(resolve(serverDir, "entry-server.js")).href
);

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const absolute = (path) => `${site.url}${path}`;

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${absolute("/")}#organization`,
      name: site.name,
      url: absolute("/"),
      logo: absolute(site.logo),
      image: absolute(site.shareImage),
      description: site.description,
      slogan: headingText(site.pages.home.hero.title),
      knowsAbout: site.seo.knowsAbout,
      serviceType: site.seo.serviceTypes,
      areaServed: "Worldwide",
    },
    {
      "@type": "WebSite",
      "@id": `${absolute("/")}#website`,
      name: site.name,
      url: absolute("/"),
      description: site.description,
      publisher: { "@id": `${absolute("/")}#organization` },
      inLanguage: "en",
    },
  ],
}).replace(/</g, "\\u003c");

function routeHead(route, { indexable }) {
  const page = site.pages[route.page];
  const title = escapeHtml(page.meta.title);
  const description = escapeHtml(page.meta.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ];

  if (indexable) {
    const url = absolute(route.path);
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<script type="application/ld+json">${structuredData}</script>`,
    );
  } else {
    tags.push('<meta name="robots" content="noindex" />');
  }

  const image = page.hero.image;
  if (image) {
    tags.push(`<link rel="preload" as="image" href="${image.src}" type="image/webp" fetchpriority="high" />`);
  }

  return tags.join("\n    ");
}

const template = readFileSync(resolve(distDir, "index.html"), "utf8");
const headSlot = /<!--route-head-->[\s\S]*<!--\/route-head-->/;
const appSlot = '<div id="app"></div>';
if (!headSlot.test(template) || !template.includes(appSlot)) {
  throw new Error("dist/index.html is missing the route head or app placeholder");
}

async function writePage(route, file, options) {
  const appHtml = await render(route.path);
  const html = template
    .replace(headSlot, () => routeHead(route, options))
    .replace(appSlot, () => `<div id="app" data-route="${route.path}">${appHtml}</div>`);
  const target = resolve(distDir, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
  console.log(`Prerendered ${route.path} to dist/${file} (${appHtml.length} characters)`);
}

for (const route of routes) {
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}/index.html`;
  await writePage(route, file, { indexable: true });
}
await writePage(notFoundRoute, "404.html", { indexable: false });

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => `  <url><loc>${absolute(route.path)}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
writeFileSync(resolve(distDir, "sitemap.xml"), sitemap);

rmSync(serverDir, { recursive: true, force: true });
