import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVICE_PAGES } from "../src/content/services.js";
import { QUOTER_SERVICES, GLOBAL_MODIFIERS, QUOTER_FAQ, getQuoterService } from "../src/content/quoter.js";
import { calculateQuote, formatMxnRange, serializeQuoteForEmail } from "../src/lib/quoterEngine.js";

test("QUOTER_SERVICES cubre los 6 servicios activos con sus precios base del documento", () => {
  const activeSlugs = new Set(SERVICE_PAGES.map((p) => p.slug));
  const quoterSlugs = new Set(QUOTER_SERVICES.map((s) => s.slug));
  assert.deepEqual(quoterSlugs, activeSlugs);

  const expectedBases = {
    "landing-pages": 8000,
    "portafolios-y-sitios-personales": 10000,
    "micrositios-y-eventos": 15000,
    "blogs-y-sitios-de-contenido": 18000,
    "sitios-web-corporativos": 25000,
    "hosting-y-mantenimiento": 1500,
  };

  for (const s of QUOTER_SERVICES) {
    assert.equal(s.baseMin, expectedBases[s.slug], s.slug);
    assert.equal(s.baseMax, expectedBases[s.slug], s.slug);
    assert.ok(Array.isArray(s.baseBlocks) && s.baseBlocks.length >= 3, `${s.slug}: baseBlocks`);
    assert.ok(Array.isArray(s.modules) && s.modules.length >= 3, `${s.slug}: modules`);
  }
  assert.equal(getQuoterService("hosting-y-mantenimiento").billing, "monthly");
  assert.equal(GLOBAL_MODIFIERS.length, 4);
  assert.ok(QUOTER_FAQ.length >= 4);
});

test("cotización base de Landing Page sin extras da $8,000 MXN exactos y $0 mensual", () => {
  const q = calculateQuote({ serviceSlug: "landing-pages" });
  assert.deepEqual(q.oneTime, { min: 8000, max: 8000 });
  assert.deepEqual(q.monthly, { min: 0, max: 0 });
  assert.equal(formatMxnRange(q.oneTime.min, q.oneTime.max), "$8,000 MXN + IVA");
});

test("suma drivers fijos y por cantidad en Landing Page y formatea rango dinámico", () => {
  const q = calculateQuote({
    serviceSlug: "landing-pages",
    modules: {
      "lp-copy": 1, // +2500..4500
      "lp-crm": 1,  // +2000..4000
      "lp-ab": 2,   // 2 * 2500 = +5000
    },
  });
  assert.deepEqual(q.oneTime, { min: 17500, max: 21500 });
  assert.equal(formatMxnRange(q.oneTime.min, q.oneTime.max), "$17,500 – $21,500 MXN + IVA");
});

test("aplica multiplicadores globales después de base + módulos y evita cobro doble en Landing y Portafolio", () => {
  // En Landing Page, `material` global se ignora porque existe `lp-copy`.
  const lp = calculateQuote({
    serviceSlug: "landing-pages",
    modules: { "lp-ab": 2 }, // 8000 + 5000 = 13000
    globals: { urgency: true, material: true, branding: true },
  });
  // urgency: +25%..+40% sobre 13000 => 16250..18200; branding: +4500..9000 => 20750..27200
  assert.deepEqual(lp.oneTime, { min: 20750, max: 27200 });

  // En Portafolio, `pf-bilingual` aplica +25%..35% y `languages: 1` no cobra doble;
  // un 3er idioma (`languages: 2`) sí agrega +30% extra.
  const pf2 = calculateQuote({
    serviceSlug: "portafolios-y-sitios-personales",
    modules: { "pf-agenda": 1, "pf-bilingual": 1 }, // (10000 + 1500) * 1.25..1.35 = 14375..15525
    globals: { languages: 1 },
  });
  assert.deepEqual(pf2.oneTime, { min: 14375, max: 15525 });

  const pf3 = calculateQuote({
    serviceSlug: "portafolios-y-sitios-personales",
    modules: { "pf-agenda": 1, "pf-bilingual": 1 },
    globals: { languages: 2 }, // 3er idioma => +30% sobre subtotal
  });
  assert.deepEqual(pf3.oneTime, {
    min: Math.round(14375 * 1.3),
    max: Math.round(15525 * 1.3),
  });
});

test("separa pago único de continuidad mensual (como complemento o como servicio principal)", () => {
  const combo = calculateQuote({
    serviceSlug: "sitios-web-corporativos",
    modules: { "co-pages": 3 }, // 25000 + 3*(1800..2800) = 30400..33400
    includeHosting: true,
    hostingModules: { "hm-traffic": 1, "hm-sla": 1 }, // 1500 + 800..1500 + 700..1200 = 3000..4200
  });
  assert.deepEqual(combo.oneTime, { min: 30400, max: 33400 });
  assert.deepEqual(combo.monthly, { min: 3000, max: 4200 });

  const onlyHosting = calculateQuote({
    serviceSlug: "hosting-y-mantenimiento",
    modules: { "hm-hours": 1 }, // 1500 + 1500..3000 = 3000..4500
    globals: { urgency: true, branding: true }, // ignorados en plan mensual puro
  });
  assert.deepEqual(onlyHosting.oneTime, { min: 0, max: 0 });
  assert.deepEqual(onlyHosting.monthly, { min: 3000, max: 4500 });
});

test("acota cantidades fuera de rango y serializa el resumen para Web3Forms", () => {
  const q = calculateQuote({
    serviceSlug: "landing-pages",
    modules: { "lp-ab": 99, "lp-crm": -3 }, // lp-ab se acota a maxQty=4 (4*2500=10000)
    includeHosting: true,
  });
  assert.deepEqual(q.oneTime, { min: 18000, max: 18000 });
  assert.deepEqual(q.monthly, { min: 1500, max: 1500 });

  const payload = serializeQuoteForEmail(q, "Necesito lanzar campaña en Google Ads.");
  assert.ok(payload.oneTimeRange.includes("$18,000"));
  assert.ok(payload.monthlyRange.includes("$1,500"));
  assert.ok(payload.textSummary.includes("Google Ads"));
  const parsed = JSON.parse(payload.rawJson);
  assert.equal(parsed.serviceSlug, "landing-pages");
  assert.equal(parsed.oneTime.min, 18000);
  assert.equal(parsed.monthly.min, 1500);
});
