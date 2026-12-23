import { test } from "node:test";
import assert from "node:assert/strict";
import { getRoutes, findRoute } from "../src/routes.js";
import { headTags, jsonLd, sitemapXml, serializeJsonLd, comingSoonRedirects } from "../src/seo.js";
import { SERVICE_PAGES, getServicePage } from "../src/content/services.js";

const ROUTES = getRoutes(false);
const SOON = getRoutes(true)[0];
const LD_RE = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;

test("headTags incluye canonical, OpenGraph completo y Twitter Cards", () => {
  const html = headTags(findRoute("/landing-pages/", ROUTES));
  assert.ok(html.includes('<link rel="canonical" href="https://scalegridtech.com/landing-pages/">'));
  assert.ok(html.includes('<meta property="og:site_name" content="ScaleGrid Tech">'));
  assert.ok(html.includes('<meta property="og:image" content="https://scalegridtech.com/og-image.jpg">'));
  assert.ok(html.includes('<meta property="og:url" content="https://scalegridtech.com/landing-pages/">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.ok(html.includes('<meta name="twitter:image" content="https://scalegridtech.com/og-image.jpg">'));
});

test("headTags escapa caracteres especiales", () => {
  const html = headTags({ path: "/", title: 'A & "B" <C>', description: "x" });
  assert.ok(html.includes("A &amp; &quot;B&quot; &lt;C&gt;"));
  assert.ok(!html.includes("<C>"));
});

test("el JSON-LD de cada ruta es JSON válido", () => {
  for (const r of ROUTES) {
    const blocks = [...headTags(r).matchAll(LD_RE)].map((m) => m[1]);
    const expected = r.path === "/" ? 2 : 3;
    assert.equal(blocks.length, expected, r.path);
    for (const b of blocks) assert.doesNotThrow(() => JSON.parse(b), r.path);
  }
});

test("serializeJsonLd no permite cerrar el <script>", () => {
  const out = serializeJsonLd({ a: "</script><b>" });
  assert.ok(!out.includes("</script"));
  assert.deepEqual(JSON.parse(out), { a: "</script><b>" });
});

test("jsonLd de la home: ProfessionalService local con catálogo + FAQPage", () => {
  const ld = jsonLd(ROUTES[0]);
  assert.deepEqual(ld.map((o) => o["@type"]), ["ProfessionalService", "FAQPage"]);
  assert.equal(ld[1].mainEntity.length, 6);
  assert.equal(ld[0].url, "https://scalegridtech.com/");
  assert.ok(ld[0].priceRange.includes("MXN"));
  assert.equal(ld[0].areaServed, "MX");
  assert.equal(ld[0].hasOfferCatalog.itemListElement.length, 6);
  assert.deepEqual(ld[0].address, {
    "@type": "PostalAddress",
    addressLocality: "Ciudad Juárez",
    addressRegion: "Chihuahua",
    addressCountry: "MX",
  });
});

test("jsonLd de una landing: Service con oferta + FAQPage + BreadcrumbList", () => {
  const route = findRoute("/landing-pages/", ROUTES);
  const page = getServicePage("landing-pages");
  const ld = jsonLd(route);
  assert.deepEqual(ld.map((o) => o["@type"]), ["Service", "FAQPage", "BreadcrumbList"]);
  assert.equal(ld[0].name, page.name);
  assert.equal(ld[0].url, "https://scalegridtech.com/landing-pages/");
  assert.equal(ld[0].provider["@type"], "ProfessionalService");
  assert.equal(ld[0].offers.priceCurrency, "MXN");
  assert.equal(ld[0].offers.price, "8000");
  assert.equal(ld[1].mainEntity.length, page.faq.length);
  assert.equal(ld[2].itemListElement.length, 2);
});

test("jsonLd del cotizador: WebApplication + FAQPage + BreadcrumbList", () => {
  const route = findRoute("/cotizador/", ROUTES);
  const ld = jsonLd(route);
  assert.deepEqual(ld.map((o) => o["@type"]), ["WebApplication", "FAQPage", "BreadcrumbList"]);
  assert.equal(ld[0].url, "https://scalegridtech.com/cotizador/");
});

test("sitemapXml lista las 8 URLs absolutas", () => {
  const locs = [...sitemapXml(ROUTES).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 8);
  for (const l of locs) assert.ok(l.startsWith("https://scalegridtech.com/"), l);
});

test("modo próximamente: JSON-LD solo con ProfessionalService", () => {
  assert.deepEqual(jsonLd(SOON).map((o) => o["@type"]), ["ProfessionalService"]);
  assert.ok(headTags(SOON).includes('<link rel="canonical" href="https://scalegridtech.com/">'));
});

test("modo próximamente: sitemap con una sola URL", () => {
  assert.equal([...sitemapXml(getRoutes(true)).matchAll(/<loc>/g)].length, 1);
});

test("comingSoonRedirects manda cotizador y las 6 landings a / con 302", () => {
  const rules = comingSoonRedirects();
  assert.ok(rules.includes("<IfModule mod_rewrite.c>"));
  assert.ok(rules.includes("https://scalegridtech.com/ [R=302,L]"));
  assert.ok(rules.includes("cotizador"));
  for (const p of SERVICE_PAGES) assert.ok(rules.includes(p.slug), p.slug);
});

test("mantenimiento y 404 no se indexan ni llevan canonical o JSON-LD", () => {
  for (const route of [getRoutes(false, true)[0], findRoute("/no-existe/", ROUTES)]) {
    const html = headTags(route);
    assert.ok(html.includes('<meta name="robots" content="noindex">'));
    assert.ok(!html.includes("canonical"));
    assert.ok(!html.includes("ld+json"));
  }
});

test("el sitemap no incluye la página 404", () => {
  assert.ok(!sitemapXml(ROUTES).includes("404"));
});
