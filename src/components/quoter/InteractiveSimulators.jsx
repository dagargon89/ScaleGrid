import { useEffect, useMemo, useRef, useState } from "react";

export function AddedTag({ label, onRemove }) {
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

// Hook ligero para registrar timeouts y cancelarlos automáticamente al desmontar.
function useSafeTimers() {
  const timersRef = useRef([]);
  useEffect(() => {
    const list = timersRef.current;
    return () => {
      for (const id of list) clearTimeout(id);
      list.length = 0;
    };
  }, []);

  return (fn, ms) => {
    const id = setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  };
}

const MXN_FMT = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });

// ── 1. SIMULADOR CRM & AUTOMATIZACIÓN (Landing Page) ─────────────────────────
const CRM_STAGES = [
  { id: "nuevo", title: "Nuevo Lead" },
  { id: "contactado", title: "Contactado" },
  { id: "cotizacion", title: "Cotización" },
];

const INITIAL_CRM_LEADS = [
  { id: "l-1", name: "Carlos Méndez", phone: "656 318 4410", amount: 18500, stage: "nuevo", source: "Google Ads" },
  { id: "l-2", name: "Sofía Ramos", phone: "81 2049 8821", amount: 26000, stage: "contactado", source: "Meta Ads" },
  { id: "l-3", name: "Roberto Díaz", phone: "55 4891 1034", amount: 34000, stage: "cotizacion", source: "Orgánico" },
];

const DEMO_NAMES = [
  { name: "Valeria Ochoa", phone: "656 890 1122", amount: 22000 },
  { name: "Fernando Garza", phone: "81 4420 7731", amount: 19500 },
  { name: "Mariana Silva", phone: "33 1902 5540", amount: 28000 },
];

export function CrmLiveSimulator({ incomingLead, onRemove }) {
  const [leads, setLeads] = useState(INITIAL_CRM_LEADS);
  const [step, setStep] = useState(0); // 0=idle, 1=webhook, 2=hubspot, 3=whatsapp
  const [showJson, setShowJson] = useState(false);
  const [lastPayload, setLastPayload] = useState({
    event: "lead.created",
    webhook: "https://n8n.tuempresa.mx/webhook/crm-sync",
    lead: { nombre: "Carlos Méndez", telefono: "656 318 4410", origen: "Landing Page" },
  });
  const demoIdxRef = useRef(0);
  const lastProcessedIdRef = useRef(null);
  const scheduleTimer = useSafeTimers();

  function triggerLeadFlow({ id, name, phone, source = "Landing Hero", amount = 24000 }) {
    const cleanName = (name || "").trim() || "Prospecto Demo";
    const cleanPhone = (phone || "").trim() || "656 000 0000";
    setLastPayload({
      event: "lead.created",
      timestamp: "2026-12-02T16:40:12Z",
      webhook: "https://n8n.tuempresa.mx/webhook/hubspot-sync",
      status: "200 OK",
      lead: { nombre: cleanName, telefono: cleanPhone, origen: source, pipeline: "Ventas B2B" },
    });

    setStep(1);
    scheduleTimer(() => setStep(2), 350);
    scheduleTimer(() => {
      setStep(3);
      setLeads((prev) => [
        { id, name: cleanName, phone: cleanPhone, amount, stage: "nuevo", source, fresh: true },
        ...prev,
      ]);
    }, 700);
  }

  useEffect(() => {
    if (!incomingLead || incomingLead.id === lastProcessedIdRef.current) return;
    lastProcessedIdRef.current = incomingLead.id;
    triggerLeadFlow(incomingLead);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingLead]);

  function handleSimulateClick() {
    const sample = DEMO_NAMES[demoIdxRef.current % DEMO_NAMES.length];
    demoIdxRef.current += 1;
    triggerLeadFlow({
      id: `sim-${Date.now()}-${demoIdxRef.current}`,
      name: sample.name,
      phone: sample.phone,
      amount: sample.amount,
      source: "Simulación",
    });
  }

  function advanceLead(leadId) {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const idx = CRM_STAGES.findIndex((s) => s.id === l.stage);
        const nextStage = CRM_STAGES[Math.min(CRM_STAGES.length - 1, idx + 1)].id;
        return { ...l, stage: nextStage, fresh: false };
      })
    );
  }

  const totalPipeline = leads.reduce((sum, l) => sum + l.amount, 0);

  return (
    <section className="dm-addon-band dm-sec" data-mod-id="lp-crm">
      <div className="dm-addon-head">
        <b>⚡ Simulador CRM & Automatización en Vivo</b>
        <div className="sim-head-actions">
          <button type="button" className="sim-btn-primary" onClick={handleSimulateClick}>
            ▶ Simular entrada de prospecto
          </button>
          <button type="button" className="sim-btn-ghost" onClick={() => setShowJson((v) => !v)}>
            {showJson ? "Ocultar JSON" : "Ver JSON Webhook"}
          </button>
          <AddedTag label="CRM / Webhook" onRemove={onRemove} />
        </div>
      </div>

      <div className="sim-steps" aria-live="polite">
        <span className={`sim-step${step >= 1 ? " done" : ""}`}>
          1. Webhook n8n {step >= 1 ? "· 200 OK" : ""}
        </span>
        <i>→</i>
        <span className={`sim-step${step >= 2 ? " done" : ""}`}>
          2. Alta en HubSpot CRM {step >= 2 ? "✓" : ""}
        </span>
        <i>→</i>
        <span className={`sim-step${step >= 3 ? " done" : ""}`}>
          3. Alerta WhatsApp al asesor {step >= 3 ? "✓" : ""}
        </span>
        <span className="sim-metric-pill">
          {leads.length} leads · ${MXN_FMT.format(totalPipeline)} MXN
        </span>
      </div>

      {showJson && <pre className="sim-json">{JSON.stringify(lastPayload, null, 2)}</pre>}

      <div className="sim-kanban">
        {CRM_STAGES.map((st) => {
          const colLeads = leads.filter((l) => l.stage === st.id);
          return (
            <div key={st.id} className="sim-col">
              <div className="sim-col-head">
                <span>{st.title}</span>
                <em>{colLeads.length}</em>
              </div>
              <div className="sim-col-list">
                {colLeads.map((l) => (
                  <div key={l.id} className={`sim-lead-card${l.fresh ? " fresh" : ""}`}>
                    <div className="sim-lead-top">
                      <b>{l.name}</b>
                      <span>${MXN_FMT.format(l.amount)}</span>
                    </div>
                    <small>{l.phone} · {l.source}</small>
                    {st.id !== "cotizacion" && (
                      <button type="button" className="sim-mini-act" onClick={() => advanceLead(l.id)}>
                        Avanzar →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ── 2. SIMULADORES DE PORTAFOLIO (CMS y Agenda) ──────────────────────────────
const CMS_TONES = [
  { name: "Rosa", hex: "#ec4899" },
  { name: "Esmeralda", hex: "#10b981" },
  { name: "Índigo", hex: "#6366f1" },
  { name: "Ámbar", hex: "#f59e0b" },
];

export function PortfolioCmsSimulator({ customProjects, onPublish, onDelete, onRemove }) {
  const [title, setTitle] = useState("Rediseño Ecommerce B2B");
  const [cat, setCat] = useState("Web");
  const [tone, setTone] = useState(CMS_TONES[0].hex);

  function handleSubmit(e) {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    onPublish({
      id: `cms-${Date.now()}`,
      title: clean,
      cat,
      year: "Nuevo",
      tone,
    });
    setTitle("");
  }

  return (
    <section className="dm-addon-band dm-sec" data-mod-id="pf-cms">
      <div className="dm-addon-head">
        <b>📂 Panel CMS Autoadministrable · Publica en tu galería</b>
        <AddedTag label="Panel CMS" onRemove={onRemove} />
      </div>

      <form className="sim-form-inline" onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nombre del nuevo caso de estudio…"
          aria-label="Título del caso de estudio"
        />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Categoría">
          <option value="Web">Web</option>
          <option value="Producto">Producto</option>
          <option value="Identidad">Identidad</option>
        </select>
        <div className="sim-tone-dots" role="group" aria-label="Color de portada">
          {CMS_TONES.map((t) => (
            <button
              key={t.hex}
              type="button"
              className={tone === t.hex ? "on" : ""}
              style={{ "--sw": t.hex }}
              title={t.name}
              onClick={() => setTone(t.hex)}
            />
          ))}
        </div>
        <button type="submit" className="sim-btn-primary">
          + Publicar caso en vivo
        </button>
      </form>

      {customProjects.length > 0 && (
        <div className="sim-cms-published">
          <span>Publicados desde CMS ({customProjects.length}):</span>
          {customProjects.map((p) => (
            <span key={p.id} className="sim-pub-pill">
              <b>{p.title}</b> ({p.cat})
              <button type="button" onClick={() => onDelete(p.id)} title="Eliminar caso">
                🗑️ Quitar
              </button>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

export function PortfolioAgendaSimulator({ onRemove }) {
  const [day, setDay] = useState("Mar 15");
  const [slot, setSlot] = useState("10:00 AM");
  const [booked, setBooked] = useState(false);

  return (
    <section className="dm-addon-band dm-sec" data-mod-id="pf-agenda">
      <div className="dm-addon-head">
        <b>📅 Agenda una sesión de descubrimiento (30 min · Cal.com / Calendly)</b>
        <AddedTag label="Agenda integrada" onRemove={onRemove} />
      </div>

      {booked ? (
        <div className="sim-ok">
          <span>✓ Videollamada confirmada para el <b>{day}</b> a las <b>{slot}</b> (invitación enviada).</span>
          <button type="button" className="sim-btn-ghost" onClick={() => setBooked(false)}>
            Cambiar horario
          </button>
        </div>
      ) : (
        <div className="dm-cal-row">
          {["Lun 14", "Mar 15", "Jue 17"].map((d) => (
            <button key={d} type="button" className={day === d ? "on" : ""} onClick={() => setDay(d)}>
              {d}
            </button>
          ))}
          <span className="dm-cal-sep">Hora:</span>
          {["10:00 AM", "12:30 PM", "04:30 PM"].map((h) => (
            <button key={h} type="button" className={slot === h ? "on" : ""} onClick={() => setSlot(h)}>
              {h}
            </button>
          ))}
          <button type="button" className="sim-btn-primary" onClick={() => setBooked(true)}>
            Confirmar cita →
          </button>
        </div>
      )}
    </section>
  );
}

// ── 3. SIMULADORES DE EVENTO (Checkout, QR y Constancias) ────────────────────
export function EventCheckoutAndQrSimulator({ hasTickets, hasQr, hasCerts, onRemove }) {
  const [tier, setTier] = useState("vip");
  const [qty, setQty] = useState(1);
  const [attendee, setAttendee] = useState("Andrea Morales");
  const [folio, setFolio] = useState("#EVT-0842");
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [certName, setCertName] = useState("Andrea Morales");
  const [certReady, setCertReady] = useState(false);
  const scheduleTimer = useSafeTimers();

  const unitPrice = tier === "vip" ? 2400 : 1200;
  const total = unitPrice * qty;

  function handlePay() {
    if (paying) return;
    setPaying(true);
    setScanned(false);
    scheduleTimer(() => {
      const num = 1000 + Math.floor(Math.random() * 8900);
      setFolio(`#EVT-${num}`);
      setCertName(attendee.trim() || "Andrea Morales");
      setPaying(false);
      setPaid(true);
    }, 400);
  }

  return (
    <>
      {(hasTickets || hasQr) && (
        <section className="dm-ev-reg dm-sec" data-mod-id={hasTickets ? "ev-tickets" : "ev-qr"}>
          {hasTickets ? (
            <div className="dm-tickets-box">
              <div className="dm-addon-head">
                <b>💳 Venta de Boletos en Línea (Stripe · Mercado Pago)</b>
                <AddedTag label="Cobro en línea" onRemove={() => onRemove("ev-tickets")} />
              </div>

              <div className="dm-tiers">
                <button type="button" className={tier === "gen" ? "on" : ""} onClick={() => { setTier("gen"); setPaid(false); }}>
                  <b>Acceso General</b>
                  <span>$1,200 MXN · Conferencias</span>
                </button>
                <button type="button" className={tier === "vip" ? "on" : ""} onClick={() => { setTier("vip"); setPaid(false); }}>
                  <b>Pase Completo VIP</b>
                  <span>$2,400 MXN · Talleres + Networking</span>
                </button>
              </div>

              <div className="sim-form-inline">
                <input
                  type="text"
                  value={attendee}
                  onChange={(e) => { setAttendee(e.target.value); setPaid(false); }}
                  placeholder="Nombre del asistente"
                  aria-label="Nombre del asistente"
                />
                <select value={qty} onChange={(e) => { setQty(Number(e.target.value)); setPaid(false); }} aria-label="Boletos">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "boleto" : "boletos"}</option>
                  ))}
                </select>
                <button type="button" className="sim-btn-primary" onClick={handlePay} disabled={paying}>
                  {paying ? "Autorizando…" : `Simular pago $${MXN_FMT.format(total)} MXN →`}
                </button>
              </div>

              {paid && (
                <div className="sim-ok">
                  <span>✓ Pago aprobado · Folio <b>{folio}</b> a nombre de <b>{attendee || "Andrea Morales"}</b>.</span>
                </div>
              )}
            </div>
          ) : (
            <div className="dm-card">
              <b>Registro gratuito de asistentes</b>
              <p>Formulario conectado a tu correo o Google Sheets para confirmar lugar.</p>
            </div>
          )}

          {hasQr && (
            <div className={`dm-qr-pass${scanned ? " scanned" : ""}`} data-mod-id="ev-qr">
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
              <div style={{ flex: 1 }}>
                <div className="dm-addon-head">
                  <AddedTag label="Pase QR automático" onRemove={() => onRemove("ev-qr")} />
                  <button type="button" className="sim-btn-ghost" onClick={() => setScanned((v) => !v)}>
                    {scanned ? "Reiniciar escáner" : "📷 Simular escaneo en puerta"}
                  </button>
                </div>
                <b>Gafete Digital {folio} · {attendee || "Andrea Morales"}</b>
                <small>
                  {scanned
                    ? "✓ ACCESO VALIDADO en Entrada Principal · Check-in registrado"
                    : "Enviado al correo del asistente listo para escanear en acceso."}
                </small>
              </div>
            </div>
          )}
        </section>
      )}

      {hasCerts && (
        <section className="dm-addon-band dm-sec" data-mod-id="ev-certs">
          <div className="dm-addon-head">
            <b>🎓 Generador Automático de Constancias PDF Post-Evento</b>
            <AddedTag label="Constancias PDF" onRemove={() => onRemove("ev-certs")} />
          </div>
          <div className="sim-form-inline">
            <input
              type="text"
              value={certName}
              onChange={(e) => { setCertName(e.target.value); setCertReady(false); }}
              placeholder="Nombre completo en constancia"
              aria-label="Nombre en constancia"
            />
            <button type="button" className="sim-btn-primary" onClick={() => setCertReady(true)}>
              Generar constancia PDF
            </button>
          </div>
          {certReady && (
            <div className="sim-cert-preview">
              <div>
                <small>FORO INNOVACIÓN 2027 · CONSTANCIA OFICIAL</small>
                <b>Se otorga a: {certName || "Andrea Morales"}</b>
                <span>Folio verificable {folio}-CERT · Descarga PDF lista ✓</span>
              </div>
              <em>🏅 SELLO DIGITAL</em>
            </div>
          )}
        </section>
      )}
    </>
  );
}

// ── 4. SIMULADORES DE BLOG EDITORIAL ─────────────────────────────────────────
export function BlogEditorialSimulators({
  hasAuthors,
  hasNews,
  hasPaywall,
  hasMigration,
  paywallUnlocked,
  onTogglePaywall,
  onPublishArticle,
  onRemove,
}) {
  const [draftApproved, setDraftApproved] = useState(false);
  const [nlEmail, setNlEmail] = useState("lector@empresa.com");
  const [subsCount, setSubsCount] = useState(4512);
  const [nlSent, setNlSent] = useState(false);
  const [migProgress, setMigProgress] = useState(0);
  const [migRunning, setMigRunning] = useState(false);
  const scheduleTimer = useSafeTimers();

  function handleApproveDraft() {
    if (draftApproved) return;
    setDraftApproved(true);
    onPublishArticle({
      cat: "TENDENCIAS",
      title: "Tendencias B2B 2027: cómo captar demanda orgánica sin depender solo de anuncios",
      author: "Carlos Soto · Aprobado por Ana Ruiz",
    });
  }

  function handleSubscribe(e) {
    e.preventDefault();
    if (!nlEmail.trim()) return;
    setNlSent(true);
    setSubsCount((c) => c + 1);
  }

  function handleRunMigration() {
    if (migRunning) return;
    setMigRunning(true);
    setMigProgress(25);
    scheduleTimer(() => setMigProgress(65), 250);
    scheduleTimer(() => {
      setMigProgress(100);
      setMigRunning(false);
    }, 550);
  }

  return (
    <>
      {hasAuthors && (
        <section className="dm-addon-band dm-sec" data-mod-id="bl-authors">
          <div className="dm-addon-head">
            <b>✍️ Flujo Editorial Multi-Autor y Aprobación</b>
            <AddedTag label="Autores y roles" onRemove={() => onRemove("bl-authors")} />
          </div>
          <div className="dm-authors-row">
            <span>👩‍💼 Ana Ruiz · <em>Editora en Jefe</em></span>
            <span>👨‍💻 Carlos Soto · <em>Autor</em></span>
            <span>👩‍🔬 Laura Paz · <em>Colaboradora</em></span>
          </div>
          <div className="sim-draft-row">
            <div>
              <b>Borrador en revisión:</b> “Tendencias B2B 2027” por Carlos Soto
            </div>
            {draftApproved ? (
              <span className="sim-ok-inline">✓ Aprobado y publicado en portada</span>
            ) : (
              <button type="button" className="sim-btn-primary" onClick={handleApproveDraft}>
                ✓ Aprobar y publicar
              </button>
            )}
          </div>
        </section>
      )}

      {hasNews && (
        <section className="dm-addon-band dm-sec" data-mod-id="bl-newsletter">
          <div className="dm-addon-head">
            <b>📩 Suscripción a Newsletter ({MXN_FMT.format(subsCount)} suscriptores · Resend)</b>
            <AddedTag label="Newsletter" onRemove={() => onRemove("bl-newsletter")} />
          </div>
          <form className="dm-nl-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={nlEmail}
              onChange={(e) => { setNlEmail(e.target.value); setNlSent(false); }}
              aria-label="Correo newsletter"
            />
            <button type="submit" className="dm-btn-sm">Suscribirme gratis →</button>
          </form>
          {nlSent && (
            <div className="sim-ok">
              <span>✓ Correo <b>{nlEmail}</b> registrado en lista semanal vía Resend.</span>
            </div>
          )}
        </section>
      )}

      {hasPaywall && (
        <section className="dm-addon-band dm-sec" data-mod-id="bl-paywall-ctrl">
          <div className="dm-addon-head">
            <b>🔐 Control de Muro de Pago / Membresías</b>
            <button type="button" className="sim-btn-primary" onClick={onTogglePaywall}>
              {paywallUnlocked ? "🔒 Volver a vista de visitante" : "🔓 Simular acceso de miembro"}
            </button>
          </div>
        </section>
      )}

      {hasMigration && (
        <section className="dm-addon-band dm-sec" data-mod-id="bl-migration">
          <div className="dm-addon-head">
            <b>🔄 Migración Histórica desde WordPress + Redirecciones 301</b>
            <div className="sim-head-actions">
              <button type="button" className="sim-btn-primary" onClick={handleRunMigration}>
                {migProgress === 100 ? "✓ Migración verificada" : "▶ Simular migración WordPress"}
              </button>
              <AddedTag label="Migración CMS" onRemove={() => onRemove("bl-migration")} />
            </div>
          </div>
          <div className="sim-progress">
            <div className="sim-progress-track">
              <div className="sim-progress-fill" style={{ width: `${migProgress}%` }} />
            </div>
            <span>
              {migProgress === 0
                ? "Listo para importar archivo histórico XML/REST"
                : migProgress < 100
                ? `Importando artículos e imágenes… ${migProgress}%`
                : "✓ 320 posts importados · 320 redirecciones 301 activas (0 errores 404)"}
            </span>
          </div>
        </section>
      )}
    </>
  );
}

// ── 5. SIMULADORES CORPORATIVOS (CMS Avanzado y ERP/CFDI) ───────────────────
const BRANCHES = [
  { id: "chih", city: "Chihuahua", addr: "Parque Industrial Norte #420", tel: "614 000 1122", x: 78, y: 42 },
  { id: "mty", city: "Monterrey", addr: "Av. Lázaro Cárdenas #1850", tel: "81 0000 3344", x: 162, y: 66 },
  { id: "qro", city: "Querétaro", addr: "Corredor Aeroespacial Km 14", tel: "442 000 5566", x: 138, y: 108 },
];

export function CorporateCmsSimulator({ count, onRemove }) {
  const [jobs, setJobs] = useState([
    "Ing. de Automatización · Cd. Juárez",
    "Ejecutivo Comercial B2B · Remoto",
  ]);
  const [newJob, setNewJob] = useState("");
  const [appliedJob, setAppliedJob] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]);
  const [catQuery, setCatQuery] = useState("");
  const [downloadedPdf, setDownloadedPdf] = useState(false);
  const [supplierSent, setSupplierSent] = useState(false);

  function addJob(e) {
    e.preventDefault();
    if (!newJob.trim()) return;
    setJobs((prev) => [newJob.trim(), ...prev]);
    setNewJob("");
  }

  const pdfItems = [
    { name: "Fichas Técnicas 2027 (PDF · 4.2 MB)", tag: "Manufactura" },
    { name: "Manual ISO 9001 y Certificaciones (PDF · 1.8 MB)", tag: "Calidad" },
  ].filter((it) => !catQuery.trim() || it.name.toLowerCase().includes(catQuery.toLowerCase()));

  return (
    <section className="dm-addon-band dm-sec" data-mod-id="co-cms-adv">
      <div className="dm-addon-head">
        <b>🧩 Módulos CMS Corporativos Interactivos ({count} activos)</b>
        <AddedTag label={`CMS Avanzado (×${count})`} onRemove={onRemove} />
      </div>

      <div className="dm-cms-grid">
        {count >= 1 && (
          <div className="dm-cms-card">
            <b>1. Bolsa de Vacantes Autoadministrable</b>
            <form className="sim-form-inline" onSubmit={addJob}>
              <input
                type="text"
                value={newJob}
                onChange={(e) => setNewJob(e.target.value)}
                placeholder="Nueva vacante…"
                aria-label="Nueva vacante"
              />
              <button type="submit" className="sim-mini-act">+ Publicar</button>
            </form>
            <ul>
              {jobs.slice(0, 3).map((j) => (
                <li key={j} className="sim-job-item">
                  <span>• {j}</span>
                  <button type="button" className="sim-mini-act" onClick={() => setAppliedJob(j)}>
                    {appliedJob === j ? "✓ Postulado" : "Postularme"}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {count >= 2 && (
          <div className="dm-cms-card">
            <b>2. Directorio de Plantas con Mapa</b>
            <div className="sim-map-wrap">
              <svg viewBox="0 0 240 135" className="sim-map" aria-label="Mapa interactivo de plantas">
                <path d="M18,24 L95,18 L145,42 L196,55 L214,88 L156,120 L92,114 L46,72 Z" className="sim-map-land" />
                {BRANCHES.map((b) => {
                  const active = b.id === selectedBranch.id;
                  return (
                    <g key={b.id} onClick={() => setSelectedBranch(b)} style={{ cursor: "pointer" }}>
                      <circle cx={b.x} cy={b.y} r={active ? 8 : 5.5} className={active ? "sim-pin on" : "sim-pin"} />
                      <text x={b.x + 10} y={b.y + 4} className="sim-pin-lbl">{b.city}</text>
                    </g>
                  );
                })}
              </svg>
              <div className="sim-branch-info">
                <b>Planta {selectedBranch.city}</b>
                <small>{selectedBranch.addr} · Tel. {selectedBranch.tel}</small>
              </div>
            </div>
          </div>
        )}

        {count >= 3 && (
          <div className="dm-cms-card">
            <b>3. Catálogo Técnico Descargable</b>
            <input
              type="search"
              value={catQuery}
              onChange={(e) => setCatQuery(e.target.value)}
              placeholder="Filtrar documento…"
              className="sim-input-sm"
              aria-label="Filtrar catálogo"
            />
            <ul>
              {pdfItems.map((it) => (
                <li key={it.name}>• {it.name}</li>
              ))}
            </ul>
            <button type="button" className="sim-mini-act" onClick={() => setDownloadedPdf(true)}>
              {downloadedPdf ? "✓ Descarga PDF simulada" : "Simular descarga PDF ↓"}
            </button>
          </div>
        )}

        {count >= 4 && (
          <div className="dm-cms-card">
            <b>4. Portal de Licitaciones y Proveedores</b>
            <ul>
              <li>• Convocatoria abierta #LIC-09 (Cierre 18 Dic)</li>
              <li>• Requisitos fiscales y alta digital</li>
            </ul>
            <button type="button" className="sim-mini-act" onClick={() => setSupplierSent(true)}>
              {supplierSent ? "✓ Folio asignado: #PROV-2027-04" : "Registrar proveedor →"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

const ERP_ORDERS = [
  { id: "PED-4081", client: "Maquiladora Alfa", status: "En tránsito · Aduana Norte", total: "$148,200 MXN" },
  { id: "PED-4095", client: "Distribuidora Centro", status: "Surtido en almacén (98%)", total: "$84,500 MXN" },
  { id: "PED-4102", client: "Grupo Aeroespacial", status: "Entregado y facturado", total: "$215,000 MXN" },
];

export function ErpCfdiSimulator({ onRemove }) {
  const [tab, setTab] = useState("orders");
  const [selectedOrder, setSelectedOrder] = useState(ERP_ORDERS[0]);
  const [rfc, setRfc] = useState("XAXX010101000");
  const [uuid, setUuid] = useState("");

  function handleStamp(e) {
    e.preventDefault();
    setUuid("8A4F2C10-9B3E-4D12-A8F1-5E22C0917B44");
  }

  return (
    <section className="dm-addon-band dm-sec" data-mod-id="co-erp">
      <div className="dm-addon-head">
        <b>🔗 Portal Conectado a Sistemas Externos (ERP · CRM · CFDI 4.0)</b>
        <AddedTag label="Integración ERP / API" onRemove={onRemove} />
      </div>

      <div className="sim-tabs">
        <button type="button" className={tab === "orders" ? "on" : ""} onClick={() => setTab("orders")}>
          📦 Rastreo de Pedidos SAP/Odoo
        </button>
        <button type="button" className={tab === "cfdi" ? "on" : ""} onClick={() => setTab("cfdi")}>
          🧾 Portal Facturación CFDI 4.0
        </button>
      </div>

      {tab === "orders" ? (
        <div className="sim-erp-box">
          <div className="sim-pills-row">
            {ERP_ORDERS.map((o) => (
              <button
                key={o.id}
                type="button"
                className={selectedOrder.id === o.id ? "on" : ""}
                onClick={() => setSelectedOrder(o)}
              >
                {o.id}
              </button>
            ))}
          </div>
          <div className="sim-order-detail">
            <b>{selectedOrder.id} · {selectedOrder.client}</b>
            <span>Estado ERP en vivo: <em>{selectedOrder.status}</em> · Monto: {selectedOrder.total}</span>
          </div>
        </div>
      ) : (
        <form className="sim-erp-box" onSubmit={handleStamp}>
          <div className="sim-form-inline">
            <input
              type="text"
              value={rfc}
              onChange={(e) => { setRfc(e.target.value.toUpperCase()); setUuid(""); }}
              placeholder="RFC del cliente"
              aria-label="RFC para factura de prueba"
            />
            <button type="submit" className="sim-btn-primary">
              Timbrar factura CFDI de prueba
            </button>
          </div>
          {uuid && (
            <div className="sim-ok">
              <span>✓ UUID generado para <b>{rfc || "XAXX010101000"}</b>: <code className="sim-uuid">{uuid}</code></span>
              <span className="sim-dl-badges">XML ✓ · PDF ✓</span>
            </div>
          )}
        </form>
      )}
    </section>
  );
}

// ── 6. SIMULADORES DE HOSTING Y MANTENIMIENTO ────────────────────────────────
export function HostingSimulators({ hasTraffic, hasHours, hasSla, onRemove }) {
  const [snapshots, setSnapshots] = useState(["Hoy 03:00 AM · BD + Archivos (OK)"]);
  const [spikeActive, setSpikeActive] = useState(false);
  const [hoursLeft, setHoursLeft] = useState(6.0);
  const [tickets, setTickets] = useState([
    "Cambio de banner promocional (1.0h) · Completado",
    "Ajuste de formulario CRM (1.0h) · Completado",
  ]);
  const [slaAlert, setSlaAlert] = useState(false);

  return (
    <>
      {hasTraffic && (
        <section className="dm-addon-band dm-sec" data-mod-id="hm-traffic">
          <div className="dm-addon-head">
            <b>🚀 Infraestructura de Alto Tráfico + Respaldos Diarios</b>
            <div className="sim-head-actions">
              <button
                type="button"
                className="sim-btn-primary"
                onClick={() =>
                  setSnapshots((s) => [`Ahora mismo · Snapshot manual #${s.length + 1} (OK)`, ...s.slice(0, 2)])
                }
              >
                ▶ Ejecutar respaldo ahora
              </button>
              <button type="button" className="sim-btn-ghost" onClick={() => setSpikeActive((v) => !v)}>
                {spikeActive ? "Tráfico normal" : "Simular pico 2,400 visitas/min"}
              </button>
              <AddedTag label="Alto tráfico + BD diaria" onRemove={() => onRemove("hm-traffic")} />
            </div>
          </div>
          <div className="sim-ok">
            <span>
              {spikeActive
                ? "⚡ Autoescalado activo: 2,400 visitas/min atendidas · Latencia 42 ms (0 caídas)"
                : `Último respaldo: ${snapshots[0]}`}
            </span>
          </div>
        </section>
      )}

      {hasHours && (
        <section className="dm-addon-band dm-sec" data-mod-id="hm-hours">
          <div className="dm-addon-head">
            <b>🛠️ Bolsa Mensual de Evolución ({hoursLeft.toFixed(1)} hrs disponibles)</b>
            <div className="sim-head-actions">
              <button
                type="button"
                className="sim-btn-primary"
                disabled={hoursLeft < 1.5}
                onClick={() => {
                  setHoursLeft((h) => Math.max(0, h - 1.5));
                  setTickets((t) => [`Nueva sección de campaña (1.5h) · En sprint`, ...t]);
                }}
              >
                + Solicitar cambio (1.5h)
              </button>
              <AddedTag label="Bolsa 4–8 hrs/mes" onRemove={() => onRemove("hm-hours")} />
            </div>
          </div>
          <ul className="sim-list-mini">
            {tickets.slice(0, 3).map((t) => (
              <li key={t}>• {t}</li>
            ))}
          </ul>
        </section>
      )}

      {hasSla && (
        <section className="dm-addon-band dm-sec" data-mod-id="hm-sla">
          <div className="dm-addon-head">
            <b>⚡ SLA de Respuesta Prioritaria (&lt; 4 hrs / Fines de Semana)</b>
            <div className="sim-head-actions">
              <button type="button" className="sim-btn-primary" onClick={() => setSlaAlert(true)}>
                🚨 Simular ticket prioritario
              </button>
              <AddedTag label="SLA Prioritario < 4h" onRemove={() => onRemove("hm-sla")} />
            </div>
          </div>
          {slaAlert && (
            <div className="sim-ok">
              <span>✓ Incidente #SLA-91 asignado a ingeniero de guardia · Respuesta estimada: <b>14 min</b>.</span>
            </div>
          )}
        </section>
      )}
    </>
  );
}
