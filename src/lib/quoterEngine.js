import {
  QUOTER_SERVICES,
  GLOBAL_MODIFIERS,
  getQuoterService,
  getHostingService,
} from "../content/quoter.js";

const MXN_FMT = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });

export function formatMxn(amount) {
  return `$${MXN_FMT.format(Math.round(amount))}`;
}

export function formatMxnRange(min, max, suffix = "MXN + IVA") {
  const rMin = Math.round(min);
  const rMax = Math.round(max);
  if (rMin === rMax) return `${formatMxn(rMin)} ${suffix}`;
  return `${formatMxn(rMin)} – ${formatMxn(rMax)} ${suffix}`;
}

function clampQty(raw, mod) {
  const n = Math.floor(Number(raw) || 0);
  if (n <= 0) return 0;
  const max = mod.kind === "counter" ? (mod.maxQty ?? 10) : 1;
  return Math.min(n, max);
}

// Devuelve qué multiplicadores globales aplican para un servicio dado.
export function getApplicableGlobals(serviceSlug) {
  const svc = getQuoterService(serviceSlug);
  if (!svc || svc.billing === "monthly") return [];
  return GLOBAL_MODIFIERS.filter((g) => !g.excludeServices?.includes(serviceSlug));
}

export function calculateQuote({
  serviceSlug = "landing-pages",
  modules = {},
  globals = {},
  includeHosting = false,
  hostingModules = {},
} = {}) {
  const service = getQuoterService(serviceSlug) ?? QUOTER_SERVICES[0];
  const hostingSvc = getHostingService();
  const isStandaloneHosting = service.billing === "monthly";

  // ── 1. Desarrollo (pago único) ─────────────────────────────────────────────
  let oneTimeMin = 0;
  let oneTimeMax = 0;
  const items = [];
  const appliedModifiers = [];

  if (!isStandaloneHosting) {
    let fixedMin = service.baseMin;
    let fixedMax = service.baseMax;
    const pctModules = [];

    items.push({
      id: "base",
      title: `${service.name} (Base)`,
      qty: 1,
      min: service.baseMin,
      max: service.baseMax,
      isBase: true,
    });

    for (const mod of service.modules) {
      const qty = clampQty(modules[mod.id], mod);
      if (qty <= 0) continue;
      if (mod.pctMin != null) {
        pctModules.push({ mod, qty });
      } else {
        const lineMin = mod.min * qty;
        const lineMax = mod.max * qty;
        fixedMin += lineMin;
        fixedMax += lineMax;
        items.push({
          id: mod.id,
          title: mod.title,
          qty,
          unitLabel: mod.unitLabel,
          min: lineMin,
          max: lineMax,
        });
      }
    }

    // Módulos porcentuales propios del servicio (ej. Portafolio bilingüe +25%..35%)
    let subtotalMin = fixedMin;
    let subtotalMax = fixedMax;
    for (const { mod, qty } of pctModules) {
      const addMin = Math.round(fixedMin * mod.pctMin * qty);
      const addMax = Math.round(fixedMax * mod.pctMax * qty);
      subtotalMin += addMin;
      subtotalMax += addMax;
      items.push({
        id: mod.id,
        title: mod.title,
        qty,
        min: addMin,
        max: addMax,
      });
    }

    // ── 2. Multiplicadores globales (después de base + módulos) ──────────────
    let pctGlobalMin = 0;
    let pctGlobalMax = 0;
    let flatGlobalMin = 0;
    let flatGlobalMax = 0;

    for (const g of getApplicableGlobals(service.slug)) {
      if (g.id === "urgency" && globals.urgency) {
        pctGlobalMin += g.pctMin;
        pctGlobalMax += g.pctMax;
        appliedModifiers.push({ id: g.id, title: g.title, label: g.impactLabel });
      } else if (g.id === "languages") {
        const rawLangs = Math.max(0, Math.min(g.maxQty, Math.floor(Number(globals.languages) || 0)));
        // En Portafolio, el 1er idioma extra ya está cubierto por `pf-bilingual` (+25%..35%).
        const effectiveLangs =
          service.slug === "portafolios-y-sitios-personales" && clampQty(modules["pf-bilingual"], { kind: "toggle" }) > 0
            ? Math.max(0, rawLangs - 1)
            : service.slug === "portafolios-y-sitios-personales" && rawLangs === 1
            ? 0
            : rawLangs;

        if (effectiveLangs > 0) {
          const pct = effectiveLangs * g.pctPerUnit;
          pctGlobalMin += pct;
          pctGlobalMax += pct;
          appliedModifiers.push({
            id: g.id,
            title: `${g.title} (+${effectiveLangs})`,
            label: `+${Math.round(pct * 100)}%`,
          });
        }
      } else if (g.flatMin != null && globals[g.id]) {
        flatGlobalMin += g.flatMin;
        flatGlobalMax += g.flatMax;
        appliedModifiers.push({ id: g.id, title: g.title, label: g.impactLabel });
      }
    }

    oneTimeMin = Math.round(subtotalMin * (1 + pctGlobalMin)) + flatGlobalMin;
    oneTimeMax = Math.round(subtotalMax * (1 + pctGlobalMax)) + flatGlobalMax;
  }

  // ── 3. Continuidad Operativa (Hosting y Mantenimiento mensual) ─────────────
  let monthlyMin = 0;
  let monthlyMax = 0;
  const hostingItems = [];

  if (isStandaloneHosting || includeHosting) {
    monthlyMin = hostingSvc.baseMin;
    monthlyMax = hostingSvc.baseMax;
    hostingItems.push({
      id: "hm-base",
      title: `${hostingSvc.name} (Plan base)`,
      qty: 1,
      min: hostingSvc.baseMin,
      max: hostingSvc.baseMax,
      isBase: true,
    });

    const sourceMap = isStandaloneHosting ? modules : hostingModules;
    for (const mod of hostingSvc.modules) {
      const qty = clampQty(sourceMap[mod.id], mod);
      if (qty <= 0) continue;
      const lineMin = mod.min * qty;
      const lineMax = mod.max * qty;
      monthlyMin += lineMin;
      monthlyMax += lineMax;
      hostingItems.push({
        id: mod.id,
        title: mod.title,
        qty,
        min: lineMin,
        max: lineMax,
      });
    }
  }

  return {
    service,
    isStandaloneHosting,
    oneTime: { min: oneTimeMin, max: oneTimeMax },
    monthly: { min: monthlyMin, max: monthlyMax },
    items,
    modifiers: appliedModifiers,
    hostingItems,
  };
}

export function serializeQuoteForEmail(quoteResult, clientNotes = "") {
  const { service, isStandaloneHosting, oneTime, monthly, items, modifiers, hostingItems } = quoteResult;
  const oneTimeRange = oneTime.min > 0 ? formatMxnRange(oneTime.min, oneTime.max, "MXN + IVA") : "No aplica";
  const monthlyRange = monthly.min > 0 ? formatMxnRange(monthly.min, monthly.max, "MXN/mes + IVA") : "Sin plan mensual";
  const summaryRange = isStandaloneHosting ? monthlyRange : oneTimeRange;

  const lines = [
    `=== PRE-DIAGNÓSTICO DEL COTIZADOR 3D ===`,
    `Servicio principal: ${service.name}`,
  ];

  if (!isStandaloneHosting) {
    lines.push(`Inversión de desarrollo estimada: ${oneTimeRange}`);
    lines.push("", "Módulos seleccionados:");
    for (const it of items) {
      const qTxt = it.qty > 1 ? ` (×${it.qty})` : "";
      lines.push(`  • ${it.title}${qTxt}: ${formatMxnRange(it.min, it.max, "MXN")}`);
    }
    if (modifiers.length > 0) {
      lines.push("", "Factores globales aplicados:");
      for (const m of modifiers) lines.push(`  • ${m.title}: ${m.label}`);
    }
  }

  if (hostingItems.length > 0) {
    lines.push("", `Continuidad operativa (mensual): ${monthlyRange}`);
    for (const h of hostingItems) {
      lines.push(`  • ${h.title}: ${formatMxnRange(h.min, h.max, "MXN/mes")}`);
    }
  }

  if (clientNotes.trim()) {
    lines.push("", "Notas del cliente:", clientNotes.trim());
  }

  const rawJson = JSON.stringify({
    serviceSlug: service.slug,
    serviceName: service.name,
    oneTime,
    monthly,
    items: items.map(({ id, title, qty, min, max }) => ({ id, title, qty, min, max })),
    modifiers,
    hostingItems: hostingItems.map(({ id, title, qty, min, max }) => ({ id, title, qty, min, max })),
  });

  return {
    serviceName: service.formService,
    summaryRange,
    oneTimeRange,
    monthlyRange,
    textSummary: lines.join("\n"),
    rawJson,
  };
}
