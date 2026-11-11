import "../../styles/showcase-event.css";
import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";

const MIC = <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" /></>;
const BOOK = <path d="M12 6.5C10.5 5 8 4 3 4v14c5 0 7.5 1 9 2.5 1.5-1.5 4-2.5 9-2.5V4c-5 0-7.5 1-9 2.5zM12 6.5V20.5" />;
const SCREEN = <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4M10 8l4.5 2.5L10 13z" /></>;

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  MIC,
  BOOK,
  SCREEN,
  <path d="M3 21h18M4 10h16M12 3 3 8h18zM6 10v8M10 10v8M14 10v8M18 10v8" />,
];

// Landing de micrositios: el producto es un micrositio de evento que funciona.
// El visitante elige el tipo de evento, mueve la fecha (la cuenta regresiva es
// real) y se registra; el resto de la página refleja lo que hizo.
const KINDS = [
  {
    id: "congreso", label: "Congreso", icon: MIC, name: "Tu Congreso",
    pill: "Congreso · Presencial", place: "Sede del evento, tu ciudad", hour: 9,
    tagline: "Dos días de conferencias, paneles y talleres. Aquí está todo: el programa, quién participa y cómo registrarte.",
    cta: "Registrarme", formTitle: "Registro de asistentes", role: "Asistente",
    progTitle: "Programa", peopleTab: "Ponentes", peopleTitle: "Quién participa",
    days: [
      { label: "Día 1", items: [
        { t: "09:00", title: "Registro y bienvenida", tag: "Recepción" },
        { t: "10:00", title: "Conferencia inaugural", tag: "Auditorio" },
        { t: "12:00", title: "Panel de discusión", tag: "Auditorio" },
        { t: "16:00", title: "Talleres simultáneos", tag: "Salas" },
      ] },
      { label: "Día 2", items: [
        { t: "09:30", title: "Conferencia magistral", tag: "Auditorio" },
        { t: "11:30", title: "Mesas de trabajo", tag: "Salas" },
        { t: "13:00", title: "Conclusiones y clausura", tag: "Auditorio" },
      ] },
    ],
    people: [
      { who: "Ponente invitado", what: "Conferencia inaugural" },
      { who: "Ponente invitada", what: "Conferencia magistral" },
      { who: "Panelista", what: "Panel de discusión" },
      { who: "Tallerista", what: "Talleres simultáneos" },
    ],
  },
  {
    id: "curso", label: "Curso o taller", icon: BOOK, name: "Tu Taller Intensivo",
    pill: "Taller · Grupo reducido", place: "Aula por confirmar", hour: 10,
    tagline: "Tres sesiones prácticas con el temario a la vista y un formulario para apartar lugar.",
    cta: "Apartar mi lugar", formTitle: "Aparta tu lugar", role: "Participante",
    progTitle: "Temario", peopleTab: "Instructores", peopleTitle: "Quién lo imparte",
    days: [
      { label: "Sesión 1", items: [
        { t: "10:00", title: "Presentación y objetivos", tag: "Introducción" },
        { t: "10:30", title: "Fundamentos del tema", tag: "Teoría" },
        { t: "12:00", title: "Primer ejercicio guiado", tag: "Práctica" },
      ] },
      { label: "Sesión 2", items: [
        { t: "10:00", title: "Repaso y dudas", tag: "Repaso" },
        { t: "10:30", title: "Casos y ejemplos", tag: "Teoría" },
        { t: "12:00", title: "Trabajo en equipo", tag: "Práctica" },
      ] },
      { label: "Sesión 3", items: [
        { t: "10:00", title: "Proyecto final", tag: "Práctica" },
        { t: "12:00", title: "Presentaciones", tag: "Cierre" },
        { t: "13:00", title: "Entrega de constancias", tag: "Cierre" },
      ] },
    ],
    people: [
      { who: "Instructor invitado", what: "Imparte las sesiones" },
      { who: "Instructora invitada", what: "Acompaña los ejercicios" },
    ],
  },
  {
    id: "webinar", label: "Webinar", icon: SCREEN, name: "Tu Webinar en Vivo",
    pill: "Webinar · En línea", place: "En línea, desde donde estés", hour: 17,
    tagline: "Una hora en vivo, con la fecha y la cuenta regresiva a la vista y un registro claro.",
    cta: "Reservar mi acceso", formTitle: "Reserva tu acceso", role: "Registro en línea",
    progTitle: "Agenda", peopleTab: "Presentan", peopleTitle: "Quién presenta",
    days: [
      { label: "En vivo", items: [
        { t: "17:00", title: "Bienvenida", tag: "5 min" },
        { t: "17:05", title: "Presentación principal", tag: "35 min" },
        { t: "17:40", title: "Preguntas y respuestas", tag: "15 min" },
        { t: "17:55", title: "Cierre y siguientes pasos", tag: "5 min" },
      ] },
    ],
    people: [
      { who: "Presentadora invitada", what: "Presentación principal" },
      { who: "Moderador", what: "Preguntas y respuestas" },
    ],
  },
];

// Todos dan contraste ≥ 4.5:1 con texto blanco (botones y gafete del micrositio).
const BRANDS = [
  { name: "Violeta", color: "#6D28D9" },
  { name: "Azul", color: "#1D4ED8" },
  { name: "Verde azulado", color: "#0F766E" },
  { name: "Vino", color: "#9F1239" },
];

const DEVICES = [
  { id: "desktop", name: "Escritorio", width: "1080px", icon: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> },
  { id: "phone", name: "Celular", width: "350px", icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
];

// Días que faltan para el evento; el dock avanza y retrocede por esta escala.
const OFFSETS = [0, 1, 3, 7, 14, 30, 60, 90];
const DAY = 86400000;
const ANON = "Asistente sin nombre";
const AUTOPLAY_MS = 5600;
const CHECK = <path d="m5 12 5 5 9-10" />;
const LOCK = <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>;

const LONG_DATE = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" });
const SHORT_DATE = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short" });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const pad = (n) => String(n).padStart(2, "0");

const STATEMENT = "Un solo enlace con todo: de qué trata, cuándo es, quién participa y cómo registrarse. Lo compartes una vez y el evento se explica solo.".split(" ");

// Silueta dibujada: los ponentes reales (nombre y foto) los pone cada evento.
const Avatar = ({ i = 0, size = 56 }) => (
  <svg className={`ev-avatar v${i % 4}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" className="bg" />
    <circle cx="24" cy="19" r="8" className="fg" />
    <path d="M7 48c1-11 8-16 17-16s16 5 17 16z" className="fg" />
  </svg>
);

export default function EventShowcase({ page, onQuote }) {
  const [kindId, setKindId] = useState(KINDS[0].id);
  const [names, setNames] = useState(() => Object.fromEntries(KINDS.map((k) => [k.id, k.name])));
  const [tab, setTab] = useState("inicio");
  const [dayIdx, setDayIdx] = useState(0);
  const [offsetIdx, setOffsetIdx] = useState(4);
  const [brand, setBrand] = useState(BRANDS[0].color);
  const [device, setDevice] = useState("desktop");
  const [form, setForm] = useState({ who: "", mail: "" });
  const [pass, setPass] = useState(null);
  const [regs, setRegs] = useState([]);
  const [views, setViews] = useState(1);
  const [touched, setTouched] = useState(false);
  const [focusReq, setFocusReq] = useState(0);
  // El reloj no existe en el servidor: se enciende al montar para que el HTML
  // prerenderizado y la hidratación coincidan.
  const [clock, setClock] = useState(null);

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  const firstField = useRef(null);
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  useEffect(() => {
    const midnight = new Date();
    midnight.setHours(0, 0, 0, 0);
    const tick = () => setClock({ base: midnight.getTime(), now: Date.now() });
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  // Mientras nadie interactúa, el micrositio recorre solo los tres tipos de evento.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setKindId((current) => KINDS[(KINDS.findIndex((k) => k.id === current) + 1) % KINDS.length].id);
      setDayIdx(0);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [touched]);

  useEffect(() => {
    if (focusReq) firstField.current?.focus({ preventScroll: true });
  }, [focusReq]);

  const kind = KINDS.find((k) => k.id === kindId);
  const touch = () => setTouched(true);
  // Cada cambio de sección cuenta como una visita en la analítica de la demo.
  const go = (id) => {
    if (id !== tab) setViews((v) => v + 1);
    setTab(id);
  };
  const pickKind = (k) => {
    touch();
    if (k.id === kindId) return;
    setKindId(k.id); setDayIdx(0); setPass(null); setForm({ who: "", mail: "" });
  };
  const toForm = () => {
    go("inicio");
    if (pass) { setPass(null); setForm({ who: "", mail: "" }); }
    setFocusReq((n) => n + 1);
  };
  const submit = (e) => {
    e.preventDefault();
    const entry = { n: regs.length + 1, who: form.who.trim() || ANON, kind: kind.label, event: names[kindId].trim() || kind.name };
    setRegs((list) => [entry, ...list]);
    setPass(entry);
  };
  const another = () => { setPass(null); setForm({ who: "", mail: "" }); setFocusReq((n) => n + 1); };

  const days = OFFSETS[offsetIdx];
  const shownName = names[kindId].trim() || kind.name;
  const domain = toDomain(names[kindId]).replace("tuempresa", "tuevento");
  const width = DEVICES.find((d) => d.id === device).width;
  const day = kind.days[Math.min(dayIdx, kind.days.length - 1)];
  const sections = [
    { id: "inicio", label: "Inicio", path: "" },
    { id: "programa", label: kind.progTitle, path: kind.progTitle.toLowerCase() },
    { id: "ponentes", label: kind.peopleTab, path: kind.peopleTab.toLowerCase() },
  ];
  const current = sections.find((s) => s.id === tab);

  // Fecha del evento: hoy + N días a la hora de inicio de ese tipo de evento.
  let target = null;
  if (clock) {
    const d = new Date(clock.base);
    d.setDate(d.getDate() + days);
    d.setHours(kind.hour, 0, 0, 0);
    target = d;
  }
  const left = target ? Math.max(0, target.getTime() - clock.now) : null;
  const started = left === 0;
  const parts = left === null
    ? { d: "--", h: "--", m: "--", s: "--" }
    : { d: pad(Math.floor(left / DAY)), h: pad(Math.floor(left / 3600000) % 24), m: pad(Math.floor(left / 60000) % 60), s: pad(Math.floor(left / 1000) % 60) };
  const status = started ? "Ya comenzó" : days === 0 ? "Empieza hoy" : days === 1 ? "Empieza mañana" : `Faltan ${days} días`;
  const dateLong = target ? `${cap(LONG_DATE.format(target))} · ${pad(kind.hour)}:00 h` : "Fecha del evento";
  const dateShort = days === 0 ? "Hoy" : days === 1 ? "Mañana" : target ? SHORT_DATE.format(target).replace(".", "") : `${days} días`;
  // La tarjeta de abajo muestra días mientras quede al menos uno completo.
  const wholeDays = left === null ? days > 1 : left >= DAY;
  const cells = [["d", "días"], ["h", "horas"], ["m", "min"], ["s", "seg"]];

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

        <div className="cs-stage" ref={stageRef} onPointerDown={touch} onKeyDown={touch}>
          <div className="cs-light" aria-hidden="true"></div>
          <div className="cs-browser" style={{ maxWidth: width, "--brand": brand }}>
            <div className="cs-bar">
              <span className="cs-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="cs-url"><Icon size={11}>{LOCK}</Icon>{domain}/{current.path}</span>
            </div>

            <div className="ev">
              <div className="ev-nav">
                <span className="ev-logo"><i aria-hidden="true"></i><span>{shownName}</span></span>
                <div className="ev-links">
                  {sections.map((s) => (
                    <button key={s.id} type="button" className={tab === s.id ? "on" : ""} aria-current={tab === s.id ? "page" : undefined} onClick={() => go(s.id)}>{s.label}</button>
                  ))}
                </div>
                <button type="button" className="ms-btn ev-nav-cta" onClick={toForm}>{kind.cta}</button>
              </div>

              <div className="ev-page" key={`${kindId}-${tab}`}>
                {tab === "inicio" && (
                  <div className="ev-home">
                    <div className="ev-copy">
                      <span className="ms-pill">{kind.pill}</span>
                      <Editable as="h3" value={names[kindId]} label="Nombre del evento"
                        onChange={(v) => setNames((all) => ({ ...all, [kindId]: v }))} />
                      <p>{kind.tagline}</p>
                      <ul className="ev-meta">
                        <li><Icon size={16}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Icon>{dateLong}</li>
                        <li><Icon size={16}><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Icon>{kind.place}</li>
                      </ul>
                      <div className={`ev-count${started ? " live" : ""}`} role="timer" aria-live="off" aria-label={`Cuenta regresiva. ${status}.`}>
                        <span className="ev-status"><i aria-hidden="true"></i>{status}</span>
                        <div className="ev-cells" aria-hidden="true">
                          {cells.map(([k, label]) => (
                            <div key={k}><b>{parts[k]}</b><span>{label}</span></div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="ev-side">
                      {pass ? (
                        <div className="ev-done">
                          <div className="ev-badge">
                            <span className="ev-strap" aria-hidden="true"></span>
                            <div className="ev-badge-top">
                              <i aria-hidden="true"></i>
                              <b>{pass.event}</b>
                              <span>{kind.pill}</span>
                            </div>
                            <div className="ev-badge-body">
                              <small>{kind.role}</small>
                              <strong>{pass.who}</strong>
                              <dl>
                                <div><dt>Fecha</dt><dd>{dateShort}</dd></div>
                                <div><dt>Hora</dt><dd>{pad(kind.hour)}:00</dd></div>
                                <div><dt>Registro</dt><dd>N.º {String(pass.n).padStart(3, "0")}</dd></div>
                              </dl>
                            </div>
                          </div>
                          <p role="status">Registro completo. Tu nombre ya está en la lista de asistentes de esta demo.</p>
                          <button type="button" className="ms-link" onClick={another}>Registrar a otra persona →</button>
                        </div>
                      ) : (
                        <form className="ev-form" onSubmit={submit}>
                          <b>{kind.formTitle}</b>
                          <label className="ev-field">Nombre completo
                            <input ref={firstField} type="text" name="ev-nombre" autoComplete="off" maxLength={40} placeholder="Tu nombre para el gafete"
                              value={form.who} onChange={(e) => setForm((f) => ({ ...f, who: e.target.value }))} />
                          </label>
                          <label className="ev-field">Correo
                            <input type="text" inputMode="email" name="ev-correo" autoComplete="off" maxLength={60} placeholder="tu@correo.com"
                              value={form.mail} onChange={(e) => setForm((f) => ({ ...f, mail: e.target.value }))} />
                          </label>
                          <button type="submit" className="ms-btn ev-submit">{kind.cta}</button>
                          <span className="ev-note">Es una demo: lo que escribas no sale de esta página.</span>
                        </form>
                      )}
                    </div>
                  </div>
                )}

                {tab === "programa" && (
                  <div className="ev-prog">
                    <div className="ev-sec-head">
                      <span className="ms-pill">{dateLong}</span>
                      <h3>{kind.progTitle}</h3>
                    </div>
                    {kind.days.length > 1 && (
                      <div className="ev-days" role="group" aria-label={`Días del ${kind.progTitle.toLowerCase()}`}>
                        {kind.days.map((d, i) => (
                          <button key={d.label} type="button" className={day === d ? "on" : ""} aria-pressed={day === d} onClick={() => setDayIdx(i)}>{d.label}</button>
                        ))}
                      </div>
                    )}
                    <ol className="ev-line" key={day.label}>
                      {day.items.map((it) => (
                        <li key={it.t + it.title}><time>{it.t}</time><i aria-hidden="true"></i><b>{it.title}</b><span>{it.tag}</span></li>
                      ))}
                    </ol>
                    <button type="button" className="ms-btn" onClick={toForm}>{kind.cta}</button>
                  </div>
                )}

                {tab === "ponentes" && (
                  <div className="ev-people-page">
                    <div className="ev-sec-head">
                      <span className="ms-pill">{kind.peopleTab}</span>
                      <h3>{kind.peopleTitle}</h3>
                      <p>Aquí va cada participante de tu evento con su foto, su cargo y su semblanza.</p>
                    </div>
                    <ul className="ev-people">
                      {kind.people.map((p, i) => (
                        <li key={p.what}><Avatar i={i} size={64} /><b>{p.who}</b><span>{p.what}</span></li>
                      ))}
                    </ul>
                    <button type="button" className="ms-btn" onClick={toForm}>{kind.cta}</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar el micrositio de ejemplo">
            <div className="cs-group">
              {KINDS.map((k) => (
                <button key={k.id} type="button" className={`cs-opt${kindId === k.id ? " on" : ""}`} aria-label={`Tipo de evento: ${k.label}`} aria-pressed={kindId === k.id} onClick={() => pickKind(k)}>
                  <Icon>{k.icon}</Icon>
                </button>
              ))}
            </div>
            <div className="cs-group">
              <button type="button" className="cs-opt ev-step" aria-label="Acercar la fecha del evento" disabled={offsetIdx === 0} onClick={() => setOffsetIdx((i) => Math.max(0, i - 1))}>
                <Icon><path d="M5 12h14" /></Icon>
              </button>
              <span className="ev-when" aria-live="polite"><small>Fecha</small>{dateShort}</span>
              <button type="button" className="cs-opt ev-step" aria-label="Alejar la fecha del evento" disabled={offsetIdx === OFFSETS.length - 1} onClick={() => setOffsetIdx((i) => Math.min(OFFSETS.length - 1, i + 1))}>
                <Icon><path d="M12 5v14M5 12h14" /></Icon>
              </button>
            </div>
            <div className="cs-group">
              {BRANDS.map((b) => (
                <button key={b.color} type="button" className={`cs-dot${brand === b.color ? " on" : ""}`} style={{ "--c": b.color }}
                  aria-label={`Color ${b.name}`} aria-pressed={brand === b.color} onClick={() => setBrand(b.color)}></button>
              ))}
            </div>
            <div className="cs-group">
              {DEVICES.map((d) => (
                <button key={d.id} type="button" className={`cs-opt${device === d.id ? " on" : ""}`} aria-label={d.name} aria-pressed={device === d.id} onClick={() => setDevice(d.id)}>
                  <Icon>{d.icon}</Icon>
                </button>
              ))}
            </div>
          </div>
          <p className="cs-caption">Es un micrositio de ejemplo y funciona: elige el tipo de evento, mueve la fecha, ponle el nombre del tuyo y regístrate.</p>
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
            <span className="cs-eyebrow">Lo que hay detrás</span>
            <h2>Todo lo que tu evento necesita, en una página.</h2>
            <p>Estas piezas siguen conectadas al micrositio de arriba: lo que hagas allá se refleja aquí.</p>
          </div>

          <div className="cs-bento ev-bento" style={{ "--brand": brand }}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>La lista de asistentes, a la mano.</h3>
                <p>{regs.length === 0
                  ? "Regístrate en el micrositio de arriba y mira tu nombre llegar a esta lista."
                  : "Definimos contigo a dónde llega cada registro. Estos son los de esta demo."}</p>
              </div>
              <div className="ev-list" aria-hidden="true">
                <div className="ev-list-head"><span>Registros de esta demo</span><b key={regs.length}>{regs.length}</b></div>
                {regs.length === 0 ? (
                  <div className="ev-list-empty"><i></i><i></i><i></i><span>Aún no hay registros</span></div>
                ) : (
                  <ul>
                    {regs.slice(0, 3).map((r) => (
                      <li key={r.n}><i>{r.who.charAt(0).toUpperCase()}</i><span><b>{r.who}</b><small>{r.kind} · {r.event}</small></span><em>N.º {String(r.n).padStart(3, "0")}</em></li>
                    ))}
                  </ul>
                )}
              </div>
            </article>

            <article className="cs-tile">
              <div className={`ev-big${started ? " live" : ""}`} aria-hidden="true">
                <div><b>{wholeDays ? parts.d : parts.h}</b><span>{wholeDays ? "días" : "horas"}</span></div>
                <em>{started ? "Ya comenzó" : wholeDays ? `${parts.h} h · ${parts.m} min · ${parts.s} s` : `${parts.m} min · ${parts.s} s`}</em>
              </div>
              <h3>La fecha, siempre a la vista.</h3>
              <p>{started ? "La cuenta llegó a cero y el micrositio lo dice solo. Aleja la fecha para verla correr." : `${status}. Mueve la fecha en el micrositio y esta cuenta la sigue.`}</p>
            </article>

            <article className="cs-tile">
              <ol className="ev-mini-line" aria-hidden="true">
                {day.items.slice(0, 3).map((it) => (
                  <li key={it.t + it.title}><time>{it.t}</time><span>{it.title}</span></li>
                ))}
              </ol>
              <h3>El programa, en orden.</h3>
              <p>{kind.days.length > 1 ? `${kind.progTitle} por ${kind.days.length} ${kind.id === "curso" ? "sesiones" : "días"}: ahora ves ${day.label.toLowerCase()}.` : "Horarios y actividades, claros de un vistazo."}</p>
            </article>

            <article className="cs-tile">
              <div className="ev-faces" aria-hidden="true">
                {kind.people.map((p, i) => <Avatar key={p.what} i={i} size={58} />)}
              </div>
              <h3>Quién participa.</h3>
              <p>Una sección para tus ponentes o participantes, con foto y semblanza.</p>
            </article>

            <article className="cs-tile">
              <div className="ev-devices" aria-hidden="true">
                <div className={`d1${device === "desktop" ? " on" : ""}`}><i></i><span><b></b><b></b><b></b><b></b></span></div>
                <div className={`d2${device === "phone" ? " on" : ""}`}><i></i><span><b></b><b></b></span><em></em></div>
              </div>
              <h3>Hecho para cada pantalla.</h3>
              <p>Celular, tablet y computadora: el enlace se ve bien donde lo abran.</p>
            </article>

            <article className="cs-tile half">
              <div className="ev-lock" aria-hidden="true"><Icon size={16}>{LOCK}</Icon><span>https://{domain}</span></div>
              <h3>En tu propio dominio.</h3>
              <p>Un enlace corto y fácil de compartir, con certificado SSL.</p>
            </article>

            <article className="cs-tile half">
              <div className="ev-stats" aria-hidden="true">
                <div><b key={views}>{views}</b><span>{views === 1 ? "visita" : "visitas"}</span></div>
                <div className="reg"><b key={regs.length}>{regs.length}</b><span>{regs.length === 1 ? "registro" : "registros"}</span></div>
              </div>
              <h3>Mide visitas y registros.</h3>
              <p>Analítica configurada. Estos números son los de tu recorrido por esta demo.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
