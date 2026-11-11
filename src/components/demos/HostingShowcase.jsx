import "../../styles/showcase-hosting.css";
import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, toDomain } from "./shared";

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  <path d="M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16v4M17 18h4M5 3v3M3.5 4.5h3" />,
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" />,
  <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
];

// Landing de hosting y mantenimiento: aquí el producto no es un sitio sino el
// cuidado que hay detrás. La imagen principal es una consola de "estado de tu
// sitio" que funciona (con datos simulados) y el resto de la página la refleja.

// ── Trazo del monitor ──
// Es una función pura del tiempo: así el servidor puede prerenderizar un trazo
// fijo y el navegador lo continúa sin saltos. `marks` guarda desde cuándo el
// sitio responde (up) o no, para dibujar la línea plana durante la caída.
const TRACE_W = 600, TRACE_H = 150, BASE = 112, AMP = 84, SPAN = 8, PERIOD = 1.5, POINTS = 420;
const START_T = 8.3;
const START_MARKS = [{ t: -1000.5, up: true }];
const bump = (u, c, w) => Math.exp(-(((u - c) / w) ** 2));
const beat = (u) => -0.12 * bump(u, 0.2, 0.022) + bump(u, 0.26, 0.02) - 0.28 * bump(u, 0.32, 0.024) + 0.16 * bump(u, 0.56, 0.06);
const markAt = (marks, t) => {
  let m = marks[0];
  for (const e of marks) { if (e.t <= t) m = e; else break; }
  return m;
};
// Respuesta simulada de cada comprobación: varía de un latido a otro, sin azar.
const beatMs = (k) => 168 + ((Math.abs(k) * 47) % 53);

function buildTrace(now, marks) {
  const d = { up: "", down: "" };
  let prev = null, y = BASE;
  for (let i = 0; i <= POINTS; i++) {
    const t = now - SPAN + (i / POINTS) * SPAN;
    const m = markAt(marks, t);
    const key = m.up ? "up" : "down";
    y = BASE;
    if (m.up) {
      const s = (t - m.t) / PERIOD;
      const k = Math.floor(s);
      y = BASE - AMP * (0.7 + (beatMs(k) - 168) / 180) * beat(s - k) - 1.1 * Math.sin(t * 7);
    }
    const pt = `${((i / POINTS) * TRACE_W).toFixed(1)} ${y.toFixed(1)}`;
    if (key !== prev) {
      if (prev) d[prev] += `L${pt}`;
      d[key] += `M${pt}`;
    } else d[key] += `L${pt}`;
    prev = key;
  }
  return { up: d.up, down: d.down, y };
}
const STATIC_TRACE = buildTrace(START_T, START_MARKS);

// ── Secuencia de la caída simulada (acelerada para la demostración) ──
const STEPS = [
  { id: "detected", label: "Falla detectada", icon: <path d="M12 3 2.5 19.5h19zM12 10v4.5M12 17.2v.1" /> },
  { id: "restoring", label: "Restaurar respaldo", icon: <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l2.5 2.5" /> },
  { id: "verifying", label: "Verificar", icon: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></> },
  { id: "recovered", label: "En línea", icon: <path d="m5 12 5 5 9-10" /> },
];
const PHASES = {
  online: { tone: "good", pill: "En línea", head: "Tu sitio responde con normalidad.", step: -1 },
  down: { tone: "bad", pill: "Sin respuesta", head: "El sitio dejó de responder. Comprobando de nuevo…", step: -1 },
  detected: { tone: "bad", pill: "Fuera de línea", head: "Falla detectada: tu sitio no responde.", step: 0 },
  restoring: { tone: "busy", pill: "Restaurando", head: "Restaurando desde el respaldo más reciente.", step: 1 },
  verifying: { tone: "busy", pill: "Verificando", head: "Comprobando que todo vuelva a responder.", step: 2 },
  recovered: { tone: "good", pill: "En línea", head: "De vuelta en línea, restaurado desde el respaldo.", step: 3 },
};
const TONE_ICON = {
  good: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  bad: <path d="M12 3 2.5 19.5h19zM12 10v4.5M12 17.2v.1" />,
  busy: <path d="M12 3a9 9 0 1 0 9 9" />,
};

const BASE_BACKUPS = [
  { n: 3, kind: "periódico" },
  { n: 2, kind: "periódico" },
  { n: 1, kind: "periódico" },
];
const BASE_UPDATES = [
  { id: "u1", name: "Sistema del sitio", note: "Parche de seguridad", state: "pending" },
  { id: "u2", name: "Formulario de contacto", note: "Parche de seguridad", state: "pending" },
  { id: "u3", name: "Galería de imágenes", note: "Corrección de seguridad", state: "pending" },
];
const TICKET_STATES = ["Recibida", "En proceso", "Atendida"];
const DEFAULT_NAME = "Tu Negocio";
const DEFAULT_REQUEST = "Cambia el horario en la página de contacto";
const MAX_RAIL = 9;

const STATEMENT = "Publicar tu sitio es el primer día. Después hay que mantenerlo en línea, respaldado y al día. De eso nos encargamos nosotros.".split(" ");

const CHECK = <path d="m5 12 5 5 9-10" />;
const LOCK = <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>;
const GLOBE = <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>;
const BOLT = <path d="M13 2 4 14h7l-1 8 9-12h-7z" />;
const ARCHIVE = <><rect x="3" y="4" width="18" height="5" rx="1.5" /><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4" /></>;
const SHIELD = <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="m9 12 2 2 4-4" /></>;
const CHAT = <path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.3A8 8 0 1 1 21 12z" />;

function StatusPill({ tone, children }) {
  return <span className={`hs-pill ${tone}`}><Icon size={14}>{TONE_ICON[tone]}</Icon>{children}</span>;
}

export default function HostingShowcase({ page, onQuote }) {
  const [name, setName] = useState(DEFAULT_NAME);
  const [phase, setPhase] = useState("online");
  const [incidents, setIncidents] = useState(0);
  const [backups, setBackups] = useState(BASE_BACKUPS);
  const [backingUp, setBackingUp] = useState(false);
  const [updates, setUpdates] = useState(BASE_UPDATES);
  const [tickets, setTickets] = useState([]);
  const [request, setRequest] = useState("");
  const [live, setLive] = useState("");

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  const monitorRef = useRef(null);
  const tileRef = useRef(null);
  // El trazo se redibuja en cada cuadro escribiendo directo al DOM (sin render de React).
  const upPaths = useRef([]);
  const downPaths = useRef([]);
  const headRef = useRef(null);
  const msRef = useRef(null);
  const marks = useRef(START_MARKS);
  const clock = useRef(null);
  const timers = useRef(new Set());
  const redraw = useRef(() => {});
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  const later = (fn, ms) => {
    const id = setTimeout(() => { timers.current.delete(id); fn(); }, ms);
    timers.current.add(id);
  };
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current.clear(); };
  useEffect(() => clearTimers, []);

  // Reloj del trazo: arranca donde quedó el trazo prerenderizado.
  const traceNow = () => {
    if (clock.current === null) clock.current = performance.now();
    return START_T + (performance.now() - clock.current) / 1000;
  };
  const mark = (up) => {
    const t = traceNow();
    marks.current = [...marks.current.filter((m, i, all) => i === all.length - 1 || all[i + 1].t > t - SPAN), { t, up }];
  };

  useEffect(() => {
    const draw = () => {
      const now = traceNow();
      const trace = buildTrace(now, marks.current);
      upPaths.current.forEach((el) => el && el.setAttribute("d", trace.up));
      downPaths.current.forEach((el) => el && el.setAttribute("d", trace.down));
      if (headRef.current) headRef.current.style.top = `${(trace.y / TRACE_H) * 100}%`;
      const m = markAt(marks.current, now);
      if (m.up && msRef.current) {
        const ms = String(beatMs(Math.floor((now - m.t) / PERIOD - 0.3)));
        if (msRef.current.textContent !== ms) msRef.current.textContent = ms;
      }
    };
    redraw.current = draw;
    // Con "reducir movimiento" el trazo queda fijo y solo se redibuja al cambiar de estado.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const visible = new Set();
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    // Solo se anima mientras el monitor o su mosaico están en pantalla.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      if (visible.size && !raf) raf = requestAnimationFrame(loop);
      if (!visible.size && raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    [monitorRef.current, tileRef.current].forEach((el) => el && io.observe(el));
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { redraw.current(); }, [phase]);

  const busy = phase !== "online";
  const pendingUpdates = updates.filter((u) => u.state === "pending").length;
  const doneUpdates = updates.filter((u) => u.state === "done").length;
  const updating = updates.some((u) => u.state === "applying");

  const outage = () => {
    if (busy) return;
    // En pantallas chicas el monitor puede quedar fuera de vista al pulsar desde el dock.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    monitorRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    mark(false);
    setPhase("down");
    later(() => { setPhase("detected"); setLive("Falla detectada: el sitio de la demostración no responde."); }, 1400);
    later(() => { setPhase("restoring"); setLive("Restaurando el sitio desde el respaldo más reciente."); }, 3200);
    later(() => setPhase("verifying"), 6200);
    later(() => { mark(true); setPhase("recovered"); setIncidents((n) => n + 1); setLive("El sitio de la demostración está de vuelta en línea."); }, 7600);
    later(() => setPhase("online"), 12600);
  };

  const backup = () => {
    if (backingUp || phase === "restoring" || phase === "verifying") return;
    setBackingUp(true);
    later(() => {
      setBackups((list) => [{ n: list[0].n + 1, kind: "manual", fresh: true }, ...list]);
      setBackingUp(false);
      setLive("Respaldo creado. Se agregó un punto de restauración.");
    }, 1700);
  };

  const applyUpdate = (id) => {
    setUpdates((list) => list.map((u) => (u.id === id && u.state === "pending" ? { ...u, state: "applying" } : u)));
    later(() => setUpdates((list) => list.map((u) => (u.id === id ? { ...u, state: "done" } : u))), 1600);
  };
  // Desde el dock se aplican todas las pendientes, una tras otra.
  const applyAll = () => {
    if (updating) return;
    const pending = updates.filter((u) => u.state === "pending");
    if (!pending.length) return;
    pending.forEach((u, i) => later(() => applyUpdate(u.id), i * 1750));
    later(() => setLive("Actualizaciones de seguridad aplicadas. El sitio está al día."), pending.length * 1750);
  };

  const sendRequest = (e) => {
    e.preventDefault();
    const text = request.trim() || DEFAULT_REQUEST;
    const id = `t${tickets.length}`;
    const advance = (state) => setTickets((list) => list.map((t) => (t.id === id ? { ...t, state } : t)));
    setTickets((list) => [{ id, text, state: 0 }, ...list]);
    setRequest("");
    later(() => advance(1), 1500);
    later(() => { advance(2); setLive(`Solicitud atendida: ${text}`); }, 4200);
  };

  const reset = () => {
    clearTimers();
    if (busy && !markAt(marks.current, traceNow()).up) mark(true);
    setPhase("online"); setIncidents(0); setBackups(BASE_BACKUPS); setBackingUp(false);
    setUpdates(BASE_UPDATES); setTickets([]); setRequest(""); setName(DEFAULT_NAME);
    setLive("Demostración reiniciada.");
  };

  const shownName = name.trim() || DEFAULT_NAME;
  const domain = toDomain(name);
  const ph = PHASES[phase];
  const down = ph.tone !== "good";
  const restoring = phase === "restoring" || phase === "verifying";
  const lastTicket = tickets[0];
  const rail = backups.slice(0, MAX_RAIL).reverse();
  const traceRef = (list, i) => (el) => { list.current[i] = el; };
  const trace = (i) => (
    <svg viewBox={`0 0 ${TRACE_W} ${TRACE_H}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="up" ref={traceRef(upPaths, i)} d={STATIC_TRACE.up} suppressHydrationWarning />
      <path className="down" ref={traceRef(downPaths, i)} d={STATIC_TRACE.down} suppressHydrationWarning />
    </svg>
  );

  return (
    <>
      <section className="cs-hero" id="hero">
        <div className="wrap cs-hero-copy">
          <span className="cs-eyebrow">{page.name}</span>
          <h1>{page.h1}</h1>
          <p>{page.lead}</p>
          <div className="hero-cta">
            <a href="#contacto" className="btn btn-primary" onClick={onQuote}>Cotizar este servicio →</a>
            <a href="#incluye" className="btn btn-ghost">Qué incluye</a>
          </div>
        </div>

        <div className="cs-stage" ref={stageRef}>
          <div className="cs-light" aria-hidden="true"></div>
          <div className="cs-browser hs-win">
            <div className="cs-bar">
              <span className="cs-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="cs-url">Estado de tu sitio</span>
              <span className="hs-demo">Demostración</span>
            </div>

            <div className={`hs tone-${ph.tone}`}>
              <div className="hs-top">
                <span className="hs-avatar" aria-hidden="true">{shownName[0].toUpperCase()}</span>
                <div className="hs-id">
                  <b>{shownName}</b>
                  <span>{domain}</span>
                </div>
                <ul className="hs-chips">
                  <li><Icon size={14}>{LOCK}</Icon><span>Certificado SSL</span><b>Vigente</b></li>
                  <li><Icon size={14}>{GLOBE}</Icon><span>Dominio</span><b>Activo</b></li>
                </ul>
              </div>

              <section className="hs-mon" ref={monitorRef} aria-label="Monitoreo del sitio (simulado)">
                <div className="hs-mon-head">
                  <div className="hs-mon-state">
                    <StatusPill tone={ph.tone}>{ph.pill}</StatusPill>
                    <h3 key={phase}>{ph.head}</h3>
                  </div>
                  <div className="hs-read">
                    <span>Respuesta simulada</span>
                    {down
                      ? <b key="off" className="off">sin respuesta</b>
                      : <b key="on"><i ref={msRef} suppressHydrationWarning>{beatMs(4)}</i> ms</b>}
                  </div>
                </div>

                <div className="hs-trace">
                  {trace(0)}
                  <i className="hs-trace-head" ref={headRef} style={{ top: `${(STATIC_TRACE.y / TRACE_H) * 100}%` }} aria-hidden="true"></i>
                </div>

                <div className="hs-mon-foot">
                  <div className={`hs-idle${busy ? " off" : ""}`}>
                  <dl className="hs-facts">
                    <div><dt>Última comprobación</dt><dd>hace un momento</dd></div>
                    <div><dt>Caídas en esta demo</dt><dd>{incidents === 0 ? "ninguna" : `${incidents}, ${incidents === 1 ? "restaurada" : "restauradas"}`}</dd></div>
                    <div><dt>Respaldo más reciente</dt><dd>Punto #{backups[0].n} · {backups[0].kind}</dd></div>
                  </dl>
                  <button type="button" className="hs-try" onClick={outage} tabIndex={busy ? -1 : 0}><Icon size={15}>{BOLT}</Icon>Simular una caída</button>
                  </div>
                  <ol className={`hs-steps${busy ? "" : " off"}`} aria-hidden={!busy}>
                    {STEPS.map((s, i) => (
                      <li key={s.id} className={i < ph.step || phase === "recovered" ? "done" : i === ph.step ? "now" : ""}>
                        <span><Icon size={15}>{i < ph.step ? CHECK : s.icon}</Icon></span>
                        <b>{s.label}</b>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              <div className="hs-cards">
                <section className="hs-card" aria-label="Respaldos">
                  <div className="hs-card-head"><Icon size={16}>{ARCHIVE}</Icon><h4>Respaldos</h4><span>{backups.length} puntos</span></div>
                  <div className="hs-rail" aria-hidden="true">
                    {rail.map((b) => <i key={b.n} className={`${b.kind === "manual" ? "manual" : ""}${b.fresh ? " fresh" : ""}`}></i>)}
                    {backingUp && <i className="pending"></i>}
                  </div>
                  <ul className="hs-points">
                    {backups.slice(0, 3).map((b, i) => (
                      <li key={b.n} className={`${b.fresh ? "fresh" : ""}${i === 0 && restoring ? " use" : ""}`}>
                        <span>#{b.n}</span>
                        <b>Respaldo {b.kind}</b>
                        <em>{i === 0 && restoring ? "restaurando" : b.kind === "manual" ? "hace un momento" : i === 0 ? "más reciente" : ""}</em>
                      </li>
                    ))}
                  </ul>
                  <button type="button" className={`hs-btn${backingUp ? " working" : ""}`} onClick={backup} aria-disabled={backingUp || restoring}>
                    {backingUp ? "Respaldando…" : "Respaldar ahora"}
                  </button>
                </section>

                <section className="hs-card" aria-label="Actualizaciones de seguridad">
                  <div className="hs-card-head"><Icon size={16}>{SHIELD}</Icon><h4>Actualizaciones</h4><span>{pendingUpdates === 0 && !updating ? "al día" : `${updates.length - doneUpdates} pendientes`}</span></div>
                  <ul className="hs-updates">
                    {updates.map((u) => (
                      <li key={u.id} className={u.state}>
                        <div><b>{u.name}</b><span>{u.note}</span></div>
                        {u.state === "pending" && <button type="button" className="hs-apply" aria-label={`Aplicar actualización: ${u.name}`} onClick={() => applyUpdate(u.id)}>Aplicar</button>}
                        {u.state === "applying" && <em>Aplicando…</em>}
                        {u.state === "done" && <em className="is-done"><Icon size={13}>{CHECK}</Icon>Al día</em>}
                        <i aria-hidden="true"></i>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="hs-card" aria-label="Soporte">
                  <div className="hs-card-head"><Icon size={16}>{CHAT}</Icon><h4>Soporte</h4><span>{tickets.length === 0 ? "sin solicitudes" : `${tickets.length} en esta demo`}</span></div>
                  {tickets.length === 0
                    ? <p className="hs-empty">Pide un cambio para tu sitio y mira cómo avanza hasta quedar atendido.</p>
                    : (
                      <ul className="hs-tickets">
                        {tickets.slice(0, 2).map((t) => (
                          <li key={t.id}>
                            <b>{t.text}</b>
                            <em className={`s${t.state}`}>{t.state === 2 && <Icon size={12}>{CHECK}</Icon>}{TICKET_STATES[t.state]}</em>
                          </li>
                        ))}
                      </ul>
                    )}
                  <form className="hs-form" onSubmit={sendRequest}>
                    <label htmlFor="hs-request">Tu solicitud</label>
                    <div>
                      <input id="hs-request" type="text" value={request} maxLength={64} placeholder={DEFAULT_REQUEST} onChange={(e) => setRequest(e.target.value)} />
                      <button type="submit" aria-label="Enviar solicitud"><Icon size={17}><path d="M5 12h14M13 6l6 6-6 6" /></Icon></button>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          </div>

          <div className="cs-dock hs-dock" role="toolbar" aria-label="Controles de la demostración">
            <div className="cs-group">
              <label className="hs-name">
                <Icon size={16}><path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" /></Icon>
                <span className="hs-sr">Nombre de tu sitio</span>
                <input type="text" value={name} maxLength={26} spellCheck={false} autoComplete="off" onChange={(e) => setName(e.target.value)} />
              </label>
            </div>
            <div className="cs-group">
              <button type="button" className="hs-act" onClick={outage} aria-disabled={busy}><Icon>{BOLT}</Icon>Simular una caída</button>
            </div>
            <div className="cs-group">
              <button type="button" className="hs-act" onClick={backup} aria-disabled={backingUp || restoring}><Icon>{ARCHIVE}</Icon>Respaldar ahora</button>
              <button type="button" className="hs-act" onClick={applyAll} aria-disabled={pendingUpdates === 0 || updating}><Icon>{SHIELD}</Icon>Actualizar</button>
            </div>
            <div className="cs-group">
              <button type="button" className="cs-opt" onClick={reset} aria-label="Reiniciar la demostración"><Icon><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" /></Icon></button>
            </div>
          </div>
          <p className="cs-caption">Es una demostración con datos simulados y tiempos acelerados: tira el sitio, respáldalo, actualízalo o pide un cambio.</p>
          <p className="hs-sr" aria-live="polite">{live}</p>
        </div>
      </section>

      <section className="cs-statement" ref={statementRef} style={{ "--n": STATEMENT.length }}>
        <p className="wrap">
          {STATEMENT.map((word, i) => <span key={i} style={{ "--i": i }}>{word} </span>)}
        </p>
      </section>

      <section className="cs-bento-sec">
        <div className="wrap">
          <div className="cs-head">
            <span className="cs-eyebrow">Lo que cuidamos</span>
            <h2>Todo lo que mantiene tu sitio en pie.</h2>
            <p>Estas piezas siguen conectadas a la consola de arriba: lo que hagas allá se refleja aquí.</p>
          </div>

          <div className="cs-bento">
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Si algo falla, lo detectamos.</h3>
                <p>Monitoreamos tu sitio y, si ocurre un problema, contamos con respaldos para restablecerlo.</p>
              </div>
              <div className={`hs-t-mon tone-${ph.tone}`} ref={tileRef} aria-hidden="true">
                <div><StatusPill tone={ph.tone}>{ph.pill}</StatusPill><span>{domain}</span></div>
                <div className="hs-trace mini">{trace(1)}</div>
                <p>{incidents === 0 ? "Simula una caída en la consola y mira cómo vuelve." : `${incidents} ${incidents === 1 ? "caída simulada, restaurada" : "caídas simuladas, restauradas"} desde el respaldo.`}</p>
              </div>
            </article>

            <article className="cs-tile">
              <div className="hs-t-count" aria-hidden="true">
                <b key={backups.length}>{backups.length}</b>
                <div className="hs-rail">
                  {rail.map((b) => <i key={b.n} className={b.kind === "manual" ? "manual" : ""}></i>)}
                </div>
              </div>
              <h3>Respaldos periódicos.</h3>
              <p>{backups.length === BASE_BACKUPS.length ? "Puntos de restauración de tu sitio. Crea uno en la consola y aparece aquí." : "Cada respaldo es un punto al que tu sitio puede volver."}</p>
            </article>

            <article className="cs-tile">
              <div className="hs-t-upd" aria-hidden="true">
                <div>{updates.map((u) => <i key={u.id} className={u.state}></i>)}</div>
                <span><Icon size={13}>{SHIELD}</Icon>{doneUpdates} de {updates.length} aplicadas</span>
              </div>
              <h3>Seguridad al día.</h3>
              <p>{doneUpdates === updates.length ? "Así queda tu sitio: con sus actualizaciones de seguridad aplicadas." : "Aplicamos las actualizaciones de seguridad para que no tengas que hacerlo tú."}</p>
            </article>

            <article className="cs-tile">
              <div className="hs-t-ssl" aria-hidden="true">
                <div className="cs-lock"><Icon size={16}>{LOCK}</Icon>https://{domain}</div>
                <span><Icon size={13}>{CHECK}</Icon>Dominio activo</span>
                <span><Icon size={13}>{CHECK}</Icon>Certificado vigente</span>
              </div>
              <h3>Dominio y SSL.</h3>
              <p>Tu dirección y su candado, a nuestro cuidado.</p>
            </article>

            <article className="cs-tile">
              <div className={`hs-t-host tone-${ph.tone}`} aria-hidden="true">
                <div><i></i><b></b><b></b></div>
                <div><i></i><b></b><b></b></div>
                <span>{ph.pill}</span>
              </div>
              <h3>Hosting administrado.</h3>
              <p>Nos encargamos del servidor para que tú te dediques a tu negocio.</p>
            </article>

            <article className="cs-tile half">
              <div className={`hs-t-ticket${lastTicket ? " on" : ""}`} aria-hidden="true">
                <Icon size={16}>{CHAT}</Icon>
                <b>{lastTicket ? lastTicket.text : DEFAULT_REQUEST}</b>
                <em className={`s${lastTicket ? lastTicket.state : 0}`}>{lastTicket ? TICKET_STATES[lastTicket.state] : "Sin enviar"}</em>
              </div>
              <h3>Horas de soporte.</h3>
              <p>{lastTicket ? "Para cambios y mejoras, sin buscar a quién llamar." : "Para cambios y mejoras. Envía una solicitud en la consola y síguela aquí."}</p>
            </article>

            <article className="cs-tile half">
              <ul className="cs-own" aria-hidden="true">
                {["Tu sitio", "Tu dominio", "Tus accesos"].map((item) => (
                  <li key={item}><Icon size={13}>{CHECK}</Icon>{item}</li>
                ))}
              </ul>
              <h3>Tuyo, aunque dejes el plan.</h3>
              <p>Si decides irte no pierdes nada: te los entregamos para que sigas con quien prefieras.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
