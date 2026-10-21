import { test } from "node:test";
import assert from "node:assert/strict";
import { ROUTES, findRoute } from "../src/routes.js";

test("hay 6 rutas: home y las 5 landings con barra final", () => {
  assert.equal(ROUTES.length, 6);
  assert.equal(ROUTES[0].path, "/");
  assert.equal(ROUTES[0].service, undefined);
  for (const r of ROUTES.slice(1)) assert.equal(r.path, `/${r.service}/`);
});

test("findRoute tolera barra final y mayúsculas", () => {
  for (const p of ["/tiendas-en-linea", "/tiendas-en-linea/", "/TIENDAS-EN-LINEA/", "/tiendas-en-linea/index.html"]) {
    assert.equal(findRoute(p).service, "tiendas-en-linea", p);
  }
});

test("findRoute cae en la home ante rutas desconocidas o vacías", () => {
  assert.equal(findRoute("/no-existe/").path, "/");
  assert.equal(findRoute("").path, "/");
});

test("la metadata de la home respeta los límites", () => {
  assert.ok(ROUTES[0].title.length <= 60, `title de ${ROUTES[0].title.length}`);
  assert.ok(ROUTES[0].description.length <= 155, `description de ${ROUTES[0].description.length}`);
});
