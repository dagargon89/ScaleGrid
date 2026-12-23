// Revisa el resultado de `npm run build`. Correr con `npm run test:dist` después del build.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES, SITE_URL } from "../src/routes.js";
import { getServicePage, SERVICE_PAGES } from "../src/content/services.js";
import { QUOTER_H1 } from "../src/content/quoter.js";
import { COMING_SOON, MAINTENANCE } from "../src/config.js";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const fileFor = (route) => join(DIST, route.path, "index.html");

// Las pruebas revisan el modo con el que se hizo el build (COMING_SOON en config.js).
describe("sitio completo", { skip: COMING_SOON || MAINTENANCE }, () => {
  test("dist/404.html existe, no se indexa y Apache la usa como página de error", () => {
    const html = readFileSync(join(DIST, "404.html"), "utf8");
    assert.ok(html.includes("Esta página no existe."));
    assert.ok(html.includes('<meta name="robots" content="noindex">'));
    assert.ok(readFileSync(join(DIST, ".htaccess"), "utf8").includes("ErrorDocument 404 /404.html"));
  });


  for (const route of ROUTES) {
    test(`dist${route.path}index.html está prerenderizado`, () => {
      const file = fileFor(route);
      assert.ok(existsSync(file), `no existe ${file}`);
      const html = readFileSync(file, "utf8");

      // data-route le dice al cliente qué página dibujó el servidor, sea cual sea la URL.
      assert.ok(html.includes(`<div id="root" data-route="${route.path}">`), "data-route");
      const root = html.match(/<div id="root"[^>]*>([\s\S]*)<\/div>\s*<\/body>/);
      assert.ok(root && root[1].trim().length > 0, "#root vacío");
      const h1 = route.service
        ? getServicePage(route.service).h1
        : route.quoter
        ? QUOTER_H1
        : "Sitios web rápidos para";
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
});

test("el pie no muestra notas internas", () => {
  for (const route of ROUTES) {
    const html = readFileSync(fileFor(route), "utf8");
    assert.ok(!html.includes("Confidencial"), `${route.path}: "Confidencial"`);
    assert.ok(!html.includes("Modular Pipeline Dragon"), `${route.path}: nota de diseño`);
  }
});

test("las páginas con sección de contacto muestran Ciudad Juárez como ubicación", () => {
  for (const route of ROUTES.filter((r) => !r.quoter)) {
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
  assert.equal([...sitemap.matchAll(/<loc>/g)].length, ROUTES.length);
  const robots = readFileSync(join(DIST, "robots.txt"), "utf8");
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
});

describe("modo próximamente", { skip: !COMING_SOON || MAINTENANCE }, () => {
  const html = () => readFileSync(join(DIST, "index.html"), "utf8");

  test("dist/index.html es la página próximamente", () => {
    const page = html();
    assert.ok(page.includes('<div id="root" data-route="/">'));
    assert.ok(page.includes("<title>ScaleGrid Tech | Desarrollo web en Ciudad Juárez</title>"));
    assert.ok(page.includes("Estamos construyendo nuestro nuevo sitio."));
    assert.ok(page.includes("npm run build scalegridtech.com"));
    assert.ok(page.includes('id="f_email"'), "formulario de contacto");
    assert.ok(!page.includes('href="/#servicios"'), "enlaces del sitio completo");
    for (const [, asset] of page.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)) {
      assert.ok(existsSync(join(DIST, asset)), `asset inexistente: ${asset}`);
    }
  });

  test("la barra de progreso es un elemento, no caracteres de bloque", () => {
    const page = html();
    assert.ok(!/[█░]/.test(page), "caracteres █/░ dependen de la fuente de respaldo");
    assert.match(page, /class="pbar-fill" style="width:78%"/);
    assert.ok(page.includes("78%</span>"), "porcentaje visible");
  });

  test("las líneas de la terminal no reutilizan clases globales del sitio", () => {
    // .ok, por ejemplo, es el mensaje de éxito del formulario y tiene display:none.
    const body = html().match(/<div class="term-body"[^>]*>([\s\S]*?)<div class="pbar">/)[1];
    const classes = [...body.matchAll(/class="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(classes.length, 4);
    for (const c of classes) assert.match(c, /^t-/, `clase "${c}"`);
  });

  test("no se publican las landings", () => {
    for (const p of SERVICE_PAGES) assert.ok(!existsSync(join(DIST, p.slug)), p.slug);
  });

  test(".htaccess manda las landings a / con 302", () => {
    const htaccess = readFileSync(join(DIST, ".htaccess"), "utf8");
    assert.ok(htaccess.includes("^www\\.scalegridtech\\.com$"), "regla de www");
    assert.ok(htaccess.includes("[R=302,L]"));
    for (const p of SERVICE_PAGES) assert.ok(htaccess.includes(p.slug), p.slug);
  });
});
