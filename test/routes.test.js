import { test } from "node:test";
import assert from "node:assert/strict";
import { getRoutes, findRoute } from "../src/routes.js";

// Sitio completo y modo próximamente, sin depender del interruptor de config.js.
const SITE = getRoutes(false);
const SOON = getRoutes(true);

test("hay 9 rutas: home y las 8 landings con barra final", () => {
  assert.equal(SITE.length, 9);
  assert.equal(SITE[0].path, "/");
  assert.equal(SITE[0].service, undefined);
  for (const r of SITE.slice(1)) assert.equal(r.path, `/${r.service}/`);
});

test("findRoute tolera barra final y mayúsculas", () => {
  for (const p of ["/tiendas-en-linea", "/tiendas-en-linea/", "/TIENDAS-EN-LINEA/", "/tiendas-en-linea/index.html"]) {
    assert.equal(findRoute(p, SITE).service, "tiendas-en-linea", p);
  }
});

test("findRoute manda la ruta vacía a la home y las desconocidas al 404", () => {
  assert.equal(findRoute("/no-existe/", SITE).notFound, true);
  assert.equal(findRoute("/404.html", SITE).notFound, true);
  assert.equal(findRoute("", SITE).path, "/");
});

test("la metadata de la home respeta los límites", () => {
  assert.ok(SITE[0].title.length <= 60, `title de ${SITE[0].title.length}`);
  assert.ok(SITE[0].description.length <= 155, `description de ${SITE[0].description.length}`);
});

test("modo próximamente: una sola ruta / con su metadata", () => {
  assert.equal(SOON.length, 1);
  const [r] = SOON;
  assert.equal(r.path, "/");
  assert.equal(r.comingSoon, true);
  assert.equal(r.title, "ScaleGrid Tech | Desarrollo web en Ciudad Juárez");
  assert.equal(r.description, "Nuestro nuevo sitio está en construcción. Desarrollamos landing pages, sitios corporativos y tiendas en línea. Cuéntanos tu proyecto.");
  assert.ok(r.title.length <= 60 && r.description.length <= 155);
});

test("modo próximamente: cualquier ruta muestra la página próximamente", () => {
  for (const p of ["/", "/tiendas-en-linea/", "/x"]) assert.equal(findRoute(p, SOON).comingSoon, true, p);
});

test("modo mantenimiento: una sola ruta /, sin indexar, y tiene prioridad sobre próximamente", () => {
  for (const routes of [getRoutes(false, true), getRoutes(true, true)]) {
    assert.equal(routes.length, 1);
    assert.equal(routes[0].maintenance, true);
    assert.equal(routes[0].noindex, true);
    for (const p of ["/", "/tiendas-en-linea/", "/x"]) assert.equal(findRoute(p, routes).maintenance, true, p);
  }
});
