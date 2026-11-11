import "../../styles/showcase-local.css";
import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";

const ICON_FOOD = <path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 3c-1.7 1.5-2.5 3.6-2.5 6.5V13H17M17 3v18" />;
const ICON_CLINIC = <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 8v8M8 12h8" /></>;
const ICON_LAW = <path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" />;
const ICON_SHOP = <path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5" />;
const ICON_CHAT = <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.5z" />;
const ICON_PHONE = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />;
const ICON_PIN = <><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>;
const ICON_CLOCK = <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>;
const ICON_LOCK = <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>;
const ICON_ROUTE = <path d="M12 3 21 12 12 21 3 12zM9 14v-2a2 2 0 0 1 2-2h4M13 8l2 2-2 2" />;
const ICON_CLOSE = <path d="M6 6l12 12M18 6 6 18" />;
const ICON_SEND = <path d="M4 12 20 4l-6 16-3-7z" />;

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [ICON_FOOD, ICON_CLINIC, ICON_LAW, ICON_SHOP];

// Landing de sitios para negocios locales: el producto es un mini sitio en un
// celular (desde ahí lo buscan). Cambia de giro, reacciona a la hora del día y
// su botón de WhatsApp abre un chat simulado; el resto de la página lo refleja.
// Los negocios son genéricos a propósito: nada aquí es un cliente real.
// Horario por día (lunes → domingo) en horas decimales.
const TYPES = [
  {
    id: "restaurante", label: "Restaurante o cafetería", icon: ICON_FOOD, color: "#C2410C",
    name: "Tu Restaurante", category: "Restaurante", query: "restaurante cerca de mí",
    tagline: "Cocina casera, hecha al momento.",
    offerTab: "Menú",
    offer: [["Chilaquiles verdes", "Con pollo o huevo", "$95"], ["Enchiladas suizas", "Gratinadas al horno", "$120"], ["Café de olla", "Con canela y piloncillo", "$35"], ["Pay de queso", "Receta de la casa", "$60"]],
    action: "Reservar mesa", pickTitle: "¿Para cuándo es la mesa?", picks: ["Mañana, 14:00", "Mañana, 20:30", "Sábado, 21:00"],
    ask: (s) => `Hola, quiero reservar una mesa: ${s.toLowerCase()}.`,
    answer: (s) => `Con gusto. Apartamos tu mesa: ${s.toLowerCase()}. ¿A nombre de quién?`,
    week: [[[8, 22]], [[8, 22]], [[8, 22]], [[8, 22]], [[8, 23]], [[8, 23]], [[9, 17]]],
    rows: [["Lunes a jueves", "8:00 – 22:00", true], ["Viernes y sábado", "8:00 – 23:00"], ["Domingo", "9:00 – 17:00"]],
  },
  {
    id: "clinica", label: "Clínica o consultorio", icon: ICON_CLINIC, color: "#0F766E",
    name: "Tu Consultorio", category: "Consultorio médico", query: "consultorio médico cerca de mí",
    tagline: "Medicina familiar con trato cercano.",
    offerTab: "Servicios",
    offer: [["Consulta general", "Adultos y adultos mayores", "Con cita"], ["Pediatría", "Control del niño sano", "Con cita"], ["Nutrición", "Planes personalizados", "Con cita"], ["Toma de presión", "Sin costo", "Sin cita"]],
    action: "Pedir cita", pickTitle: "¿Qué horario te queda?", picks: ["Mañana, 10:00", "Mañana, 17:00", "Sábado, 11:30"],
    ask: (s) => `Hola, quiero pedir una cita: ${s.toLowerCase()}.`,
    answer: (s) => `Claro. Te aparto la cita: ${s.toLowerCase()}. ¿Me compartes el nombre del paciente?`,
    week: [[[9, 14], [16, 20]], [[9, 14], [16, 20]], [[9, 14], [16, 20]], [[9, 14], [16, 20]], [[9, 14], [16, 20]], [[9, 13]], []],
    rows: [["Lunes a viernes", "9:00 – 14:00 · 16:00 – 20:00", true], ["Sábado", "9:00 – 13:00"], ["Domingo", "Cerrado"]],
  },
  {
    id: "despacho", label: "Despacho profesional", icon: ICON_LAW, color: "#1D4ED8",
    name: "Tu Despacho", category: "Despacho jurídico", query: "abogado cerca de mí",
    tagline: "Asesoría legal clara desde la primera consulta.",
    offerTab: "Áreas",
    offer: [["Derecho familiar", "Divorcios, pensiones, custodia", "Área"], ["Derecho laboral", "Despidos y liquidaciones", "Área"], ["Derecho mercantil", "Contratos y cobranza", "Área"], ["Trámites y escrituras", "Te acompañamos en el proceso", "Área"]],
    action: "Agendar consulta", pickTitle: "¿Cuándo te atendemos?", picks: ["Mañana, 10:00", "Mañana, 16:00", "Lunes, 12:00"],
    ask: (s) => `Hola, quiero agendar una consulta: ${s.toLowerCase()}.`,
    answer: (s) => `Con gusto. Agendamos tu consulta: ${s.toLowerCase()}. ¿Sobre qué tema necesitas asesoría?`,
    week: [[[9, 18]], [[9, 18]], [[9, 18]], [[9, 18]], [[9, 18]], [], []],
    rows: [["Lunes a viernes", "9:00 – 18:00", true], ["Sábado y domingo", "Cerrado"]],
  },
  {
    id: "comercio", label: "Comercio de barrio", icon: ICON_SHOP, color: "#6D28D9",
    name: "Tu Taller", category: "Taller mecánico", query: "taller mecánico cerca de mí",
    tagline: "Servicio mecánico claro, a la vuelta de tu casa.",
    offerTab: "Servicios",
    offer: [["Afinación", "Mayor y menor", "Con cita"], ["Frenos", "Revisión y cambio de balatas", "Sin cita"], ["Cambio de aceite", "Aceite y filtro", "Sin cita"], ["Diagnóstico", "Con escáner", "Con cita"]],
    action: "Pedir informes", pickTitle: "¿Qué servicio te interesa?", picks: ["Afinación", "Frenos", "Cambio de aceite"],
    ask: (s) => `Hola, quiero informes de: ${s.toLowerCase()}.`,
    answer: () => "Claro. Tráelo cuando gustes: lo revisamos y te pasamos el costo antes de empezar.",
    week: [[[8, 18]], [[8, 18]], [[8, 18]], [[8, 18]], [[8, 18]], [[8, 14]], []],
    rows: [["Lunes a viernes", "8:00 – 18:00", true], ["Sábado", "8:00 – 14:00"], ["Domingo", "Cerrado"]],
  },
];

const TABS = ["oferta", "horario", "ubicacion"];
// La demo ocurre siempre en jueves a la 1:30 pm: valores fijos para que el
// HTML prerenderizado y el del navegador coincidan (nada de Date en render).
const TODAY = 3;
const DEFAULT_HOUR = 13.5;
const ADDRESS = "Av. Principal 123, Col. Centro";
const AUTOPLAY_MS = 4200;
const REPLY_MS = 1100;
const Q_HOURS = "¿A qué hora cierran hoy?";
const Q_WHERE = "¿Dónde están?";

const STATEMENT = "Qué ofreces. Dónde estás. A qué hora abres. Y un botón para escribirte, justo cuando alguien decide.".split(" ");

const fmt = (h) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

// Estado del negocio a cierta hora del día de la demo.
function statusAt(week, t) {
  const today = week[TODAY];
  const now = today.find(([a, b]) => t >= a && t < b);
  if (now) return { open: true, soon: now[1] - t <= 1, at: fmt(now[1]), tomorrow: false };
  const later = today.find(([a]) => a > t);
  if (later) return { open: false, soon: false, at: fmt(later[0]), tomorrow: false };
  return { open: false, soon: false, at: fmt(week[TODAY + 1][0][0]), tomorrow: true };
}
const statusLabel = (s) => (s.open ? (s.soon ? "Cierra pronto" : "Abierto ahora") : "Cerrado");
const statusDetail = (s) => (s.open ? `Cierra a las ${s.at}` : `Abre ${s.tomorrow ? "mañana " : ""}a las ${s.at}`);

// Mapa dibujado (no es de ningún proveedor): calles, un parque, el pin y la ruta.
function MiniMap({ route }) {
  return (
    <svg className={`lc-map${route ? " routed" : ""}`} viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect className="m-bg" width="320" height="170" />
      <rect className="m-park" x="22" y="18" width="78" height="52" rx="8" />
      <path className="m-water" d="M250 -10c-14 40 26 70 8 110s-4 60 6 80h70V-10z" />
      <path className="m-st" d="M-10 84h340M-10 136h340M112 -10v190M190 -10v190M-10 34 60 -10M236 180l60-190" />
      <path className="m-av" d="M-10 84h340M190 -10v190" />
      <text x="16" y="80" className="m-tx">Av. Principal</text>
      <text x="118" y="158" className="m-tx">Calle Dos</text>
      <path className="m-route" pathLength="1" d="M52 136h60v-52h78" />
      <g className="m-me"><circle cx="52" cy="136" r="9" /><circle cx="52" cy="136" r="4.5" /></g>
      <g className="m-pin" transform="translate(190 84)">
        <ellipse cx="0" cy="1" rx="7" ry="2.5" />
        <path d="M0 0c-9-10-14-16-14-23a14 14 0 0 1 28 0c0 7-5 13-14 23z" />
        <circle cx="0" cy="-23" r="5" />
      </g>
    </svg>
  );
}

export default function LocalShowcase({ page, onQuote }) {
  const [typeId, setTypeId] = useState(TYPES[0].id);
  const [names, setNames] = useState({});
  const [hour, setHour] = useState(DEFAULT_HOUR);
  const [tab, setTab] = useState("oferta");
  const [route, setRoute] = useState(false);
  const [sheet, setSheet] = useState(null); // null | "chat" | "pick"
  const [msgs, setMsgs] = useState([]);
  const [pending, setPending] = useState(0);
  const [sent, setSent] = useState(0);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState(false);
  const [touched, setTouched] = useState(false);

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  const logRef = useRef(null);
  const closeRef = useRef(null);
  const timers = useRef(new Set());
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  // Mientras nadie interactúa, el mini sitio recorre sus secciones solo.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTab((c) => TABS[(TABS.indexOf(c) + 1) % TABS.length]), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [touched]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // El chat se desplaza por dentro; scrollIntoView movería la página entera.
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [msgs, pending, sheet]);

  useEffect(() => {
    if (sheet) closeRef.current?.focus({ preventScroll: true });
  }, [sheet]);

  const later = (fn, ms) => {
    const id = setTimeout(() => { timers.current.delete(id); fn(); }, ms);
    timers.current.add(id);
  };

  const type = TYPES.find((t) => t.id === typeId);
  const name = names[typeId] ?? type.name;
  const shownName = name.trim() || type.name;
  const domain = toDomain(name);
  const status = statusAt(type.week, hour);
  const label = statusLabel(status);
  const detail = statusDetail(status);
  const tone = status.open ? (status.soon ? "soon" : "open") : "closed";
  const clock = fmt(hour);

  const touch = () => setTouched(true);
  const pickType = (id) => {
    if (id === typeId) return;
    setTypeId(id); setMsgs([]); setSheet(null); setDraft("");
  };

  // La respuesta se decide al enviar, con el horario que el visitante ve en ese momento.
  const send = (text, reply) => {
    const answer = reply ?? `¡Hola! Gracias por escribir a ${shownName}. ${status.open ? "En un momento te atendemos." : "Ahora estamos cerrados; te respondemos en cuanto abramos."}`;
    setMsgs((m) => [...m, { from: "me", text }]);
    setSent((n) => n + 1);
    setPending((n) => n + 1);
    later(() => {
      setMsgs((m) => [...m, { from: "biz", text: answer }]);
      setPending((n) => n - 1);
    }, REPLY_MS);
  };
  const quick = (q) => {
    if (q === Q_HOURS) {
      send(q, status.open ? `Sí, estamos abiertos. Hoy cerramos a las ${status.at}.` : `Ahora estamos cerrados. Abrimos ${status.tomorrow ? "mañana " : ""}a las ${status.at}.`);
    } else {
      send(q, `Estamos en ${ADDRESS}. En el sitio tienes el mapa para llegar.`);
    }
  };
  const pick = (s) => { setSheet("chat"); send(type.ask(s), type.answer(s)); };
  const submit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft(""); send(text);
  };
  const call = () => {
    setToast(true);
    later(() => setToast(false), 3600);
  };

  const lastMine = [...msgs].reverse().find((m) => m.from === "me");
  const siteVars = { "--brand": type.color };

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

          <div className="lc-phone" style={siteVars}>
            <div className="lc-screen">
              <div className="lc-status" aria-hidden="true">
                <b>{clock}</b>
                <span><i></i><i></i><i></i><i></i><em></em></span>
              </div>
              <div className="lc-url"><Icon size={11}>{ICON_LOCK}</Icon><span>{domain}</span></div>

              <div className="lc-cover">
                <div className="lc-brand">
                  <span className="lc-mark" key={type.id}><Icon size={22}>{type.icon}</Icon></span>
                  <span className="lc-cat">{type.category}</span>
                </div>
                <Editable key={type.id} as="h3" value={name} label="Nombre del negocio" onChange={(v) => setNames((n) => ({ ...n, [typeId]: v }))} />
                <p>{type.tagline}</p>
                <div className={`lc-state ${tone}`} role="status">
                  <i></i><b>{label}</b><span>{detail}</span>
                </div>
              </div>

              <div className="lc-actions">
                <button type="button" className="ms-btn lc-main" onClick={() => setSheet("pick")}>{type.action}</button>
                <button type="button" className="lc-wa" onClick={() => setSheet("chat")}><Icon size={17}>{ICON_CHAT}</Icon>WhatsApp</button>
                <button type="button" className="lc-call" aria-label="Llamar al negocio" onClick={call}><Icon size={17}>{ICON_PHONE}</Icon></button>
              </div>

              <div className="lc-tabs">
                {TABS.map((id) => (
                  <button key={id} type="button" className={tab === id ? "on" : ""} aria-pressed={tab === id} onClick={() => setTab(id)}>
                    {id === "oferta" ? type.offerTab : id === "horario" ? "Horario" : "Ubicación"}
                  </button>
                ))}
              </div>

              <div className="lc-panel" key={`${tab}-${type.id}`}>
                {tab === "oferta" && (
                  <ul className="lc-offer">
                    {type.offer.map(([title, note, tag]) => (
                      <li key={title}><div><b>{title}</b><span>{note}</span></div><em>{tag}</em></li>
                    ))}
                  </ul>
                )}

                {tab === "horario" && (
                  <>
                    <ul className="lc-hours">
                      {type.rows.map(([days, time, today]) => (
                        <li key={days} className={today ? "today" : ""}>
                          <span>{days}{today && <small>Hoy, jueves</small>}</span><b>{time}</b>
                        </li>
                      ))}
                    </ul>
                    <p className="lc-note">Son las {clock}. Mueve la hora en los controles de abajo y mira cómo cambia el estado.</p>
                  </>
                )}

                {tab === "ubicacion" && (
                  <>
                    <div className="lc-mapbox"><MiniMap route={route} /></div>
                    <div className="lc-addr">
                      <span><Icon size={15}>{ICON_PIN}</Icon>{ADDRESS}</span>
                      <button type="button" className="lc-chip" aria-pressed={route} onClick={() => setRoute((r) => !r)}>
                        <Icon size={15}>{ICON_ROUTE}</Icon>{route ? "Ruta trazada" : "Cómo llegar"}
                      </button>
                    </div>
                  </>
                )}
              </div>

              <p className={`lc-toast${toast ? " on" : ""}`} role="status">{toast && "En un celular, este botón marca directo a tu número."}</p>

              {sheet === "pick" && (
                <div className="lc-sheet" role="dialog" aria-label={type.action}>
                  <button type="button" className="lc-scrim" aria-label="Cerrar" tabIndex={-1} onClick={() => setSheet(null)}></button>
                  <div className="lc-pick">
                    <div className="lc-pick-head">
                      <b>{type.pickTitle}</b>
                      <button type="button" ref={closeRef} className="lc-x" aria-label="Cerrar" onClick={() => setSheet(null)}><Icon size={16}>{ICON_CLOSE}</Icon></button>
                    </div>
                    {type.picks.map((s) => (
                      <button key={s} type="button" className="lc-slot" onClick={() => pick(s)}>{s}<Icon size={15}>{ICON_CHAT}</Icon></button>
                    ))}
                    <small>Se envía por WhatsApp, con el mensaje ya escrito.</small>
                  </div>
                </div>
              )}

              {sheet === "chat" && (
                <div className="lc-sheet lc-chat" role="dialog" aria-label={`Chat simulado con ${shownName}`}>
                  <div className="lc-chat-head">
                    <span className="lc-mark sm"><Icon size={16}>{type.icon}</Icon></span>
                    <div><b>{shownName}</b><span>{status.open ? "Negocio abierto" : `Cerrado · ${detail.toLowerCase()}`}</span></div>
                    <button type="button" ref={closeRef} className="lc-x" aria-label="Cerrar chat" onClick={() => setSheet(null)}><Icon size={16}>{ICON_CLOSE}</Icon></button>
                  </div>
                  <div className="lc-log" ref={logRef} aria-live="polite">
                    <p className="lc-hint">Chat simulado. En tu sitio, este botón abre WhatsApp con tu número.</p>
                    {msgs.map((m, i) => <p key={i} className={`lc-msg ${m.from}`}>{m.text}</p>)}
                    {pending > 0 && <p className="lc-msg biz typing" aria-label="Escribiendo"><i></i><i></i><i></i></p>}
                  </div>
                  <div className="lc-quick">
                    <button type="button" onClick={() => quick(Q_HOURS)}>{Q_HOURS}</button>
                    <button type="button" onClick={() => quick(Q_WHERE)}>{Q_WHERE}</button>
                  </div>
                  <form className="lc-compose" onSubmit={submit}>
                    <input type="text" aria-label="Escribe un mensaje" placeholder="Escribe un mensaje…" value={draft} maxLength={80} onChange={(e) => setDraft(e.target.value)} />
                    <button type="submit" aria-label="Enviar mensaje"><Icon size={17}>{ICON_SEND}</Icon></button>
                  </form>
                </div>
              )}
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar el sitio de ejemplo">
            <div className="cs-group">
              {TYPES.map((t) => (
                <button key={t.id} type="button" className={`cs-opt${typeId === t.id ? " on" : ""}`} aria-label={t.label} aria-pressed={typeId === t.id} onClick={() => pickType(t.id)}>
                  <Icon>{t.icon}</Icon>
                </button>
              ))}
            </div>
            <div className="cs-group">
              <label className="lc-time">
                <Icon size={17}>{ICON_CLOCK}</Icon>
                <input type="range" min="0" max="23.5" step="0.5" value={hour} aria-label="Hora del día" aria-valuetext={`${clock}, ${label}`}
                  onChange={(e) => setHour(Number(e.target.value))} />
                <b>{clock}</b>
              </label>
            </div>
          </div>
          <p className="cs-caption">Es un sitio de ejemplo y funciona: cambia el giro, mueve la hora para verlo abrir y cerrar, edita el nombre y escríbele por WhatsApp.</p>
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
            <h2>Todo lo que alguien cerca necesita saber.</h2>
            <p>Estas piezas siguen conectadas al sitio de arriba: lo que cambies allá se refleja aquí.</p>
          </div>

          <div className="cs-bento" style={siteVars}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Listo para que te encuentren cerca.</h3>
                <p>Lo dejamos optimizado para Google, con tu ubicación, horarios y servicios claros: la base de las búsquedas locales.</p>
              </div>
              <div className="cs-serp" aria-hidden="true">
                <div className="cs-search"><Icon size={15}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>{type.query}</div>
                <div className="cs-result">
                  <span><i></i>{domain}</span>
                  <b>{shownName}</b>
                  <div className="lc-near">
                    <span>{type.category} · {ADDRESS}</span>
                    <span className={`lc-near-state ${tone}`}>{label} · {detail}</span>
                  </div>
                </div>
              </div>
            </article>

            <article className="cs-tile">
              <div className="lc-day" aria-hidden="true">
                <div className={`lc-day-now ${tone}`}><b>{clock}</b><span>{label}</span></div>
                <div className="lc-day-bar">
                  {type.week[TODAY].map(([a, b]) => <i key={a} style={{ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%` }}></i>)}
                  <u style={{ left: `${(hour / 24) * 100}%` }}></u>
                </div>
                <div className="lc-day-ticks"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
              </div>
              <h3>Tu horario, siempre claro.</h3>
              <p>Quien entra sabe al instante si puede ir ahora. {detail}.</p>
            </article>

            <article className="cs-tile">
              <div className="lc-tilemap" aria-hidden="true"><MiniMap route={route} /></div>
              <h3>Llegan sin perderse.</h3>
              <p>{route ? "Ruta trazada en el mapa del sitio de ejemplo." : "Tu ubicación con mapa. Toca «Cómo llegar» en el sitio de ejemplo."}</p>
            </article>

            <article className="cs-tile">
              <div className="cs-inbox" aria-hidden="true">
                <b key={sent}>{sent}</b>
                <div className={sent > 0 ? "on" : ""}><i></i><span>{lastMine ? lastMine.text : "Nuevo mensaje"}<small>WhatsApp · {shownName}</small></span></div>
              </div>
              <h3>WhatsApp en un toque.</h3>
              <p>{sent === 0 ? "Abre el chat del sitio de ejemplo y envía el primer mensaje." : `${sent} ${sent === 1 ? "mensaje enviado" : "mensajes enviados"} en esta demo. En tu sitio llegan directo a tu WhatsApp.`}</p>
            </article>

            <article className="cs-tile">
              <div className="lc-thumb" aria-hidden="true">
                <div className="lc-thumb-phone"><i></i><b></b><b></b><span>{type.action}</span></div>
                <ul><li>Botones grandes</li><li>Texto legible</li><li>Todo a un toque</li></ul>
              </div>
              <h3>Hecho para celulares.</h3>
              <p>Adaptado al celular, desde donde te buscan. También se ve bien en computadora.</p>
            </article>

            <article className="cs-tile half">
              <div className="cs-lock" aria-hidden="true"><Icon size={16}>{ICON_LOCK}</Icon>https://{domain}</div>
              <h3>Tu dominio, con candado.</h3>
              <p>Publicado en tu propio dominio con certificado SSL y formulario de contacto protegido contra spam.</p>
            </article>

            <article className="cs-tile half">
              <ul className="lc-kinds" aria-hidden="true">
                {TYPES.map((t) => (
                  <li key={t.id} className={t.id === typeId ? "on" : ""} style={{ "--c": t.color }}><i></i>{t.category}</li>
                ))}
              </ul>
              <h3>Con tu marca, no de plantilla.</h3>
              <p>Diseño 100% personalizado: colores, textos y secciones pensados para tu giro.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
