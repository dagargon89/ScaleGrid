import { test } from "node:test";
import assert from "node:assert/strict";
import { ROUTES, findRoute } from "../src/routes.js";
import { headTags, jsonLd, sitemapXml, serializeJsonLd } from "../src/seo.js";
import { getServicePage } from "../src/content/services.js";

const LD_RE = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;

test("headTags incluye canonical y og:image absolutos", () => {
  const html = headTags(findRoute("/landing-pages/"));
  assert.ok(html.includes('<link rel="canonical" href="https://scalegridtech.com/landing-pages/">'));
  assert.ok(html.includes('<meta property="og:image" content="https://scalegridtech.com/logo.png">'));
  assert.ok(html.includes('<meta property="og:url" content="https://scalegridtech.com/landing-pages/">'));
});

test("headTags escapa caracteres especiales", () => {
  const html = headTags({ path: "/", title: 'A & "B" <C>', description: "x" });
  assert.ok(html.includes("A &amp; &quot;B&quot; &lt;C&gt;"));
  assert.ok(!html.includes("<C>"));
});

test("el JSON-LD de cada ruta es JSON válido", () => {
  for (const r of ROUTES) {
    const blocks = [...headTags(r).matchAll(LD_RE)].map((m) => m[1]);
    assert.equal(blocks.length, 2, r.path);
    for (const b of blocks) assert.doesNotThrow(() => JSON.parse(b), r.path);
  }
});

test("serializeJsonLd no permite cerrar el <script>", () => {
  const out = serializeJsonLd({ a: "</script><b>" });
  assert.ok(!out.includes("</script"));
  assert.deepEqual(JSON.parse(out), { a: "</script><b>" });
});

test("jsonLd de la home: ProfessionalService + FAQPage", () => {
  const ld = jsonLd(ROUTES[0]);
  assert.deepEqual(ld.map((o) => o["@type"]), ["ProfessionalService", "FAQPage"]);
  assert.equal(ld[1].mainEntity.length, 5);
  assert.equal(ld[0].url, "https://scalegridtech.com/");
  assert.deepEqual(ld[0].address, {
    "@type": "PostalAddress",
    addressLocality: "Ciudad Juárez",
    addressRegion: "Chihuahua",
    addressCountry: "MX",
  });
});

test("jsonLd de una landing: Service + FAQPage con sus respuestas", () => {
  const route = findRoute("/tiendas-en-linea/");
  const page = getServicePage("tiendas-en-linea");
  const ld = jsonLd(route);
  assert.deepEqual(ld.map((o) => o["@type"]), ["Service", "FAQPage"]);
  assert.equal(ld[0].name, page.name);
  assert.equal(ld[0].url, "https://scalegridtech.com/tiendas-en-linea/");
  assert.equal(ld[0].provider["@type"], "ProfessionalService");
  assert.equal(ld[1].mainEntity.length, page.faq.length);
  assert.equal(ld[1].mainEntity[0].name, page.faq[0][0]);
  assert.equal(ld[1].mainEntity[0].acceptedAnswer.text, page.faq[0][1]);
});

test("sitemapXml lista las 6 URLs absolutas", () => {
  const locs = [...sitemapXml().matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 6);
  for (const l of locs) assert.ok(l.startsWith("https://scalegridtech.com/"), l);
});
