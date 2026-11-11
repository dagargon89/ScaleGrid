// Post-build: escribe el HTML de cada ruta (dist/<ruta>/index.html) y el sitemap.
// Corre después de `vite build` y `vite build --ssr src/entry-server.jsx --outDir dist-ssr`.
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { NOT_FOUND_ROUTE, ROUTES } from "../src/routes.js";
import { comingSoonRedirects, headTags, sitemapXml } from "../src/seo.js";
import { COMING_SOON, MAINTENANCE } from "../src/config.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

// Funciones como reemplazo: evitan que "$&" o "$1" en el contenido se interpreten.
const pageHtml = (route) =>
  template
    .replace("<!--app-head-->", () => headTags(route))
    .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-route="${route.path}">${render(route.path)}`);

for (const route of ROUTES) {
  try {
    const dir = join(dist, route.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), pageHtml(route));
    console.log(`prerender: ${route.path}`);
  } catch (err) {
    console.error(`prerender: falló ${route.path}`, err);
    process.exit(1);
  }
}

writeFileSync(join(dist, "sitemap.xml"), sitemapXml());
console.log("prerender: sitemap.xml");

if (COMING_SOON || MAINTENANCE) {
  appendFileSync(join(dist, ".htaccess"), "\n" + comingSoonRedirects());
  console.log(`prerender: .htaccess (${MAINTENANCE ? "mantenimiento" : "próximamente"})`);
} else {
  // Sitio completo: página 404 propia, servida por Apache con el código 404.
  writeFileSync(join(dist, "404.html"), pageHtml(NOT_FOUND_ROUTE));
  appendFileSync(join(dist, ".htaccess"), "\nErrorDocument 404 /404.html\n");
  console.log("prerender: 404.html");
}
