// Revisa el resultado de `npm run build`. Correr con `npm run test:dist` después del build.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES, SITE_URL } from "../src/routes.js";
import { getServicePage } from "../src/content/services.js";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const fileFor = (route) => join(DIST, route.path, "index.html");

for (const route of ROUTES) {
  test(`dist${route.path}index.html está prerenderizado`, () => {
    const file = fileFor(route);
    assert.ok(existsSync(file), `no existe ${file}`);
    const html = readFileSync(file, "utf8");

    // data-route le dice al cliente qué página dibujó el servidor, sea cual sea la URL.
    assert.ok(html.includes(`<div id="root" data-route="${route.path}">`), "data-route");
    const root = html.match(/<div id="root"[^>]*>([\s\S]*)<\/div>\s*<\/body>/);
    assert.ok(root && root[1].trim().length > 0, "#root vacío");
    const h1 = route.service ? getServicePage(route.service).h1 : "Infraestructura digital que";
    assert.ok(root[1].includes(h1), `falta el h1 "${h1}"`);

    assert.ok(html.includes(`<title>${route.title}</title>`), "title");
    assert.ok(html.includes(`<link rel="canonical" href="${SITE_URL}${route.path}">`), "canonical");
    assert.ok(html.includes('<script type="application/ld+json">'), "JSON-LD");
    assert.ok(!html.includes("<!--app-head-->") && !html.includes("<!--app-html-->"), "marcadores sin reemplazar");

    for (const [, asset] of html.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)) {
      assert.ok(existsSync(join(DIST, asset)), `asset inexistente: ${asset}`);
    }
  });
}

test("los contadores de la home traen su valor final en el HTML", () => {
  const html = readFileSync(join(DIST, "index.html"), "utf8");
  const counters = [...html.matchAll(/data-count="([^"]+)" data-suffix="([^"]*)">([^<]*)</g)];
  assert.equal(counters.length, 4);
  for (const [, count, suffix, text] of counters) assert.equal(text, count + suffix);
});

test("el pie no muestra notas internas", () => {
  for (const route of ROUTES) {
    const html = readFileSync(fileFor(route), "utf8");
    assert.ok(!html.includes("Confidencial"), `${route.path}: "Confidencial"`);
    assert.ok(!html.includes("Modular Pipeline Dragon"), `${route.path}: nota de diseño`);
  }
});

test("las páginas muestran Ciudad Juárez como ubicación", () => {
  for (const route of ROUTES) {
    const html = readFileSync(fileFor(route), "utf8");
    assert.ok(html.includes("Ciudad Juárez"), route.path);
    assert.ok(!html.includes("Ciudad de México"), route.path);
  }
});

test(".htaccess redirige www al dominio sin www con 301", () => {
  const htaccess = readFileSync(join(DIST, ".htaccess"), "utf8");
  assert.match(htaccess, /RewriteCond %\{HTTP_HOST\} \^www\\\.scalegridtech\\\.com\$ \[NC\]/);
  assert.match(htaccess, /RewriteRule \^\(\.\*\)\$ https:\/\/scalegridtech\.com\/\$1 \[R=301,L\]/);
});

test("sitemap.xml y robots.txt", () => {
  const sitemap = readFileSync(join(DIST, "sitemap.xml"), "utf8");
  assert.equal([...sitemap.matchAll(/<loc>/g)].length, 6);
  const robots = readFileSync(join(DIST, "robots.txt"), "utf8");
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
});
