import { useEffect, useMemo, useRef, useState } from "react";
import { CONTACT_EMAIL } from "../config";
import {
  QUOTER_H1,
  QUOTER_SERVICES,
  QUOTER_FAQ,
  getQuoterService,
  getHostingService,
} from "../content/quoter";
import {
  calculateQuote,
  formatMxnRange,
  getApplicableGlobals,
  serializeQuoteForEmail,
} from "../lib/quoterEngine";
import { sendContact } from "../lib/sendContact";
import LiveSitePreview from "../components/quoter/LiveSitePreview";
import Faq from "../components/Faq";
import "../styles/quoter.css";

const WHEN = ["Lo antes posible", "En 1 a 2 meses", "En más de 2 meses", "Solo estoy explorando"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_GLOBALS = { urgency: false, material: false, languages: 0, branding: false };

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
    const dur = 300;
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
  const [serviceSlug, setServiceSlug] = useState(QUOTER_SERVICES[0].slug);
  const [modules, setModules] = useState({});
  const [globals, setGlobals] = useState(EMPTY_GLOBALS);
  const [includeHosting, setIncludeHosting] = useState(false);
  const [hostingModules, setHostingModules] = useState({});

  const [draggingMod, setDraggingMod] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(false);
  const [lastAddedId, setLastAddedId] = useState(null);
  const [dropToast, setDropToast] = useState("");

  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const auraCanvasRef = useRef(null);
  const auraApiRef = useRef(null);
  const toastTimerRef = useRef(null);

  const service = getQuoterService(serviceSlug) ?? QUOTER_SERVICES[0];
  const hostingSvc = getHostingService();
  const applicableGlobals = useMemo(() => getApplicableGlobals(service.slug), [service.slug]);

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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qSlug = params.get("servicio");
    if (qSlug && getQuoterService(qSlug)) {
      setServiceSlug(qSlug);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    import("../lib/quoterScene")
      .then(({ startStageAura }) => {
        if (cancelled || !auraCanvasRef.current) return;
        auraApiRef.current = startStageAura(auraCanvasRef.current);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      auraApiRef.current?.dispose();
      auraApiRef.current = null;
    };
  }, []);

  function showToast(msg, pulseColor = "#10b981") {
    setDropToast(msg);
    auraApiRef.current?.pulse(pulseColor);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setDropToast(""), 2100);
  }

  function handleSelectService(nextSlug) {
    if (nextSlug === serviceSlug) return;
    setServiceSlug(nextSlug);
    setModules({});
    setLastAddedId(null);
    setSent(false);
    auraApiRef.current?.pulse("#10b981");
    const url = new URL(window.location.href);
    url.searchParams.set("servicio", nextSlug);
    window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
  }

  function resetCurrent() {
    setModules({});
    setGlobals(EMPTY_GLOBALS);
    setIncludeHosting(false);
    setHostingModules({});
    setLastAddedId(null);
    showToast("Sitio reiniciado a su versión mínima base");
  }

  function addOrIncrementModule(mod, isHostingAddon = false) {
    if (isHostingAddon) {
      setIncludeHosting(true);
      setHostingModules((prev) => ({ ...prev, [mod.id]: 1 }));
      setLastAddedId("hosting-addon");
      showToast(`Agregado: ${mod.title}`, mod.color || "#10b981");
      return;
    }
    setModules((prev) => {
      const cur = prev[mod.id] || 0;
      const max = mod.kind === "counter" ? (mod.maxQty ?? 10) : 1;
      const next = Math.min(max, cur + 1);
      return { ...prev, [mod.id]: next };
    });
    setLastAddedId(mod.id);
    showToast(`Agregado a tu página: ${mod.title}`, mod.color || "#10b981");
  }

  function setModuleQty(modId, nextQty, isHostingAddon = false) {
    const clean = Math.max(0, nextQty);
    if (isHostingAddon) {
      setHostingModules((prev) => ({ ...prev, [modId]: clean }));
      return;
    }
    setModules((prev) => ({ ...prev, [modId]: clean }));
  }

  function handleRemoveFromDemo(modId) {
    if (modId === "hosting-addon") {
      setIncludeHosting(false);
      setHostingModules({});
      return;
    }
    setModules((prev) => ({ ...prev, [modId]: 0 }));
  }

  function handleDragStart(e, mod, isHostingAddon = false) {
    e.dataTransfer.setData("text/plain", `${isHostingAddon ? "host:" : "svc:"}${mod.id}`);
    e.dataTransfer.effectAllowed = "copy";
    setDraggingMod({ mod, isHostingAddon });
  }

  function handleDragEnd() {
    setDraggingMod(null);
    setDragOverStage(false);
  }

  function handleStageDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    if (!dragOverStage) setDragOverStage(true);
  }

  function handleStageDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDragOverStage(false);
    }
  }

  function handleStageDrop(e) {
    e.preventDefault();
    setDragOverStage(false);

    if (draggingMod) {
      addOrIncrementModule(draggingMod.mod, draggingMod.isHostingAddon);
      setDraggingMod(null);
      return;
    }

    const raw = e.dataTransfer.getData("text/plain") || "";
    if (raw.startsWith("host:")) {
      const id = raw.slice(5);
      const found = hostingSvc.modules.find((m) => m.id === id);
      if (found) addOrIncrementModule(found, true);
    } else {
      const id = raw.replace(/^svc:/, "");
      const found = service.modules.find((m) => m.id === id);
      if (found) addOrIncrementModule(found, false);
    }
  }

  const activeServiceChips = service.modules.filter((m) => (modules[m.id] || 0) > 0);
  const hasExtras =
    activeServiceChips.length > 0 ||
    globals.urgency ||
    globals.material ||
    globals.branding ||
    globals.languages > 0 ||
    includeHosting;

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

    const serialized = serializeQuoteForEmail(quote, notes);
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
      <section className="q-hero">
        <div className="grid" aria-hidden="true"></div>
        <div className="glow" aria-hidden="true"></div>
        <div className="q-wide-wrap q-hero-inner">
          <div className="q-hero-top">
            <div>
              <span className="tagline">// constructor_de_cotizacion_en_vivo · mxn + iva</span>
              <h1>{QUOTER_H1}</h1>
            </div>
            <p className="lead">
              Elige qué quieres construir: generamos al instante un <strong>demo real con el alcance mínimo</strong> y{" "}
              <strong>arrastra desde el panel derecho</strong> las funciones que quieras ir sumando a tu página.
            </p>
          </div>

          <div className="q-tabs" role="tablist" aria-label="Tipo de proyecto a cotizar">
            {QUOTER_SERVICES.map((s) => {
              const active = s.slug === service.slug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`q-tab${active ? " active" : ""}`}
                  onClick={() => handleSelectService(s.slug)}
                >
                  <span className="q-tab-code">{s.code}</span>
                  <b>{s.shortName}</b>
                  <span className="q-tab-price">
                    Desde {formatMxnRange(s.baseMin, s.baseMax, s.billing === "monthly" ? "/mes" : "")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec q-workspace-sec" id="constructor">
        <div className="q-wide-wrap q-workspace">
          {/* ── Columna Izquierda (Amplia): Demo Web Real en Construcción ── */}
          <div className="q-left">
            <div
              className={`q-stage-card${dragOverStage ? " drop-ready" : ""}${draggingMod ? " is-dragging" : ""}`}
              onDragOver={handleStageDragOver}
              onDragEnter={handleStageDragOver}
              onDragLeave={handleStageDragLeave}
              onDrop={handleStageDrop}
            >
              <canvas ref={auraCanvasRef} className="q-aura-canvas" aria-hidden="true" />

              <div className="q-stage-top">
                <div className="q-stage-heading">
                  <span className="q-stage-tag">// demo interactivo · {service.name.toLowerCase()}</span>
                  <p className="q-base-desc">
                    <strong>Base incluida:</strong> {service.baseSummary}
                  </p>
                </div>
                {hasExtras && (
                  <button type="button" className="q-reset-btn" onClick={resetCurrent}>
                    ↺ Volver al mínimo
                  </button>
                )}
              </div>

              <div className="q-preview-holder">
                <LiveSitePreview
                  service={service}
                  modules={modules}
                  globals={globals}
                  includeHosting={includeHosting}
                  hostingModules={hostingModules}
                  lastAddedId={lastAddedId}
                  onRemoveModule={handleRemoveFromDemo}
                />

                <div className={`q-drop-overlay${dragOverStage ? " show" : ""}`} aria-hidden="true">
                  <div className="q-drop-ring">
                    <span>＋ Suelta aquí para insertar en tu sitio</span>
                    <b>{draggingMod?.mod.title}</b>
                  </div>
                </div>

                {dropToast && (
                  <div className="q-toast" role="status" aria-live="polite">
                    ✓ {dropToast}
                  </div>
                )}
              </div>

              {/* Barra inferior compacta de inversión en tiempo real */}
              <div className="q-live-bar">
                {!quote.isStandaloneHosting && (
                  <div className="q-price-col primary">
                    <span className="q-total-k">Inversión de desarrollo (pago único)</span>
                    <strong className="q-total-v">
                      {formatMxnRange(animOneMin, animOneMax, "MXN + IVA")}
                    </strong>
                  </div>
                )}

                <div className={`q-price-col${quote.isStandaloneHosting ? " primary" : ""}`}>
                  <span className="q-total-k">Hosting y mantenimiento (mensual)</span>
                  {quote.monthly.min > 0 ? (
                    <strong className="q-total-v">
                      {formatMxnRange(animMonMin, animMonMax, "MXN/mes + IVA")}
                    </strong>
                  ) : (
                    <button
                      type="button"
                      className="q-link-btn"
                      onClick={() => {
                        setIncludeHosting(true);
                        setLastAddedId("hosting-addon");
                        showToast("Agregado: Hosting y Mantenimiento mensual");
                      }}
                    >
                      Opcional · + Sumar desde $1,500/mes
                    </button>
                  )}
                </div>

                <a href="#contacto" className="btn btn-primary q-bar-cta">
                  Solicitar esta cotización →
                </a>
              </div>

              <div className="q-disclaimer" role="note">
                <span aria-hidden="true">⚠</span>
                <p>
                  <strong>Precios estimados:</strong> los montos mostrados son únicamente referenciales. El costo real
                  y el alcance definitivo se verán reflejados en la cotización formal enviada por{" "}
                  <strong>ScaleGrid Tech</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* ── Columna Derecha: Elementos para Arrastrar y Condiciones ── */}
          <div className="q-right">
            <div className="q-panel-block">
              <div className="q-panel-head">
                <span className="q-step-num">01</span>
                <div>
                  <h3>Elementos para agregar a tu sitio</h3>
                  <p>Arrástralos directo sobre la página de la izquierda o haz clic en + Agregar.</p>
                </div>
              </div>

              <div className="q-mod-list">
                {service.modules.map((mod) => {
                  const qty = modules[mod.id] || 0;
                  const max = mod.kind === "counter" ? (mod.maxQty ?? 10) : 1;
                  const active = qty > 0;
                  const canDrag = qty < max;

                  return (
                    <div
                      key={mod.id}
                      className={`q-mod-card${active ? " active" : ""}`}
                      draggable={canDrag}
                      onDragStart={(e) => handleDragStart(e, mod, false)}
                      onDragEnd={handleDragEnd}
                    >
                      <div className="q-mod-grip" aria-hidden="true" title="Arrastra hacia el navegador">
                        ⋮⋮
                      </div>
                      <div className="q-mod-body">
                        <div className="q-mod-top">
                          <h4>{mod.title}</h4>
                          <span className="q-mod-price">
                            {moduleImpactText(mod, service.billing === "monthly" ? "/mes" : "")}
                          </span>
                        </div>
                        <p>{mod.desc}</p>
                        <div className="q-mod-actions">
                          {mod.kind === "counter" ? (
                            <div className="q-stepper" role="group" aria-label={`Cantidad de ${mod.title}`}>
                              <button
                                type="button"
                                disabled={qty <= 0}
                                aria-label={`Disminuir ${mod.title}`}
                                onClick={() => setModuleQty(mod.id, qty - 1)}
                              >
                                −
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                disabled={qty >= max}
                                aria-label={`Aumentar ${mod.title}`}
                                onClick={() => addOrIncrementModule(mod, false)}
                              >
                                +
                              </button>
                            </div>
                          ) : active ? (
                            <button
                              type="button"
                              className="q-toggle-btn on"
                              onClick={() => setModuleQty(mod.id, 0)}
                            >
                              ✓ Agregado · Quitar
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="q-toggle-btn"
                              onClick={() => addOrIncrementModule(mod, false)}
                            >
                              + Agregar al demo
                            </button>
                          )}
                          {canDrag && <span className="q-drag-lbl">⇄ arrastra al sitio</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {applicableGlobals.length > 0 && (
              <div className="q-panel-block">
                <div className="q-panel-head">
                  <span className="q-step-num">02</span>
                  <div>
                    <h3>Condiciones del proyecto</h3>
                    <p>Factores globales sobre tiempos, contenidos, idiomas y marca.</p>
                  </div>
                </div>

                <div className="q-globals-list">
                  {applicableGlobals.map((g) => {
                    const isCounter = g.kind === "counter";
                    const val = globals[g.id];
                    const active = isCounter ? Number(val) > 0 : Boolean(val);
                    const minLangHint =
                      g.id === "languages" &&
                      service.slug === "portafolios-y-sitios-personales" &&
                      " (el inglés ya se activa con Versión bilingüe arriba; usa este control para un 3.er idioma)";

                    return (
                      <div key={g.id} className={`q-global-row${active ? " active" : ""}`}>
                        <div className="q-global-info">
                          <div className="q-mod-top">
                            <h4>{g.title}</h4>
                            <span className="q-mod-price">{g.impactLabel}</span>
                          </div>
                          <p>
                            {g.desc}
                            {minLangHint || ""}
                          </p>
                        </div>

                        {isCounter ? (
                          <div className="q-stepper" role="group" aria-label={g.title}>
                            <button
                              type="button"
                              disabled={(Number(val) || 0) <= 0}
                              aria-label={`Menos ${g.title}`}
                              onClick={() =>
                                setGlobals((prev) => ({
                                  ...prev,
                                  [g.id]: Math.max(0, (Number(prev[g.id]) || 0) - 1),
                                }))
                              }
                            >
                              −
                            </button>
                            <span>{Number(val) || 0}</span>
                            <button
                              type="button"
                              disabled={(Number(val) || 0) >= g.maxQty}
                              aria-label={`Más ${g.title}`}
                              onClick={() =>
                                setGlobals((prev) => ({
                                  ...prev,
                                  [g.id]: Math.min(g.maxQty, (Number(prev[g.id]) || 0) + 1),
                                }))
                              }
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            role="switch"
                            aria-checked={active}
                            className={`q-switch${active ? " on" : ""}`}
                            onClick={() => setGlobals((prev) => ({ ...prev, [g.id]: !prev[g.id] }))}
                          >
                            <span className="q-switch-knob" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!quote.isStandaloneHosting && (
              <div className="q-panel-block">
                <div className="q-panel-head">
                  <span className="q-step-num">03</span>
                  <div>
                    <h3>Continuidad operativa (opcional)</h3>
                    <p>Hosting administrado, SSL, monitoreo y soporte mensual.</p>
                  </div>
                </div>

                <div className={`q-hosting-box${includeHosting ? " active" : ""}`}>
                  <div className="q-hosting-toggle">
                    <div>
                      <h4>Plan Base de Hosting y Mantenimiento</h4>
                      <p>{hostingSvc.baseSummary}</p>
                    </div>
                    <div className="q-hosting-right">
                      <span className="q-mod-price">$1,500 / mes</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={includeHosting}
                        className={`q-switch${includeHosting ? " on" : ""}`}
                        onClick={() => {
                          setIncludeHosting((v) => !v);
                          setLastAddedId("hosting-addon");
                        }}
                      >
                        <span className="q-switch-knob" />
                      </button>
                    </div>
                  </div>

                  {includeHosting && (
                    <div className="q-hosting-extras">
                      {hostingSvc.modules.map((hm) => {
                        const on = (hostingModules[hm.id] || 0) > 0;
                        return (
                          <div
                            key={hm.id}
                            className={`q-hm-item${on ? " active" : ""}`}
                            draggable={!on}
                            onDragStart={(e) => handleDragStart(e, hm, true)}
                            onDragEnd={handleDragEnd}
                          >
                            <div>
                              <b>{hm.title}</b>
                              <span>{moduleImpactText(hm, "/mes")}</span>
                            </div>
                            <button
                              type="button"
                              className={`q-toggle-btn${on ? " on" : ""}`}
                              onClick={() => setModuleQty(hm.id, on ? 0 : 1, true)}
                            >
                              {on ? "✓ Activo" : "+ Sumar"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Cierre: Resumen detallado + Envío directo del pre-diagnóstico ── */}
      <section className="sec" id="contacto">
        <div className="wrap sec-inner">
          <div className="contact-grid q-submit-grid">
            <div className="contact-l">
              <span className="tagline">// resumen_de_tu_configuracion</span>
              <h2>Envíanos tu demo armado y recibe propuesta en menos de 24 h.</h2>
              <p className="lead">
                Recibimos cada bloque y función que elegiste para confirmarte el presupuesto cerrado y calendario de entrega.
              </p>

              <div className="q-receipt">
                <div className="q-receipt-head">
                  <span>{service.name}</span>
                  {!quote.isStandaloneHosting && (
                    <b>{formatMxnRange(quote.oneTime.min, quote.oneTime.max, "MXN + IVA")}</b>
                  )}
                </div>
                <ul>
                  {quote.items.map((it) => (
                    <li key={it.id}>
                      <span>
                        {it.title}
                        {it.qty > 1 ? ` (×${it.qty})` : ""}
                      </span>
                      <b>{formatMxnRange(it.min, it.max, "MXN")}</b>
                    </li>
                  ))}
                  {quote.modifiers.map((m) => (
                    <li key={m.id} className="mod-row">
                      <span>Factor: {m.title}</span>
                      <b>{m.label}</b>
                    </li>
                  ))}
                  {quote.hostingItems.map((h) => (
                    <li key={h.id} className="host-row">
                      <span>{h.title}</span>
                      <b>{formatMxnRange(h.min, h.max, "MXN/mes")}</b>
                    </li>
                  ))}
                </ul>
                <p className="q-receipt-note">
                  ⚠ Los montos son estimados; el costo real se confirmará en la cotización formal enviada por ScaleGrid Tech.
                </p>
              </div>

              <div className="cinfo">
                <div className="row">
                  <span className="ic">@</span>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </div>
                <div className="row">
                  <span className="ic">⊚</span>
                  <span>Ciudad Juárez, Chihuahua · Remoto en todo México</span>
                </div>
              </div>
            </div>

            <form noValidate onSubmit={handleSubmit}>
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
                  <label htmlFor="q_email">Correo</label>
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
                <label htmlFor="q_notes">Contexto adicional (opcional)</label>
                <textarea
                  id="q_notes"
                  name="notes"
                  maxLength={4000}
                  placeholder="Cuéntanos sobre tu giro, referencias o fechas clave (los elementos que agregaste al demo se adjuntan solos)."
                />
              </div>

              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
              >
                <label htmlFor="q_website">No llenar</label>
                <input id="q_website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ justifyContent: "center" }}
                disabled={sending}
              >
                {sending ? "Enviando cotización…" : "Enviar mi cotización armada →"}
              </button>
              <div className={`ok${sent ? " show" : ""}`}>
                ✓ <span>¡Cotización recibida! Revisaremos tu configuración y te responderemos en menos de 24 h hábiles.</span>
              </div>
              {error && (
                <div className="form-err">
                  ✕ <span>{error}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <Faq idx="04" sub="Preguntas frecuentes sobre rangos, facturación y entrega." questions={QUOTER_FAQ} />
    </>
  );
}
