import { useEffect, useMemo, useRef, useState } from "react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "../config";
import {
  QUOTER_H1,
  QUOTER_TEMPLATES,
  QUOTER_FAQ,
  getQuoterService,
  getHostingService,
} from "../content/quoter";
import {
  calculateQuote,
  formatMxnRange,
  serializeQuoteForEmail,
} from "../lib/quoterEngine";
import { sendContact } from "../lib/sendContact";
import LiveSitePreview from "../components/quoter/LiveSitePreview";
import Faq from "../components/Faq";
import "../styles/quoter.css";

const WHEN = ["Lo antes posible", "En 1 a 2 meses", "En más de 2 meses", "Solo estoy explorando"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_GLOBALS = { urgency: false, material: false, languages: 0, branding: false };

const STEPS = [
  { id: 1, label: "Objetivo" },
  { id: 2, label: "Tu punto de partida" },
  { id: 3, label: "Extras" },
  { id: 4, label: "Resumen" },
];

// Traducción a lenguaje cotidiano para que cualquier dueño de negocio entienda cada extra.
const PLAIN_MODULE_COPY = {
  "lp-copy": {
    title: "Que nosotros escribamos los textos",
    desc: "Redactamos titulares claros y mensajes pensados para convencer a tus clientes.",
  },
  "lp-motion": {
    title: "Animaciones visuales llamativas",
    desc: "Efectos suaves al bajar por la página y detalles interactivos para destacar tu marca.",
  },
  "lp-crm": {
    title: "Enviar prospectos a tu sistema de ventas",
    desc: "Conecta los formularios directo a HubSpot, tu CRM o una hoja automatizada.",
  },
  "lp-ab": {
    title: "Versiones extra para probar anuncios",
    desc: "Duplica la página con otra oferta o titular para ver cuál te genera más clientes.",
  },
  "pf-cms": {
    title: "Panel para subir proyectos tú mismo",
    desc: "Agrega o cambia fotos y trabajos en minutos sin depender de un programador.",
  },
  "pf-filters": {
    title: "Buscador y filtros por categoría",
    desc: "Permite que tus clientes encuentren rápido el tipo de trabajo que les interesa.",
  },
  "pf-agenda": {
    title: "Agenda para reservar citas en línea",
    desc: "Los interesados eligen día y hora disponible directo en tu sitio.",
  },
  "pf-bilingual": {
    title: "Versión en español e inglés",
    desc: "Todo tu portafolio en ambos idiomas para atender clientes de México y EE. UU.",
  },
  "ev-tickets": {
    title: "Cobrar boletos o inscripciones en línea",
    desc: "Recibe pagos con tarjeta o transferencia directo desde la página del evento.",
  },
  "ev-qr": {
    title: "Enviar pases con código QR",
    desc: "Cada asistente recibe su acceso único por correo listo para mostrar en la entrada.",
  },
  "ev-agenda": {
    title: "Programa filtrable por día o sala",
    desc: "Ideal si tu congreso tiene varias charlas al mismo tiempo.",
  },
  "ev-certs": {
    title: "Constancias PDF automáticas",
    desc: "Genera y entrega certificados personalizados al terminar el evento.",
  },
  "bl-authors": {
    title: "Varios autores y revisión editorial",
    desc: "Cada integrante tiene su perfil y permisos antes de publicar un artículo.",
  },
  "bl-newsletter": {
    title: "Registro para boletín por correo",
    desc: "Reúne lectores interesados y envíales tus nuevos artículos automáticamente.",
  },
  "bl-paywall": {
    title: "Artículos exclusivos o membresías",
    desc: "Restringe cierto contenido solo para suscriptores registrados o de pago.",
  },
  "bl-migration": {
    title: "Traer tus artículos desde tu sitio anterior",
    desc: "Mudamos tu archivo desde WordPress u otra plataforma cuidando tu lugar en Google.",
  },
  "co-pages": {
    title: "Páginas adicionales",
    desc: "Suma secciones dedicadas por servicio, sucursal, industria o producto.",
  },
  "co-cms-adv": {
    title: "Sección especial administrable",
    desc: "Por ejemplo: bolsa de trabajo, mapa de sucursales o catálogo descargable.",
  },
  "co-erp": {
    title: "Conectar con sistemas internos o facturación",
    desc: "Enlace con ERP, CRM empresarial, Odoo, SAP o facturación electrónica.",
  },
  "co-compliance": {
    title: "Accesibilidad y seguridad institucional",
    desc: "Cumplimiento de accesibilidad web, avisos de privacidad y protección reforzada.",
  },
  "hm-traffic": {
    title: "Mayor capacidad y respaldos diarios",
    desc: "Pensado para sitios con muchas visitas que necesitan copias todos los días.",
  },
  "hm-hours": {
    title: "Bolsa mensual de mejoras (4 a 8 h)",
    desc: "Para pedir cambios frecuentes, nuevas secciones o ajustes cada mes.",
  },
  "hm-sla": {
    title: "Atención prioritaria (< 4 h)",
    desc: "Respuesta rápida ante urgencias, incluso fuera de horario laboral.",
  },
};

function useAnimatedInt(target) {
  const [val, setVal] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const start = currentRef.current;
    const diff = target - start;
    if (diff === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentRef.current = target;
      setVal(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 260;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(start + diff * eased);
      currentRef.current = next;
      setVal(next);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return val;
}

function moduleImpactText(mod, suffix = "") {
  if (mod.pctMin != null) {
    return `+${Math.round(mod.pctMin * 100)}% a ${Math.round(mod.pctMax * 100)}%`;
  }
  const unit = mod.unitLabel ? ` / ${mod.unitLabel}` : suffix;
  return `+${formatMxnRange(mod.min, mod.max, unit).trim()}`;
}

export default function QuoterPage() {
  const [step, setStep] = useState(1);
  const [templateId, setTemplateId] = useState(QUOTER_TEMPLATES[0].id);
  const [serviceSlug, setServiceSlug] = useState(QUOTER_TEMPLATES[0].serviceSlug);
  const [modules, setModules] = useState(QUOTER_TEMPLATES[0].modules);
  const [globals, setGlobals] = useState(QUOTER_TEMPLATES[0].globals);
  const [includeHosting, setIncludeHosting] = useState(false);
  const [hostingModules, setHostingModules] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [lastAddedId, setLastAddedId] = useState(null);

  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);
  const topRef = useRef(null);

  const service = getQuoterService(serviceSlug) ?? getQuoterService("landing-pages");
  const hostingSvc = getHostingService();
  const activeTemplate = QUOTER_TEMPLATES.find((t) => t.id === templateId) ?? QUOTER_TEMPLATES[0];

  const isLanding = service.slug === "landing-pages";
  const isPortfolio = service.slug === "portafolios-y-sitios-personales";
  const isMonthlyOnly = service.billing === "monthly";

  const quote = useMemo(
    () =>
      calculateQuote({
        serviceSlug: service.slug,
        modules,
        globals,
        includeHosting,
        hostingModules,
      }),
    [service.slug, modules, globals, includeHosting, hostingModules]
  );

  const animOneMin = useAnimatedInt(quote.oneTime.min);
  const animOneMax = useAnimatedInt(quote.oneTime.max);
  const animMonMin = useAnimatedInt(quote.monthly.min);
  const animMonMax = useAnimatedInt(quote.monthly.max);

  // Preseleccionar plantilla si viene ?servicio=<slug> desde la home o una landing.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qSlug = params.get("servicio");
    if (!qSlug) return;
    const match = QUOTER_TEMPLATES.find((t) => t.serviceSlug === qSlug);
    if (match) {
      applyTemplate(match, false);
      setStep(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function scrollTop() {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function applyTemplate(tpl, updateUrl = true) {
    setTemplateId(tpl.id);
    setServiceSlug(tpl.serviceSlug);
    setModules({ ...tpl.modules });
    setGlobals({ ...EMPTY_GLOBALS, ...tpl.globals });
    setIncludeHosting(Boolean(tpl.includeHosting));
    setHostingModules({});
    setLastAddedId(null);
    setSent(false);
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("servicio", tpl.serviceSlug);
      window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
    }
  }

  function goToStep(nextStep) {
    const clamped = Math.max(1, Math.min(4, nextStep));
    setStep(clamped);
    scrollTop();
  }

  // Sincronización de preguntas sencillas del Paso 2 con el motor real de cálculo.
  const needsContentHelp = isLanding ? Boolean(modules["lp-copy"]) : Boolean(globals.material);
  function setContentHelp(needHelp) {
    if (isLanding) {
      setModules((prev) => ({ ...prev, "lp-copy": needHelp ? 1 : 0 }));
      setLastAddedId(needHelp ? "lp-copy" : null);
    } else {
      setGlobals((prev) => ({ ...prev, material: needHelp }));
    }
  }

  const langChoice = isPortfolio
    ? modules["pf-bilingual"]
      ? globals.languages >= 2
        ? 2
        : 1
      : 0
    : Math.min(2, Number(globals.languages) || 0);

  function setLangChoice(level) {
    if (isPortfolio) {
      if (level === 0) {
        setModules((prev) => ({ ...prev, "pf-bilingual": 0 }));
        setGlobals((prev) => ({ ...prev, languages: 0 }));
      } else if (level === 1) {
        setModules((prev) => ({ ...prev, "pf-bilingual": 1 }));
        setGlobals((prev) => ({ ...prev, languages: 0 }));
      } else {
        setModules((prev) => ({ ...prev, "pf-bilingual": 1 }));
        setGlobals((prev) => ({ ...prev, languages: 2 }));
      }
      setLastAddedId(level > 0 ? "pf-bilingual" : null);
    } else {
      setGlobals((prev) => ({ ...prev, languages: level }));
    }
  }

  function toggleModule(modId, isHostingAddon = false) {
    if (isHostingAddon) {
      setIncludeHosting(true);
      setHostingModules((prev) => ({ ...prev, [modId]: prev[modId] ? 0 : 1 }));
      setLastAddedId("hosting-addon");
      return;
    }
    setModules((prev) => ({ ...prev, [modId]: prev[modId] ? 0 : 1 }));
    setLastAddedId(modId);
  }

  function setModuleQty(modId, qty, isHostingAddon = false) {
    const clean = Math.max(0, qty);
    if (isHostingAddon) {
      setHostingModules((prev) => ({ ...prev, [modId]: clean }));
      return;
    }
    setModules((prev) => ({ ...prev, [modId]: clean }));
    setLastAddedId(clean > 0 ? modId : null);
  }

  // En Paso 3 ocultamos módulos que ya se respondieron en el Paso 2 para no repetir preguntas.
  const step3Modules = service.modules.filter((m) => {
    if (isLanding && m.id === "lp-copy") return false;
    if (isPortfolio && m.id === "pf-bilingual") return false;
    return true;
  });

  const whatsappHref = useMemo(() => {
    if (!WHATSAPP_NUMBER) return "";
    const priceText = quote.isStandaloneHosting
      ? formatMxnRange(quote.monthly.min, quote.monthly.max, "MXN/mes + IVA")
      : formatMxnRange(quote.oneTime.min, quote.oneTime.max, "MXN + IVA");
    const hostingLine =
      !quote.isStandaloneHosting && quote.monthly.min > 0
        ? `\nHosting mensual: ${formatMxnRange(quote.monthly.min, quote.monthly.max, "MXN/mes + IVA")}`
        : "";
    const msg = `Hola ScaleGrid Tech, armé mi cotización en línea:\nPlantilla: ${activeTemplate.title}\nServicio: ${service.name}\nEstimado: ${priceText}${hostingLine}\n¿Me ayudan con la propuesta formal?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }, [activeTemplate.title, quote, service.name]);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    const name = (f.name || "").trim();
    const email = (f.email || "").trim();
    const notes = (f.notes || "").trim();

    if (!name || !EMAIL_RE.test(email)) {
      setSent(false);
      setError("Completa tu nombre y un correo electrónico válido.");
      return;
    }
    setError(null);

    if (f.website) {
      form.reset();
      setSent(true);
      return;
    }

    const extraNotes = [`Plantilla elegida: ${activeTemplate.title}`, notes].filter(Boolean).join("\n");
    const serialized = serializeQuoteForEmail(quote, extraNotes);
    setSending(true);
    try {
      await sendContact({
        name,
        company: (f.company || "").trim(),
        email,
        service: serialized.serviceName,
        when: f.when,
        message: serialized.textSummary,
        quote: serialized,
      });
      form.reset();
      setSent(true);
    } catch (err) {
      console.error("No se pudo enviar la cotización:", err);
      setSent(false);
      setError(
        <>
          No pudimos enviar tu cotización. Escríbenos directo a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </>
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="q-hero qw-hero" ref={topRef}>
        <div className="grid" aria-hidden="true"></div>
        <div className="glow" aria-hidden="true"></div>
        <div className="q-wide-wrap q-hero-inner">
          <div className="qw-hero-copy">
            <span className="tagline">Cotizador en línea · Precios en MXN + IVA · Factura CFDI</span>
            <h1>{QUOTER_H1}</h1>
            <p className="lead">
              Sin tecnicismos ni compromiso. Elige una plantilla según lo que necesita tu negocio, responde 4 preguntas sencillas y obtén tu rango estimado al instante.
            </p>
          </div>

          <nav className="qw-stepper" aria-label="Pasos del cotizador">
            {STEPS.map((s) => {
              const isCurrent = s.id === step;
              const isDone = s.id < step;
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`qw-step-btn${isCurrent ? " current" : ""}${isDone ? " done" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => goToStep(s.id)}
                >
                  <span className="qw-step-idx">{isDone ? "✓" : s.id}</span>
                  <span className="qw-step-lbl">{s.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="sec qw-body-sec" id="asistente">
        <div className="q-wide-wrap qw-layout">
          {/* ── Columna Principal: Paso Activo ── */}
          <div className="qw-main">
            {step === 1 && (
              <div className="qw-panel">
                <div className="qw-panel-head">
                  <h2>1. ¿Cuál es tu objetivo principal?</h2>
                  <p>Elige la opción más parecida a tu proyecto. Después podrás ajustar cada detalle.</p>
                </div>

                <div className="qw-tpl-grid">
                  {QUOTER_TEMPLATES.map((tpl) => {
                    const active = tpl.id === templateId;
                    const tplQuote = calculateQuote({
                      serviceSlug: tpl.serviceSlug,
                      modules: tpl.modules,
                      globals: tpl.globals,
                      includeHosting: tpl.includeHosting,
                    });
                    const priceStr = tplQuote.isStandaloneHosting
                      ? formatMxnRange(tplQuote.monthly.min, tplQuote.monthly.max, "/mes")
                      : formatMxnRange(tplQuote.oneTime.min, tplQuote.oneTime.max, "MXN");

                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        className={`qw-tpl-card${active ? " active" : ""}`}
                        onClick={() => {
                          applyTemplate(tpl, true);
                          goToStep(2);
                        }}
                      >
                        <div className="qw-tpl-meta">
                          <span>{tpl.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="qw-tpl-note">{tpl.tag}</span>
                        </div>
                        <h3>{tpl.title}</h3>
                        <p>{tpl.desc}</p>
                        <div className="qw-tpl-foot">
                          <b>Desde {priceStr}</b>
                          <span className="qw-tpl-go">{active ? "Seleccionada →" : "Elegir →"}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="qw-panel">
                <div className="qw-panel-head">
                  <h2>2. Cuéntanos tu punto de partida</h2>
                  <p>
                    Elegiste <strong>{activeTemplate.title}</strong>. Estas preguntas ajustan el estimado a tu situación real.
                  </p>
                </div>

                {isMonthlyOnly ? (
                  <div className="qw-info-card">
                    <h3>Plan mensual directo</h3>
                    <p>
                      Como elegiste únicamente <strong>Hosting y Mantenimiento</strong>, no necesitas responder preguntas de diseño, idioma ni redacción. Continúa al siguiente paso para elegir extras opcionales como respaldos diarios o más horas de cambios.
                    </p>
                  </div>
                ) : (
                  <div className="qw-questions">
                    <div className="qw-q-block">
                      <h3>¿Ya tienes los textos y fotos listos?</h3>
                      <p>Si aún no los tienes, te ayudamos a redactarlos y seleccionar imágenes para que no te atores.</p>
                      <div className="qw-choices cols-2">
                        <button
                          type="button"
                          className={`qw-choice${!needsContentHelp ? " active" : ""}`}
                          onClick={() => setContentHelp(false)}
                        >
                          <b>Sí, yo los entregaré</b>
                          <span>Sin costo adicional</span>
                        </button>
                        <button
                          type="button"
                          className={`qw-choice${needsContentHelp ? " active" : ""}`}
                          onClick={() => setContentHelp(true)}
                        >
                          <b>Necesito ayuda con textos y fotos</b>
                          <span>{isLanding ? "+$2,500 – $4,500 MXN" : "+$3,000 – $8,000 MXN"}</span>
                        </button>
                      </div>
                    </div>

                    <div className="qw-q-block">
                      <h3>¿Ya cuentas con logotipo e identidad visual?</h3>
                      <p>Si apenas estás arrancando, definimos colores, tipografías y estilo base para tu sitio.</p>
                      <div className="qw-choices cols-2">
                        <button
                          type="button"
                          className={`qw-choice${!globals.branding ? " active" : ""}`}
                          onClick={() => setGlobals((prev) => ({ ...prev, branding: false }))}
                        >
                          <b>Sí, ya tengo marca</b>
                          <span>Sin costo adicional</span>
                        </button>
                        <button
                          type="button"
                          className={`qw-choice${globals.branding ? " active" : ""}`}
                          onClick={() => setGlobals((prev) => ({ ...prev, branding: true }))}
                        >
                          <b>Necesito diseño base desde cero</b>
                          <span>+$4,500 – $9,000 MXN</span>
                        </button>
                      </div>
                    </div>

                    <div className="qw-q-block">
                      <h3>¿En qué idioma estará tu sitio?</h3>
                      <p>Ideal si tu negocio atiende clientes en español e inglés.</p>
                      <div className="qw-choices cols-3">
                        <button
                          type="button"
                          className={`qw-choice${langChoice === 0 ? " active" : ""}`}
                          onClick={() => setLangChoice(0)}
                        >
                          <b>Solo español</b>
                          <span>Incluido en la base</span>
                        </button>
                        <button
                          type="button"
                          className={`qw-choice${langChoice === 1 ? " active" : ""}`}
                          onClick={() => setLangChoice(1)}
                        >
                          <b>Español e inglés</b>
                          <span>{isPortfolio ? "+25% a +35%" : "+30%"}</span>
                        </button>
                        <button
                          type="button"
                          className={`qw-choice${langChoice === 2 ? " active" : ""}`}
                          onClick={() => setLangChoice(2)}
                        >
                          <b>3 idiomas</b>
                          <span>+60% aprox.</span>
                        </button>
                      </div>
                    </div>

                    <div className="qw-q-block">
                      <h3>¿Para cuándo necesitas publicar?</h3>
                      <p>La opción urgente asigna prioridad para reducir el tiempo habitual de entrega.</p>
                      <div className="qw-choices cols-2">
                        <button
                          type="button"
                          className={`qw-choice${!globals.urgency ? " active" : ""}`}
                          onClick={() => setGlobals((prev) => ({ ...prev, urgency: false }))}
                        >
                          <b>Calendario normal</b>
                          <span>Sin recargo</span>
                        </button>
                        <button
                          type="button"
                          className={`qw-choice${globals.urgency ? " active" : ""}`}
                          onClick={() => setGlobals((prev) => ({ ...prev, urgency: true }))}
                        >
                          <b>Lo necesito urgente</b>
                          <span>+25% a +40%</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="qw-nav-row">
                  <button type="button" className="btn btn-ghost" onClick={() => goToStep(1)}>
                    ← Cambiar objetivo
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => goToStep(3)}>
                    Siguiente: extras opcionales →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="qw-panel">
                <div className="qw-panel-head">
                  <h2>3. Personaliza con extras opcionales</h2>
                  <p>Activa solo lo que realmente necesites. Todo es opcional y el estimado se actualiza al instante.</p>
                </div>

                <div className="qw-extras-list">
                  {step3Modules.map((mod) => {
                    const qty = modules[mod.id] || 0;
                    const max = mod.kind === "counter" ? (mod.maxQty ?? 10) : 1;
                    const active = qty > 0;
                    const plain = PLAIN_MODULE_COPY[mod.id] ?? { title: mod.title, desc: mod.desc };

                    return (
                      <div key={mod.id} className={`qw-extra-card${active ? " active" : ""}`}>
                        <div className="qw-extra-copy">
                          <div className="qw-extra-top">
                            <h3>{plain.title}</h3>
                            <span className="qw-extra-price">
                              {moduleImpactText(mod, isMonthlyOnly ? "/mes" : "")}
                            </span>
                          </div>
                          <p>{plain.desc}</p>
                        </div>

                        <div className="qw-extra-ctrl">
                          {mod.kind === "counter" ? (
                            <div className="q-stepper" role="group" aria-label={`Cantidad de ${plain.title}`}>
                              <button
                                type="button"
                                disabled={qty <= 0}
                                aria-label={`Disminuir ${plain.title}`}
                                onClick={() => setModuleQty(mod.id, qty - 1)}
                              >
                                −
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                disabled={qty >= max}
                                aria-label={`Aumentar ${plain.title}`}
                                onClick={() => setModuleQty(mod.id, Math.min(max, qty + 1))}
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              role="switch"
                              aria-checked={active}
                              aria-label={plain.title}
                              className={`q-switch${active ? " on" : ""}`}
                              onClick={() => toggleModule(mod.id, false)}
                            >
                              <span className="q-switch-knob" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!quote.isStandaloneHosting && (
                  <div className={`qw-hosting-card${includeHosting ? " active" : ""}`}>
                    <div className="qw-extra-copy">
                      <div className="qw-extra-top">
                        <h3>Sumar Hosting y Mantenimiento mensual</h3>
                        <span className="qw-extra-price">+$1,500 MXN/mes</span>
                      </div>
                      <p>
                        Servidor administrado, SSL, monitoreo continuo, respaldos semanales y 1 hora al mes para cambios menores. Es completamente opcional.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={includeHosting}
                      aria-label="Incluir hosting y mantenimiento mensual"
                      className={`q-switch${includeHosting ? " on" : ""}`}
                      onClick={() => {
                        setIncludeHosting((v) => !v);
                        setLastAddedId("hosting-addon");
                      }}
                    >
                      <span className="q-switch-knob" />
                    </button>

                    {includeHosting && (
                      <div className="qw-hosting-subs">
                        {hostingSvc.modules.map((hm) => {
                          const on = (hostingModules[hm.id] || 0) > 0;
                          const plain = PLAIN_MODULE_COPY[hm.id] ?? { title: hm.title, desc: hm.desc };
                          return (
                            <div key={hm.id} className={`qw-sub-row${on ? " active" : ""}`}>
                              <div>
                                <b>{plain.title}</b>
                                <span>{moduleImpactText(hm, "/mes")}</span>
                              </div>
                              <button
                                type="button"
                                className={`q-toggle-btn${on ? " on" : ""}`}
                                onClick={() => setModuleQty(hm.id, on ? 0 : 1, true)}
                              >
                                {on ? "Incluido" : "+ Sumar"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                <div className="qw-preview-accordion">
                  <button
                    type="button"
                    className="qw-preview-toggle"
                    aria-expanded={showPreview}
                    onClick={() => setShowPreview((v) => !v)}
                  >
                    <span>{showPreview ? "Ocultar vista previa del sitio" : "Ver cómo se vería tu sitio"}</span>
                    <span aria-hidden="true">{showPreview ? "−" : "+"}</span>
                  </button>
                  {showPreview && (
                    <div className="qw-preview-box">
                      <LiveSitePreview
                        service={service}
                        modules={modules}
                        globals={globals}
                        includeHosting={includeHosting}
                        hostingModules={hostingModules}
                        lastAddedId={lastAddedId}
                        onRemoveModule={(id) => {
                          if (id === "hosting-addon") {
                            setIncludeHosting(false);
                            setHostingModules({});
                          } else {
                            setModuleQty(id, 0, false);
                          }
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="qw-nav-row">
                  <button type="button" className="btn btn-ghost" onClick={() => goToStep(2)}>
                    ← Volver a preguntas
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => goToStep(4)}>
                    Ver mi resumen y enviar →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="qw-panel">
                <div className="qw-panel-head">
                  <h2>4. Tu resumen y envío rápido</h2>
                  <p>
                    Recibe tu cotización formal con presupuesto cerrado y calendario de entrega en menos de 24 horas hábiles.
                  </p>
                </div>

                <div className="q-receipt qw-receipt">
                  <div className="q-receipt-head">
                    <div>
                      <span className="qw-receipt-kicker">Plantilla: {activeTemplate.title}</span>
                      <strong>{service.name}</strong>
                    </div>
                    {!quote.isStandaloneHosting && (
                      <b className="qw-receipt-total">
                        {formatMxnRange(quote.oneTime.min, quote.oneTime.max, "MXN + IVA")}
                      </b>
                    )}
                  </div>
                  <ul>
                    {quote.items.map((it) => (
                      <li key={it.id}>
                        <span>
                          {PLAIN_MODULE_COPY[it.id]?.title ?? it.title}
                          {it.qty > 1 ? ` (×${it.qty})` : ""}
                        </span>
                        <b>{formatMxnRange(it.min, it.max, "MXN")}</b>
                      </li>
                    ))}
                    {quote.modifiers.map((m) => (
                      <li key={m.id} className="mod-row">
                        <span>Ajuste: {m.title}</span>
                        <b>{m.label}</b>
                      </li>
                    ))}
                    {quote.hostingItems.map((h) => (
                      <li key={h.id} className="host-row">
                        <span>{PLAIN_MODULE_COPY[h.id]?.title ?? h.title}</span>
                        <b>{formatMxnRange(h.min, h.max, "MXN/mes")}</b>
                      </li>
                    ))}
                  </ul>
                  <p className="q-receipt-note">
                    Precios estimados en pesos mexicanos (MXN) más IVA. El costo final y calendario se confirman en la cotización formal de ScaleGrid Tech.
                  </p>
                </div>

                <form noValidate onSubmit={handleSubmit} className="qw-form">
                  <div className="two">
                    <div className="field">
                      <label htmlFor="q_name">Nombre</label>
                      <input id="q_name" name="name" required maxLength={100} type="text" placeholder="Tu nombre" />
                    </div>
                    <div className="field">
                      <label htmlFor="q_company">Empresa o negocio</label>
                      <input id="q_company" name="company" maxLength={120} type="text" placeholder="Tu empresa" />
                    </div>
                  </div>
                  <div className="two">
                    <div className="field">
                      <label htmlFor="q_email">Correo electrónico</label>
                      <input id="q_email" name="email" required maxLength={254} type="email" placeholder="tu@correo.com" />
                    </div>
                    <div className="field">
                      <label htmlFor="q_when">¿Cuándo quieres lanzar?</label>
                      <select id="q_when" name="when">
                        {WHEN.map((w) => (
                          <option key={w}>{w}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="q_notes">Cuéntanos brevemente sobre tu negocio (opcional)</label>
                    <textarea
                      id="q_notes"
                      name="notes"
                      maxLength={4000}
                      placeholder="Giro de tu empresa, ciudad, referencias o dudas (tu resumen calculado se adjunta solo)."
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
                  >
                    <label htmlFor="q_website">No llenar</label>
                    <input id="q_website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="qw-submit-actions">
                    <button type="submit" className="btn btn-primary" disabled={sending}>
                      {sending ? "Enviando cotización…" : "Recibir propuesta formal →"}
                    </button>
                    {whatsappHref && (
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                        Enviar resumen por WhatsApp
                      </a>
                    )}
                  </div>

                  <div className={`ok${sent ? " show" : ""}`}>
                    ✓ <span>¡Cotización recibida! Revisaremos tu selección y te responderemos en menos de 24 h hábiles.</span>
                  </div>
                  {error && (
                    <div className="form-err">
                      ✕ <span>{error}</span>
                    </div>
                  )}
                </form>

                <div className="qw-nav-row">
                  <button type="button" className="btn btn-ghost" onClick={() => goToStep(3)}>
                    ← Ajustar extras
                  </button>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="qw-mailto-link">
                    O escríbenos a {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* ── Columna Lateral Persistente: Resumen en Vivo ── */}
          <aside className="qw-sidebar" aria-label="Resumen de inversión en vivo">
            <div className="qw-summary-card">
              <div className="qw-sum-top">
                <span className="qw-sum-label">Tu estimado actual</span>
                <h3>{activeTemplate.title}</h3>
                <p className="qw-sum-svc">{service.name}</p>
              </div>

              <div className="qw-sum-prices">
                {!quote.isStandaloneHosting && (
                  <div className="qw-sum-row primary">
                    <span>Desarrollo (pago único)</span>
                    <strong>{formatMxnRange(animOneMin, animOneMax, "MXN + IVA")}</strong>
                  </div>
                )}

                <div className={`qw-sum-row${quote.isStandaloneHosting ? " primary" : ""}`}>
                  <span>Hosting y soporte mensual</span>
                  {quote.monthly.min > 0 ? (
                    <strong>{formatMxnRange(animMonMin, animMonMax, "MXN/mes + IVA")}</strong>
                  ) : (
                    <span className="qw-sum-opt">Opcional (no incluido)</span>
                  )}
                </div>
              </div>

              <div className="qw-sum-trust">
                <span>Factura fiscal CFDI</span>
                <span aria-hidden="true">·</span>
                <span>Código 100% tuyo</span>
                <span aria-hidden="true">·</span>
                <span>Atención remota en todo México</span>
              </div>

              {step < 4 && (
                <button
                  type="button"
                  className="btn btn-primary qw-sum-cta"
                  onClick={() => goToStep(step + 1)}
                >
                  {step === 1
                    ? "Continuar con esta plantilla →"
                    : step === 2
                    ? "Siguiente: extras →"
                    : "Ver resumen y enviar →"}
                </button>
              )}

              <p className="qw-sum-note">
                Montos referenciales en MXN + IVA. Sin cargos sorpresa ni compromiso.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Barra móvil compacta (oculta en escritorio) */}
      <div className="qw-mobile-bar" role="region" aria-label="Resumen rápido">
        <div className="qw-mob-price">
          <span>Estimado</span>
          <strong>
            {quote.isStandaloneHosting
              ? formatMxnRange(animMonMin, animMonMax, "/mes")
              : formatMxnRange(animOneMin, animOneMax, "MXN")}
          </strong>
        </div>
        <button
          type="button"
          className="btn btn-primary qw-mob-btn"
          onClick={() => goToStep(step < 4 ? step + 1 : 4)}
        >
          {step < 4 ? `Paso ${step + 1} →` : "Enviar"}
        </button>
      </div>

      <Faq idx="04" sub="Preguntas frecuentes sobre rangos, facturación CFDI y entrega." questions={QUOTER_FAQ} />
    </>
  );
}
