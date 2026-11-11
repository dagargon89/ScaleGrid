import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVICE_PAGES, FORM_SERVICES, getServicePage } from "../src/content/services.js";
import { HOME_FAQ } from "../src/content/faq.js";

const SLUGS = [
  "sitios-web-corporativos",
  "landing-pages",
  "tiendas-en-linea",
  "sitios-para-negocios-locales",
  "hosting-y-mantenimiento",
  "portafolios-y-sitios-personales",
  "micrositios-y-eventos",
  "blogs-y-sitios-de-contenido",
];

// Todos los textos de una página, aplanados.
function texts(page) {
  return [
    page.slug, page.num, page.name, page.title, page.description, page.h1, page.lead,
    page.formService, page.cardText,
    ...page.audience.flatMap((a) => [a.k, a.title, a.text]),
    ...page.includes,
    ...page.faq.flat(),
  ];
}

test("hay 8 landings con los slugs acordados, en orden", () => {
  assert.deepEqual(SERVICE_PAGES.map((p) => p.slug), SLUGS);
});

test("cada landing respeta límites de metadata y de secciones", () => {
  for (const p of SERVICE_PAGES) {
    assert.ok(p.title.length <= 60, `${p.slug}: title de ${p.title.length} caracteres`);
    assert.ok(p.description.length <= 155, `${p.slug}: description de ${p.description.length} caracteres`);
    assert.ok(p.audience.length >= 3 && p.audience.length <= 4, `${p.slug}: audience`);
    assert.ok(p.includes.length >= 6 && p.includes.length <= 8, `${p.slug}: includes`);
    assert.ok(p.faq.length >= 4 && p.faq.length <= 5, `${p.slug}: faq`);
    assert.ok(FORM_SERVICES.includes(p.formService), `${p.slug}: formService "${p.formService}"`);
    for (const t of texts(p)) assert.ok(typeof t === "string" && t.trim().length > 0, `${p.slug}: texto vacío`);
  }
});

test("title y description son únicos entre landings", () => {
  assert.equal(new Set(SERVICE_PAGES.map((p) => p.title)).size, 8);
  assert.equal(new Set(SERVICE_PAGES.map((p) => p.description)).size, 8);
});

test("getServicePage busca por slug", () => {
  assert.equal(getServicePage("tiendas-en-linea").name, "Tiendas en línea");
  assert.equal(getServicePage("nope"), undefined);
});

test("la FAQ de la home conserva sus 5 preguntas", () => {
  assert.equal(HOME_FAQ.length, 5);
});

test("el contenido no inventa precios ni plazos", () => {
  for (const p of SERVICE_PAGES) {
    for (const t of texts(p)) {
      assert.doesNotMatch(t, /\$|MXN|\d+\s*(días|semanas)/i, `${p.slug}: "${t}"`);
    }
  }
});
