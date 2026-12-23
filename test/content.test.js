import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVICE_PAGES, FORM_SERVICES, getServicePage } from "../src/content/services.js";
import { HOME_FAQ } from "../src/content/faq.js";

const SLUGS = [
  "sitios-web-corporativos",
  "landing-pages",
  "portafolios-y-sitios-personales",
  "micrositios-y-eventos",
  "blogs-y-sitios-de-contenido",
  "hosting-y-mantenimiento",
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

test("hay 6 landings con los slugs acordados, en orden", () => {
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
  assert.equal(new Set(SERVICE_PAGES.map((p) => p.title)).size, 6);
  assert.equal(new Set(SERVICE_PAGES.map((p) => p.description)).size, 6);
});

test("getServicePage busca por slug", () => {
  assert.equal(getServicePage("landing-pages").name, "Landing pages");
  assert.equal(getServicePage("nope"), undefined);
});

test("la FAQ de la home tiene sus 6 preguntas clave", () => {
  assert.equal(HOME_FAQ.length, 6);
});

test("el contenido no inventa plazos y solo usa precios base oficiales en MXN", () => {
  const allowedPrices = new Set(["$8,000", "$10,000", "$15,000", "$18,000", "$25,000", "$1,500"]);
  for (const p of SERVICE_PAGES) {
    for (const t of texts(p)) {
      assert.doesNotMatch(t, /\d+\s*(días|semanas)/i, `${p.slug}: "${t}"`);
      for (const m of t.matchAll(/\$[\d,]+/g)) {
        assert.ok(allowedPrices.has(m[0]), `${p.slug}: precio no oficial "${m[0]}"`);
      }
    }
  }
});

test("los servicios desactivados no tienen página ni opción de formulario", () => {
  for (const slug of ["tiendas-en-linea", "sitios-para-negocios-locales"]) assert.equal(getServicePage(slug), undefined, slug);
  assert.ok(!FORM_SERVICES.includes("Tienda en línea"));
  assert.ok(!FORM_SERVICES.includes("Sitio para negocio local"));
});

test("la numeración SVC_NN de los servicios activos es consecutiva", () => {
  assert.deepEqual(SERVICE_PAGES.map((p) => p.num), SERVICE_PAGES.map((_, i) => `SVC_0${i + 1}`));
});
