// Post-build: escribe el HTML de cada ruta (dist/<ruta>/index.html) y el sitemap.
// Corre después de `vite build` y `vite build --ssr src/entry-server.jsx --outDir dist-ssr`.
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ROUTES } from "../src/routes.js";
import { comingSoonRedirects, headTags, sitemapXml } from "../src/seo.js";
import { COMING_SOON } from "../src/config.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

for (const route of ROUTES) {
  try {
    // Funciones como reemplazo: evitan que "$&" o "$1" en el contenido se interpreten.
    const html = template
      .replace("<!--app-head-->", () => headTags(route))
      .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-route="${route.path}">${render(route.path)}`);
    const dir = join(dist, route.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
    console.log(`prerender: ${route.path}`);
  } catch (err) {
    console.error(`prerender: falló ${route.path}`, err);
    process.exit(1);
  }
}

writeFileSync(join(dist, "sitemap.xml"), sitemapXml());
console.log("prerender: sitemap.xml");

if (COMING_SOON) {
  appendFileSync(join(dist, ".htaccess"), "\n" + comingSoonRedirects());
  console.log("prerender: .htaccess (próximamente)");
}
