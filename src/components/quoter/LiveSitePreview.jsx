import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const BRAND_PRESETS = [
  { name: "Esmeralda", hex: "#0d9488" },
  { name: "Azul Real", hex: "#2563eb" },
  { name: "Índigo", hex: "#4f46e5" },
  { name: "Terracota", hex: "#ea580c" },
  { name: "Vino", hex: "#be123c" },
];

const EXTRA_CORP_PAGES = [
  "Sucursales",
  "Sustentabilidad",
  "Prensa",
  "Inversionistas",
  "Calidad ISO",
  "Proveedores",
  "Ética",
  "Alianzas",
  "Seguridad",
  "Internacional",
];

const CORP_CMS_MODULES = [
  {
    k: "vacantes",
    title: "Bolsa de Vacantes Autoadministrable",
    items: ["Ing. de Automatización · Cd. Juárez", "Ejecutivo Comercial B2B · Remoto"],
    cta: "Postularse →",
  },
  {
    k: "sucursales",
    title: "Directorio de Plantas y Sucursales",
    items: ["Planta Norte · Chihuahua", "Centro Logístico · Monterrey", "Oficina Bajío · Querétaro"],
    cta: "Ver mapa →",
  },
  {
    k: "catalogo",
    title: "Catálogo Técnico Descargable",
    items: ["Fichas técnicas 2027 (PDF · 4.2 MB)", "Certificaciones y normas"],
    cta: "Descargar PDF ↓",
  },
  {
    k: "licitaciones",
    title: "Portal de Licitaciones y Proveedores",
    items: ["Convocatoria abierta #LIC-09", "Registro y alta de proveedores"],
    cta: "Consultar bases →",
  },
];

// Lienzo Three.js real insertado en el Hero de la Landing cuando se activa `lp-motion`.
function Hero3DWidget({ brandHex }) {
  const ref = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    import("../../lib/quoterScene")
      .then(({ startHeroInteractive3D }) => {
        if (cancelled || !ref.current) return;
        apiRef.current = startHeroInteractive3D(ref.current, brandHex);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      apiRef.current?.dispose();
      apiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    apiRef.current?.setColor(brandHex);
  }, [brandHex]);

  return (
    <div className="dm-3d-box" title="Mueve el cursor para interactuar con el objeto 3D">
      <canvas ref={ref} />
      <span>3D Interactivo · mueve el cursor</span>
    </div>
  );
}

function AddedTag({ label, onRemove }) {
  return (
    <span className="dm-added-tag">
      <i>✦</i> {label}
      {onRemove && (
        <button type="button" title={`Quitar ${label}`} onClick={onRemove}>
          ✕
        </button>
      )}
    </span>
  );
}

export default function LiveSitePreview({
  service,
  modules,
  globals,
  includeHosting,
  hostingModules,
  lastAddedId,
  onRemoveModule,
}) {
  const [device, setDevice] = useState("desktop"); // "desktop" | "mobile"
  const [darkSite, setDarkSite] = useState(false);
  const [brandHex, setBrandHex] = useState(BRAND_PRESETS[0].hex);
  const [siteLang, setSiteLang] = useState("ES");

  // Estados interactivos internos de los demos
  const [abTab, setAbTab] = useState(0);
  const [pfFilter, setPfFilter] = useState("Todos");
  const [pfSearch, setPfSearch] = useState("");
  const [pfExtraProjects, setPfExtraProjects] = useState([]);
  const [pfDay, setPfDay] = useState("Mar 15");
  const [evTrack, setEvTrack] = useState("Todos");
  const [evTier, setEvTier] = useState("vip");
  const [corpPage, setCorpPage] = useState("Inicio");
  const [highContrast, setHighContrast] = useState(false);

  const viewportRef = useRef(null);

  // Reinicia pestañas auxiliares al cambiar de servicio
  useEffect(() => {
    setAbTab(0);
    setSiteLang("ES");
    setCorpPage("Inicio");
    if (viewportRef.current) viewportRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }, [service.slug]);

  // Animación GSAP de entrada al cambiar de servicio
  useLayoutEffect(() => {
    if (!viewportRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dm-sec",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.42, stagger: 0.055, ease: "power2.out", clearProps: "transform" }
      );
    }, viewportRef);
    return () => ctx.revert();
  }, [service.slug]);

  // Al soltar/agregar un módulo nuevo: hace scroll suave hacia él y lo resalta con GSAP
  useEffect(() => {
    if (!lastAddedId || !viewportRef.current) return;
    const target = viewportRef.current.querySelector(`[data-mod-id="${lastAddedId}"]`);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        target,
        { scale: 0.96, boxShadow: "0 0 0 4px rgba(16,185,129,0.65)" },
        {
          scale: 1,
          boxShadow: "0 0 0 0px rgba(16,185,129,0)",
          duration: 0.75,
          ease: "back.out(1.6)",
          clearProps: "transform,boxShadow",
        }
      );
    }
  }, [lastAddedId, modules, includeHosting, hostingModules]);

  const langCount =
    service.slug === "portafolios-y-sitios-personales" && modules["pf-bilingual"]
      ? Math.max(1, Number(globals.languages) || 1)
      : Number(globals.languages) || 0;
  const langs = ["ES", "EN", "FR", "PT"].slice(0, 1 + langCount);
  const isEn = siteLang === "EN";

  const siteVars = {
    "--dm-brand": brandHex,
  };

  // ── 1. DEMO: LANDING PAGE ──────────────────────────────────────────────────
  function renderLanding() {
    const hasCopy = Boolean(modules["lp-copy"]);
    const hasMotion = Boolean(modules["lp-motion"]);
    const hasCrm = Boolean(modules["lp-crm"]);
    const abCount = modules["lp-ab"] || 0;

    const abVariants = [
      {
        name: "Variante A · Control",
        rate: "4.2% conv.",
        h: hasCopy
          ? "Deja de perder clics pagados: convierte cada visita en prospectos calificados"
          : isEn
          ? "Turn your ad visits into ready-to-buy clients"
          : "Convierte tus visitas en clientes listos para cotizar",
        sub: hasCopy
          ? "Diagnóstico sin costo en menos de 15 minutos, garantía por escrito y atención personalizada."
          : "Déjanos tus datos y un especialista de nuestro equipo te contacta hoy mismo.",
        cta: hasCopy ? "Quiero mi diagnóstico sin costo →" : "Solicitar información",
      },
      {
        name: "Variante B · Oferta Directa",
        rate: "6.8% conv.",
        h: "Obtén 15% de beneficio en tu primer pedido registrándote hoy",
        sub: "Cupo limitado para nuevos clientes de esta campaña. Respuesta inmediata por WhatsApp.",
        cta: "Reclamar beneficio ahora →",
      },
      {
        name: "Variante C · Caso de Éxito",
        rate: "5.9% conv.",
        h: "Cómo más de 120 empresas redujeron sus tiempos de entrega un 40%",
        sub: "Agenda una demostración práctica adaptada a tu operación.",
        cta: "Agendar demostración →",
      },
      {
        name: "Variante D · Urgencia",
        rate: "6.4% conv.",
        h: "Últimos lugares disponibles para implementación este mes",
        sub: "Reserva tu espacio sin compromiso y asegura fecha de arranque.",
        cta: "Apartar mi lugar →",
      },
    ];
    const currentVariant = abVariants[Math.min(abTab, abCount)];

    return (
      <div className="dm-body">
        {abCount > 0 && (
          <div className="dm-ab-bar dm-sec" data-mod-id="lp-ab">
            <div className="dm-ab-tabs">
              {abVariants.slice(0, abCount + 1).map((v, idx) => (
                <button
                  key={v.name}
                  type="button"
                  className={abTab === idx ? "on" : ""}
                  onClick={() => setAbTab(idx)}
                >
                  <b>{v.name}</b>
                  <span>{v.rate}</span>
                </button>
              ))}
            </div>
            <AddedTag label={`A/B Testing (×${abCount})`} onRemove={() => onRemoveModule("lp-ab")} />
          </div>
        )}

        <header className="dm-nav dm-sec">
          <div className="dm-brand">
            <i />
            <b>TuMarca</b>
          </div>
          <div className="dm-nav-r">
            {langs.length > 1 && (
              <div className="dm-lang-pills">
                {langs.map((l) => (
                  <button key={l} type="button" className={siteLang === l ? "on" : ""} onClick={() => setSiteLang(l)}>
                    {l}
                  </button>
                ))}
              </div>
            )}
            <span className="dm-btn-sm">{isEn ? "Get a quote" : "Cotizar ahora"}</span>
          </div>
        </header>

        <section className="dm-lp-hero dm-sec" data-mod-id={hasCopy ? "lp-copy" : undefined}>
          <div className="dm-lp-copy">
            <div className="dm-row-tags">
              <span className="dm-pill">
                {hasCopy ? "✍️ Copywriting de alta conversión" : "Campaña activa · Respuesta hoy"}
              </span>
              {hasCopy && <AddedTag label="Copywriting" onRemove={() => onRemoveModule("lp-copy")} />}
            </div>
            <h3>{currentVariant.h}</h3>
            <p>{currentVariant.sub}</p>
            <ul className="dm-checks">
              <li>✓ Atención directa por especialista</li>
              <li>✓ Cotización clara sin letra chiquita</li>
              <li>✓ Seguimiento por correo y WhatsApp</li>
            </ul>
          </div>

          <div className="dm-lp-right">
            {hasMotion && (
              <div className="dm-motion-card" data-mod-id="lp-motion">
                <div className="dm-motion-top">
                  <AddedTag label="Animación 3D / GSAP" onRemove={() => onRemoveModule("lp-motion")} />
                </div>
                <Hero3DWidget brandHex={brandHex} />
              </div>
            )}

            <div className="dm-form-card">
              <b>{isEn ? "Request your proposal" : "Recibe tu cotización"}</b>
              <input type="text" readOnly value="María González" aria-label="Nombre ejemplo" />
              <input type="text" readOnly value="656 123 4567" aria-label="Teléfono ejemplo" />
              <button type="button" className="dm-cta-btn">
                {currentVariant.cta}
              </button>
              <small>🔒 Tus datos están protegidos por SSL</small>
            </div>
          </div>
        </section>

        {hasCrm && (
          <section className="dm-addon-band dm-sec" data-mod-id="lp-crm">
            <div className="dm-addon-head">
              <b>⚡ Flujo CRM y Automatización conectado en tiempo real</b>
              <AddedTag label="CRM / Webhook" onRemove={() => onRemoveModule("lp-crm")} />
            </div>
            <div className="dm-pipeline">
              <span>1. Prospecto envía formulario</span>
              <i>→</i>
              <span>2. Webhook n8n (0.3s)</span>
              <i>→</i>
              <span>3. Alta en HubSpot CRM</span>
              <i>→</i>
              <span>4. Alerta a asesor en WhatsApp</span>
            </div>
          </section>
        )}

        {hasMotion && (
          <section className="dm-kpi-strip dm-sec">
            <div>
              <b>+3.2x</b>
              <span>Conversión de campaña</span>
            </div>
            <div>
              <b>0.6 s</b>
              <span>Carga ultrarrápida</span>
            </div>
            <div>
              <b>98 / 100</b>
              <span>Google PageSpeed</span>
            </div>
          </section>
        )}

        <section className="dm-grid-3 dm-sec">
          <div className="dm-card">
            <b>1. Beneficio claro</b>
            <p>Explicamos en segundos por qué elegir tu producto frente a la competencia.</p>
          </div>
          <div className="dm-card">
            <b>2. Cero distracciones</b>
            <p>Toda la estructura guía al visitante hacia un único llamado a la acción.</p>
          </div>
          <div className="dm-card">
            <b>3. Medición exacta</b>
            <p>Eventos listos para medir cuántos contactos genera cada anuncio.</p>
          </div>
        </section>

        <section className="dm-proof dm-sec">
          <div className="dm-quote">
            <span>★★★★★</span>
            <p>“Desde que lanzamos la nueva landing duplicamos los prospectos calificados con el mismo presupuesto en Google Ads.”</p>
            <small>— Dirección Comercial · Cliente verificado</small>
          </div>
          <div className="dm-faq-mini">
            <b>Preguntas frecuentes incluidas</b>
            <div>¿Cuánto tardan en responder? · En menos de 15 minutos.</div>
            <div>¿Tiene costo la asesoría inicial? · Es 100% sin compromiso.</div>
          </div>
        </section>

        <div className="dm-wa-float">💬 WhatsApp directo</div>
      </div>
    );
  }

  // ── 2. DEMO: PORTAFOLIO / SITIO PERSONAL ───────────────────────────────────
  function renderPortfolio() {
    const hasCms = Boolean(modules["pf-cms"]);
    const hasFilters = Boolean(modules["pf-filters"]);
    const hasAgenda = Boolean(modules["pf-agenda"]);
    const hasBi = Boolean(modules["pf-bilingual"]);

    const baseProjects = [
      { title: isEn ? "Fintech Brand & Web" : "Identidad y Web Fintech", cat: "Web", year: "2026", tone: "#0ea5e9" },
      { title: isEn ? "Medical App UX" : "Diseño UX App Médica", cat: "Producto", year: "2026", tone: "#10b981" },
      { title: isEn ? "Industrial Editorial" : "Catálogo Industrial", cat: "Identidad", year: "2025", tone: "#f59e0b" },
      { title: isEn ? "E-learning Platform" : "Plataforma Educativa", cat: "Web", year: "2025", tone: "#8b5cf6" },
      ...pfExtraProjects,
    ];

    const visibleProjects = baseProjects.filter((p) => {
      const matchCat = pfFilter === "Todos" || p.cat === pfFilter;
      const matchTxt = !pfSearch.trim() || p.title.toLowerCase().includes(pfSearch.toLowerCase());
      return matchCat && matchTxt;
    });

    return (
      <div className="dm-body">
        <header className="dm-nav dm-sec" data-mod-id={hasBi ? "pf-bilingual" : undefined}>
          <div className="dm-brand">
            <i />
            <b>Alex Rivera · Studio</b>
          </div>
          <div className="dm-nav-links">
            <span className="on">{isEn ? "Work" : "Proyectos"}</span>
            <span>{isEn ? "About" : "Sobre mí"}</span>
            <span>{isEn ? "Contact" : "Contacto"}</span>
          </div>
          <div className="dm-nav-r">
            {(hasBi || langs.length > 1) && (
              <div className="dm-lang-pills">
                {(hasBi && langs.length < 2 ? ["ES", "EN"] : langs).map((l) => (
                  <button key={l} type="button" className={siteLang === l ? "on" : ""} onClick={() => setSiteLang(l)}>
                    {l}
                  </button>
                ))}
              </div>
            )}
            {hasBi && <AddedTag label="ES / EN" onRemove={() => onRemoveModule("pf-bilingual")} />}
          </div>
        </header>

        <section className="dm-pf-hero dm-sec">
          <span className="dm-pill">{isEn ? "Available for new projects" : "Disponible para nuevos proyectos"}</span>
          <h3>
            {isEn
              ? "Product designer & consultant helping brands ship memorable digital experiences."
              : "Diseño de producto y consultoría estratégica para marcas que buscan destacar."}
          </h3>
        </section>

        {hasCms && (
          <section className="dm-addon-band dm-sec" data-mod-id="pf-cms">
            <div className="dm-addon-head">
              <b>📂 Gestor CMS autoadministrable de casos de estudio</b>
              <AddedTag label="Panel CMS" onRemove={() => onRemoveModule("pf-cms")} />
            </div>
            <div className="dm-cms-row">
              <span>Sube nuevos proyectos, fotos y resultados sin tocar código.</span>
              <button
                type="button"
                className="dm-btn-sm"
                onClick={() =>
                  setPfExtraProjects((prev) =>
                    prev.length >= 2
                      ? prev
                      : [
                          ...prev,
                          {
                            title: `Nuevo caso publicado #${prev.length + 5}`,
                            cat: "Web",
                            year: "Nuevo",
                            tone: "#ec4899",
                          },
                        ]
                  )
                }
              >
                + Probar publicar caso en vivo
              </button>
            </div>
          </section>
        )}

        {hasFilters && (
          <section className="dm-filter-bar dm-sec" data-mod-id="pf-filters">
            <div className="dm-filter-pills">
              {["Todos", "Web", "Producto", "Identidad"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={pfFilter === cat ? "on" : ""}
                  onClick={() => setPfFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="search"
              placeholder="Buscar proyecto…"
              value={pfSearch}
              onChange={(e) => setPfSearch(e.target.value)}
            />
            <AddedTag label="Filtros + Buscador" onRemove={() => onRemoveModule("pf-filters")} />
          </section>
        )}

        <section className="dm-pf-grid dm-sec">
          {visibleProjects.map((p) => (
            <article key={p.title} className="dm-pf-card">
              <div className="dm-pf-thumb" style={{ "--thumb": p.tone }}>
                <span>{p.cat}</span>
                <em>{p.year}</em>
              </div>
              <b>{p.title}</b>
              <small>{isEn ? "Read case study →" : "Ver caso de estudio →"}</small>
            </article>
          ))}
        </section>

        {hasAgenda && (
          <section className="dm-addon-band dm-sec" data-mod-id="pf-agenda">
            <div className="dm-addon-head">
              <b>📅 Agenda una sesión de descubrimiento (30 min · Cal.com / Calendly)</b>
              <AddedTag label="Agenda integrada" onRemove={() => onRemoveModule("pf-agenda")} />
            </div>
            <div className="dm-cal-row">
              {["Lun 14", "Mar 15", "Jue 17"].map((d) => (
                <button key={d} type="button" className={pfDay === d ? "on" : ""} onClick={() => setPfDay(d)}>
                  {d}
                </button>
              ))}
              <span className="dm-cal-sep">Horarios para {pfDay}:</span>
              <span className="dm-slot">10:00 AM</span>
              <span className="dm-slot">04:30 PM</span>
            </div>
          </section>
        )}

        <footer className="dm-mini-foot dm-sec">
          <span>Sobre mí · Trayectoria + Formulario de contacto directo protegido</span>
          <b>hola@alexrivera.mx</b>
        </footer>
      </div>
    );
  }

  // ── 3. DEMO: MICROSITIO Y EVENTOS ──────────────────────────────────────────
  function renderEvent() {
    const hasTickets = Boolean(modules["ev-tickets"]);
    const hasQr = Boolean(modules["ev-qr"]);
    const hasAgenda = Boolean(modules["ev-agenda"]);
    const hasCerts = Boolean(modules["ev-certs"]);

    const sessions = [
      { time: "09:30", title: "Conferencia Magistral: Industria Inteligente", track: "Magna" },
      { time: "11:15", title: "Panel: Automatización y Talento", track: "IA" },
      { time: "13:00", title: "Taller Práctico de Implementación", track: "Talleres" },
    ].filter((s) => evTrack === "Todos" || s.track === evTrack);

    return (
      <div className="dm-body">
        <header className="dm-nav dm-sec">
          <div className="dm-brand">
            <i />
            <b>FORO INNOVACIÓN 2027</b>
          </div>
          <div className="dm-countdown">
            <span><b>18</b> DÍAS</span>
            <span><b>09</b> HRS</span>
            <span><b>42</b> MIN</span>
          </div>
        </header>

        <section className="dm-ev-hero dm-sec">
          <span className="dm-pill">14 – 15 Octubre · Centro de Convenciones + Online</span>
          <h3>El encuentro anual de tecnología, manufactura y negocios del norte del país</h3>
          <div className="dm-grid-3">
            <div className="dm-card"><b>Dra. Elena Vega</b><p>Keynote · IA Aplicada</p></div>
            <div className="dm-card"><b>Ing. Marco Solís</b><p>Director de Operaciones</p></div>
            <div className="dm-card"><b>Lic. Sofía Méndez</b><p>Estrategia B2B</p></div>
          </div>
        </section>

        <section className="dm-addon-band dm-sec" data-mod-id={hasAgenda ? "ev-agenda" : undefined}>
          <div className="dm-addon-head">
            <b>{hasAgenda ? "🗓️ Programa Dinámico Multi-Track" : "Programa del Evento"}</b>
            {hasAgenda && <AddedTag label="Agenda Multi-track" onRemove={() => onRemoveModule("ev-agenda")} />}
          </div>
          {hasAgenda && (
            <div className="dm-filter-pills" style={{ marginBottom: "10px" }}>
              {["Todos", "Magna", "IA", "Talleres"].map((t) => (
                <button key={t} type="button" className={evTrack === t ? "on" : ""} onClick={() => setEvTrack(t)}>
                  {t === "Todos" ? "Todas las salas" : `Sala ${t}`}
                </button>
              ))}
            </div>
          )}
          <div className="dm-schedule">
            {sessions.map((s) => (
              <div key={s.time} className="dm-sched-row">
                <code>{s.time}</code>
                <b>{s.title}</b>
                <span>{s.track}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="dm-ev-reg dm-sec" data-mod-id={hasTickets ? "ev-tickets" : undefined}>
          {hasTickets ? (
            <div className="dm-tickets-box">
              <div className="dm-addon-head">
                <b>💳 Venta de Boletos e Inscripciones en Línea (Stripe · Mercado Pago)</b>
                <AddedTag label="Cobro en línea" onRemove={() => onRemoveModule("ev-tickets")} />
              </div>
              <div className="dm-tiers">
                <button type="button" className={evTier === "gen" ? "on" : ""} onClick={() => setEvTier("gen")}>
                  <b>Acceso General</b>
                  <span>$1,200 MXN · Conferencias</span>
                </button>
                <button type="button" className={evTier === "vip" ? "on" : ""} onClick={() => setEvTier("vip")}>
                  <b>Pase Completo VIP</b>
                  <span>$2,400 MXN · Talleres + Networking</span>
                </button>
              </div>
              <button type="button" className="dm-cta-btn">
                Pagar inscripción segura con tarjeta / transferencia →
              </button>
            </div>
          ) : (
            <div className="dm-card">
              <b>Registro gratuito de asistentes</b>
              <p>Formulario conectado a tu correo o Google Sheets para confirmar lugar.</p>
            </div>
          )}

          {hasQr && (
            <div className="dm-qr-pass" data-mod-id="ev-qr">
              <div className="dm-qr-svg" aria-hidden="true">
                <svg viewBox="0 0 36 36" width="58" height="58" fill="currentColor">
                  <rect x="2" y="2" width="12" height="12" rx="1" />
                  <rect x="5" y="5" width="6" height="6" fill="#fff" />
                  <rect x="22" y="2" width="12" height="12" rx="1" />
                  <rect x="25" y="5" width="6" height="6" fill="#fff" />
                  <rect x="2" y="22" width="12" height="12" rx="1" />
                  <rect x="5" y="25" width="6" height="6" fill="#fff" />
                  <rect x="17" y="17" width="5" height="5" />
                  <rect x="25" y="18" width="8" height="4" />
                  <rect x="17" y="26" width="7" height="7" />
                  <rect x="27" y="25" width="6" height="8" />
                </svg>
              </div>
              <div>
                <AddedTag label="Pase QR automático" onRemove={() => onRemoveModule("ev-qr")} />
                <b>Gafete Digital #EVT-0842</b>
                <small>Enviado al correo del asistente listo para escanear en acceso.</small>
              </div>
            </div>
          )}
        </section>

        {hasCerts && (
          <section className="dm-addon-band dm-sec" data-mod-id="ev-certs">
            <div className="dm-addon-head">
              <b>🎓 Emisión Automática de Constancias PDF Post-Evento</b>
              <AddedTag label="Constancias PDF" onRemove={() => onRemoveModule("ev-certs")} />
            </div>
            <p style={{ fontSize: "13px", margin: 0 }}>
              Cada asistente acreditado descarga su certificado personalizado con folio verificable.
            </p>
          </section>
        )}
      </div>
    );
  }

  // ── 4. DEMO: BLOG O SITIO EDITORIAL ────────────────────────────────────────
  function renderBlog() {
    const hasAuthors = Boolean(modules["bl-authors"]);
    const hasNews = Boolean(modules["bl-newsletter"]);
    const hasPaywall = Boolean(modules["bl-paywall"]);
    const hasMigration = Boolean(modules["bl-migration"]);

    return (
      <div className="dm-body">
        <header className="dm-nav dm-sec">
          <div className="dm-brand">
            <i />
            <b>Pulso Editorial</b>
          </div>
          <div className="dm-nav-links">
            <span className="on">Portada</span>
            <span>Estrategia</span>
            <span>Tecnología</span>
            <span>Guías</span>
          </div>
          <span className="dm-pill">CMS Editorial Activo</span>
        </header>

        <section className="dm-bl-cover dm-sec" data-mod-id={hasPaywall ? "bl-paywall" : undefined}>
          <div className="dm-row-tags">
            <span className="dm-pill">Artículo de portada · 6 min lectura</span>
            {hasPaywall && <AddedTag label="Muro de pago / Membresías" onRemove={() => onRemoveModule("bl-paywall")} />}
          </div>
          <h3>Guía definitiva para posicionar contenido especializado en buscadores durante 2027</h3>
          <p>Estructura limpia, tipografía cómoda de lectura y optimización SEO automática en cada publicación.</p>
          {hasPaywall && (
            <div className="dm-paywall-gate">
              <b>🔒 Contenido exclusivo para suscriptores</b>
              <span>Inicia sesión o adquiere tu membresía mensual para leer el análisis completo.</span>
            </div>
          )}
        </section>

        {hasAuthors && (
          <section className="dm-addon-band dm-sec" data-mod-id="bl-authors">
            <div className="dm-addon-head">
              <b>✍️ Múltiples Autores y Permisos de Aprobación Editorial</b>
              <AddedTag label="Autores y roles" onRemove={() => onRemoveModule("bl-authors")} />
            </div>
            <div className="dm-authors-row">
              <span>👩‍💼 Ana Ruiz · <em>Editora en Jefe (Aprueba)</em></span>
              <span>👨‍💻 Carlos Soto · <em>Autor</em></span>
              <span>👩‍🔬 Laura Paz · <em>Colaboradora invitada</em></span>
            </div>
          </section>
        )}

        {hasNews && (
          <section className="dm-addon-band dm-sec" data-mod-id="bl-newsletter">
            <div className="dm-addon-head">
              <b>📩 Suscripción al Boletín Semanal (Resend · Mailchimp · Brevo)</b>
              <AddedTag label="Newsletter" onRemove={() => onRemoveModule("bl-newsletter")} />
            </div>
            <div className="dm-nl-form">
              <input type="email" readOnly value="lector@empresa.com" aria-label="Correo newsletter" />
              <button type="button" className="dm-btn-sm">Suscribirme gratis →</button>
            </div>
          </section>
        )}

        <section className="dm-grid-3 dm-sec">
          <div className="dm-card">
            <span className="dm-k">ESTRATEGIA</span>
            <b>Cómo estructurar guías que responden dudas reales de tus clientes</b>
          </div>
          <div className="dm-card">
            <span className="dm-k">TECNOLOGÍA</span>
            <b>Velocidad de carga y lectura limpia en teléfonos móviles</b>
          </div>
          <div className="dm-card">
            <span className="dm-k">CASOS</span>
            <b>De preguntas frecuentes a artículos que atraen tráfico orgánico</b>
          </div>
        </section>

        {hasMigration && (
          <section className="dm-addon-band dm-sec" data-mod-id="bl-migration">
            <div className="dm-addon-head">
              <b>🔄 Migración Histórica + Redirecciones SEO 301 Verificadas</b>
              <AddedTag label="Migración CMS" onRemove={() => onRemoveModule("bl-migration")} />
            </div>
            <p style={{ fontSize: "13px", margin: 0 }}>
              Tus artículos anteriores importados con imágenes, fechas, categorías y URLs redirigidas sin perder tráfico en Google.
            </p>
          </section>
        )}
      </div>
    );
  }

  // ── 5. DEMO: SITIO WEB CORPORATIVO E INSTITUCIONAL ─────────────────────────
  function renderCorporate() {
    const extraPages = modules["co-pages"] || 0;
    const advCmsCount = modules["co-cms-adv"] || 0;
    const hasErp = Boolean(modules["co-erp"]);
    const hasComp = Boolean(modules["co-compliance"]);

    const baseNav = ["Inicio", "Nosotros", "Servicios", "Casos", "Contacto"];
    const extraNav = EXTRA_CORP_PAGES.slice(0, extraPages);

    return (
      <div className={`dm-body${highContrast ? " dm-hc" : ""}`}>
        {hasComp && (
          <div className="dm-wcag-bar dm-sec" data-mod-id="co-compliance">
            <div className="dm-wcag-left">
              <span>🛡️ WCAG 2.1 AA · Seguridad Reforzada · Privacidad Integral</span>
              <button type="button" onClick={() => setHighContrast((v) => !v)}>
                {highContrast ? "Contraste estándar" : "Probar alto contraste AA+"}
              </button>
            </div>
            <AddedTag label="Normatividad / WCAG" onRemove={() => onRemoveModule("co-compliance")} />
          </div>
        )}

        <header className="dm-nav dm-sec">
          <div className="dm-brand">
            <i />
            <b>Grupo Industrial Norte</b>
          </div>
          <div className="dm-nav-links">
            {baseNav.map((item) => (
              <button
                key={item}
                type="button"
                className={corpPage === item ? "on" : ""}
                onClick={() => setCorpPage(item)}
              >
                {item}
              </button>
            ))}
          </div>
          {langs.length > 1 && (
            <div className="dm-lang-pills">
              {langs.map((l) => (
                <button key={l} type="button" className={siteLang === l ? "on" : ""} onClick={() => setSiteLang(l)}>
                  {l}
                </button>
              ))}
            </div>
          )}
        </header>

        {extraPages > 0 && (
          <div className="dm-subpages-bar dm-sec" data-mod-id="co-pages">
            <div className="dm-subpages-list">
              <em>+{extraPages} subpáginas:</em>
              {extraNav.map((p) => (
                <button key={p} type="button" className={corpPage === p ? "on" : ""} onClick={() => setCorpPage(p)}>
                  /{p.toLowerCase()}
                </button>
              ))}
            </div>
            <AddedTag label={`Páginas extra (×${extraPages})`} onRemove={() => onRemoveModule("co-pages")} />
          </div>
        )}

        <section className="dm-corp-hero dm-sec">
          <div>
            <span className="dm-pill">Vista activa: {corpPage} · Panel Admin + SEO incluidos</span>
            <h3>Soluciones industriales y logísticas con estándares internacionales de calidad</h3>
            <p>Presencia institucional sólida que respalda tus licitaciones, alianzas comerciales y atracción de clientes corporativos.</p>
          </div>
          <div className="dm-corp-kpis">
            <div><b>+18 años</b><span>Trayectoria</span></div>
            <div><b>99.6%</b><span>Entregas a tiempo</span></div>
            <div><b>ISO 9001</b><span>Certificación</span></div>
          </div>
        </section>

        <section className="dm-grid-3 dm-sec">
          <div className="dm-card"><b>División Manufactura</b><p>Procesos certificados de alta precisión para exportación.</p></div>
          <div className="dm-card"><b>Ingeniería y Proyectos</b><p>Desarrollo llave en mano adaptado a cada planta.</p></div>
          <div className="dm-card"><b>Soporte Institucional</b><p>Cobertura nacional y atención ejecutiva dedicada.</p></div>
        </section>

        {advCmsCount > 0 && (
          <section className="dm-addon-band dm-sec" data-mod-id="co-cms-adv">
            <div className="dm-addon-head">
              <b>🧩 Módulos CMS Corporativos a Medida ({advCmsCount} activos)</b>
              <AddedTag label={`CMS Avanzado (×${advCmsCount})`} onRemove={() => onRemoveModule("co-cms-adv")} />
            </div>
            <div className="dm-cms-grid">
              {CORP_CMS_MODULES.slice(0, advCmsCount).map((m) => (
                <div key={m.k} className="dm-cms-card">
                  <b>{m.title}</b>
                  <ul>
                    {m.items.map((it) => (
                      <li key={it}>• {it}</li>
                    ))}
                  </ul>
                  <span>{m.cta}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {hasErp && (
          <section className="dm-addon-band dm-sec" data-mod-id="co-erp">
            <div className="dm-addon-head">
              <b>🔗 Portal Conectado a Sistemas Externos (ERP · CRM · Facturación CFDI 4.0)</b>
              <AddedTag label="Integración ERP / API" onRemove={() => onRemoveModule("co-erp")} />
            </div>
            <div className="dm-pipeline">
              <span>Consulta de Pedidos SAP/Odoo</span>
              <i>⇄</i>
              <span>Descarga automática CFDI 4.0</span>
              <i>⇄</i>
              <span>Sincronización CRM Comercial</span>
            </div>
          </section>
        )}
      </div>
    );
  }

  // ── 6. DEMO: PANEL DE HOSTING Y MANTENIMIENTO ──────────────────────────────
  function renderHosting() {
    const hasTraffic = Boolean(modules["hm-traffic"]);
    const hasHours = Boolean(modules["hm-hours"]);
    const hasSla = Boolean(modules["hm-sla"]);

    return (
      <div className="dm-body">
        <header className="dm-nav dm-sec">
          <div className="dm-brand">
            <i />
            <b>ScaleGrid Cloud · Monitor</b>
          </div>
          <span className="dm-status-ok">● Todos los sistemas en línea (99.98%)</span>
        </header>

        <section className="dm-grid-3 dm-sec">
          <div className="dm-card">
            <span className="dm-k">SERVIDOR & SSL</span>
            <b>VPS Administrado + HTTPS</b>
            <p>Certificado renovado y firewall activo.</p>
          </div>
          <div className="dm-card">
            <span className="dm-k">RESPALDOS</span>
            <b>{hasTraffic ? "Copias Diarias Automatizadas" : "Copias Semanales Verificadas"}</b>
            <p>Restauración rápida ante cualquier eventualidad.</p>
          </div>
          <div className="dm-card">
            <span className="dm-k">SOPORTE MENSUAL</span>
            <b>{hasHours ? "Bolsa Evolución 4–8 hrs/mes" : "1 hora/mes cambios menores"}</b>
            <p>Actualizaciones de seguridad incluidas.</p>
          </div>
        </section>

        {hasTraffic && (
          <section className="dm-addon-band dm-sec" data-mod-id="hm-traffic">
            <div className="dm-addon-head">
              <b>🚀 Infraestructura de Alto Tráfico + Base de Datos Dedicada</b>
              <AddedTag label="Alto tráfico + BD diaria" onRemove={() => onRemoveModule("hm-traffic")} />
            </div>
            <div className="dm-pipeline">
              <span>Lun ✓</span><span>Mar ✓</span><span>Mié ✓</span><span>Jue ✓</span><span>Vie ✓</span><span>Sáb ✓</span><span>Dom ✓</span>
              <em>Respaldos diarios aislados + Caché de borde</em>
            </div>
          </section>
        )}

        {hasHours && (
          <section className="dm-addon-band dm-sec" data-mod-id="hm-hours">
            <div className="dm-addon-head">
              <b>🛠️ Bolsa Mensual de Evolución Continua (4 a 8 hrs / mes)</b>
              <AddedTag label="Bolsa 4–8 hrs/mes" onRemove={() => onRemoveModule("hm-hours")} />
            </div>
            <p style={{ fontSize: "13px", margin: 0 }}>
              Implementamos nuevas secciones, ajustes de conversión, banners de campaña o mejoras mes con mes.
            </p>
          </section>
        )}

        {hasSla && (
          <section className="dm-addon-band dm-sec" data-mod-id="hm-sla">
            <div className="dm-addon-head">
              <b>⚡ SLA de Respuesta Prioritaria (&lt; 4 horas + Fines de Semana)</b>
              <AddedTag label="SLA Prioritario < 4h" onRemove={() => onRemoveModule("hm-sla")} />
            </div>
            <p style={{ fontSize: "13px", margin: 0 }}>
              Línea directa de atención crítica para sitios cuyas campañas o ventas operan 24/7.
            </p>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="qb-wrap">
      {/* Barra de controles del visor (Escritorio/Móvil, Tema, Paleta de Marca) */}
      <div className="qb-toolbar">
        <div className="qb-devices" role="group" aria-label="Tamaño de pantalla del demo">
          <button
            type="button"
            className={device === "desktop" ? "on" : ""}
            onClick={() => setDevice("desktop")}
          >
            💻 Escritorio
          </button>
          <button
            type="button"
            className={device === "mobile" ? "on" : ""}
            onClick={() => setDevice("mobile")}
          >
            📱 Celular
          </button>
        </div>

        <div className="qb-swatches" aria-label="Color de marca del demo">
          <span>Color demo:</span>
          {BRAND_PRESETS.map((b) => (
            <button
              key={b.hex}
              type="button"
              title={b.name}
              aria-label={b.name}
              className={brandHex === b.hex ? "on" : ""}
              style={{ "--sw": b.hex }}
              onClick={() => setBrandHex(b.hex)}
            />
          ))}
          <button
            type="button"
            className="qb-theme-btn"
            onClick={() => setDarkSite((d) => !d)}
            title="Alternar modo claro / oscuro del sitio demo"
          >
            {darkSite ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
        </div>
      </div>

      {/* Ventana de navegador realista a gran escala */}
      <div className={`qb-browser-shell${device === "mobile" ? " is-mobile" : ""}`}>
        <div className={`qb-browser${darkSite ? " dark" : ""}`} style={siteVars}>
          <div className="qb-chrome">
            <span className="qb-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="qb-url">
              <span>🔒 https://{service.domainPreview}</span>
            </div>
            <div className="qb-chrome-badges">
              {globals.urgency && <span className="qb-badge-fast">⚡ Entrega Exprés</span>}
              {globals.branding && <span className="qb-badge-brand">🎨 Branding desde cero</span>}
              {globals.material && service.slug !== "landing-pages" && (
                <span className="qb-badge-mat">✍️ Textos + Fotos incluidos</span>
              )}
            </div>
          </div>

          <div className="qb-viewport" ref={viewportRef}>
            {service.slug === "landing-pages" && renderLanding()}
            {service.slug === "portafolios-y-sitios-personales" && renderPortfolio()}
            {service.slug === "micrositios-y-eventos" && renderEvent()}
            {service.slug === "blogs-y-sitios-de-contenido" && renderBlog()}
            {service.slug === "sitios-web-corporativos" && renderCorporate()}
            {service.slug === "hosting-y-mantenimiento" && renderHosting()}

            {/* Franja inferior de Hosting cuando se suma como complemento a un proyecto web */}
            {service.billing !== "monthly" && includeHosting && (
              <div className="dm-hosting-bar" data-mod-id="hosting-addon">
                <div>
                  <b>🟢 Hosting Administrado + SSL + Respaldos + Monitoreo 24/7 activo</b>
                  <span>
                    {Object.values(hostingModules).some((v) => v > 0)
                      ? "Con mejoras mensuales adicionales configuradas"
                      : "Tu sitio siempre rápido, respaldado y en línea"}
                  </span>
                </div>
                <AddedTag label="Plan Mensual" onRemove={() => onRemoveModule("hosting-addon")} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
