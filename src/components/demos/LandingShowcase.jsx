import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";
import "../../styles/showcase-landing.css";

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  <path d="M3 11l15-5v12L3 13zM7 14v4a2 2 0 0 0 4 0v-2.7M21 10v4" />,
  <path d="M12 15l-3-3c1-4 4-8 9-9 0 5-4 8-6 12zM9 12H5l3-4h3M12 15v4l4-3v-3M6 18c-1 1-1.5 3-1.5 3s2-.5 3-1.5" />,
  <path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-6h4v6" />,
  <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" /></>,
];

// Landing de landing pages: el producto es una mini landing de campaña que
// funciona. El visitante elige el objetivo, reescribe el titular y envía el
// formulario; el embudo y el resto de las piezas de abajo cuentan lo que hizo.
const GOALS = [
  {
    id: "contactos", label: "captar contactos", path: "cotizacion",
    icon: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" /></>,
    pill: "Cotización sin costo",
    headline: "Cuéntanos tu proyecto y recibe una cotización clara",
    sub: "Un asesor revisa tu caso y te responde directamente. Sin compromiso.",
    points: ["Atención personal", "Respuesta por correo o WhatsApp", "Sin costo ni compromiso"],
    offer: { title: "Pide tu cotización", text: "Solo necesitamos dos datos." },
    offerIcon: <><path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21z" /><path d="M10 8h4M10 12h4" /></>,
    field: { label: "WhatsApp o teléfono", type: "tel", placeholder: "656 000 0000", auto: "tel" },
    cta: "Quiero mi cotización",
    done: "Recibimos tus datos. Te contactamos para cotizar.",
    steps: ["Nos dejas tus datos", "Te contactamos", "Recibes tu cotización"],
    wa: "Hola, vi su página y quiero una cotización.",
    lead: "Pidió una cotización",
  },
  {
    id: "producto", label: "lanzar un producto", path: "lanzamiento",
    icon: <path d="M12 15l-3-3c1-4 4-8 9-9 0 5-4 8-6 12zM9 12H5l3-4h3M12 15v4l4-3v-3M6 18c-1 1-1.5 3-1.5 3s2-.5 3-1.5" />,
    pill: "Nuevo lanzamiento",
    headline: "El producto que esperabas ya viene. Aparta el tuyo",
    sub: "Regístrate a la preventa y te avisamos en cuanto esté disponible.",
    points: ["Te enteras antes que nadie", "Apartas sin pagar", "Cancelas cuando quieras"],
    offer: { title: "Preventa abierta", text: "Apártalo con tu correo." },
    offerIcon: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />,
    field: { label: "Correo", type: "email", placeholder: "tu@correo.com", auto: "email" },
    cta: "Apartar el mío",
    done: "Quedaste en la lista de preventa.",
    steps: ["Te registras", "Te avisamos", "Lo recibes"],
    wa: "Hola, quiero apartar el nuevo producto.",
    lead: "Se registró a la preventa",
  },
  {
    id: "evento", label: "llenar un curso o evento", path: "registro",
    icon: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></>,
    pill: "Taller en línea · Cupo limitado",
    headline: "Aprende a promocionar tu negocio en un taller práctico",
    sub: "Una sesión en vivo con ejercicios y tiempo para tus preguntas.",
    points: ["Sesión en vivo", "Material para descargar", "Grupo reducido"],
    offer: { title: "Reserva tu lugar", text: "Te enviamos el acceso por correo." },
    offerIcon: <><path d="M3 9V6h18v3a3 3 0 0 0 0 6v3H3v-3a3 3 0 0 0 0-6z" /><path d="M14 6v12" /></>,
    field: { label: "Correo", type: "email", placeholder: "tu@correo.com", auto: "email" },
    cta: "Reservar mi lugar",
    done: "Tu lugar quedó reservado.",
    steps: ["Reservas tu lugar", "Recibes el acceso", "Te conectas"],
    wa: "Hola, quiero reservar un lugar en el taller.",
    lead: "Reservó un lugar",
  },
];

// Todos dan contraste ≥ 4.5:1 con texto blanco (botones de la mini landing).
const BRANDS = [
  { name: "Azul", color: "#1D4ED8" },
  { name: "Verde azulado", color: "#0F766E" },
  { name: "Vino", color: "#9F1239" },
  { name: "Violeta", color: "#6D28D9" },
  { name: "Terracota", color: "#C2410C" },
];

const DEVICES = [
  { id: "desktop", name: "Escritorio", width: "1080px", icon: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> },
  { id: "phone", name: "Celular", width: "350px", icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
];

const DEFAULT_NAME = "Tu Marca";
const ANON = "Alguien interesado";
const AUTOPLAY_MS = 5200;
const CHECK = <path d="m5 12 5 5 9-10" />;
const CHAT = <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />;

const STATEMENT = "Una landing tiene un solo trabajo: que quien llega te deje sus datos, te escriba o compre. Todo lo demás le estorba.".split(" ");

const NEW_VISIT = { clicked: false, converted: false };

export default function LandingShowcase({ page, onQuote }) {
  const [goalId, setGoalId] = useState(GOALS[0].id);
  const [headlines, setHeadlines] = useState(() => Object.fromEntries(GOALS.map((g) => [g.id, g.headline])));
  const [name, setName] = useState(DEFAULT_NAME);
  const [brand, setBrand] = useState(BRANDS[0].color);
  const [device, setDevice] = useState("desktop");
  const [form, setForm] = useState({ who: "", how: "" });
  const [sent, setSent] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatDraft, setChatDraft] = useState(null); // null = mensaje sugerido del objetivo
  const [chatSent, setChatSent] = useState("");
  const [leads, setLeads] = useState([]);
  // El embudo cuenta por visita: una visita hace clic una vez y contacta una vez,
  // así "visitas ≥ clics ≥ contactos" se cumple siempre.
  const [funnel, setFunnel] = useState({ visits: 1, clicks: 0, contacts: 0, ...NEW_VISIT });
  const [touched, setTouched] = useState(false);

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  const firstField = useRef(null);
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  // Mientras nadie interactúa, la landing recorre sola sus tres objetivos.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setGoalId((current) => GOALS[(GOALS.findIndex((g) => g.id === current) + 1) % GOALS.length].id);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [touched]);

  const goal = GOALS.find((g) => g.id === goalId);
  const touch = () => setTouched(true);

  const newVisit = () => {
    setFunnel((f) => ({ ...f, visits: f.visits + 1, ...NEW_VISIT }));
    setSent(false); setChatOpen(false); setChatSent(""); setChatDraft(null);
    setForm({ who: "", how: "" });
  };
  const pickGoal = (g) => {
    touch();
    if (g.id === goalId) return;
    setGoalId(g.id);
    newVisit();
  };
  const click = () => setFunnel((f) => (f.clicked ? f : { ...f, clicks: f.clicks + 1, clicked: true }));
  const convert = (lead) => {
    setFunnel((f) => ({
      ...f,
      clicks: f.clicks + (f.clicked ? 0 : 1),
      contacts: f.contacts + (f.converted ? 0 : 1),
      clicked: true, converted: true,
    }));
    setLeads((list) => [{ id: list.length, ...lead }, ...list]);
  };
  const toForm = () => { click(); firstField.current?.focus({ preventScroll: true }); };
  const submit = (e) => {
    e.preventDefault();
    convert({ who: form.who.trim() || ANON, via: "Formulario", what: goal.lead });
    setSent(true);
  };
  const toggleChat = () => { if (!chatOpen) click(); setChatOpen((o) => !o); };
  const sendChat = (e) => {
    e.preventDefault();
    const text = (chatDraft ?? goal.wa).trim() || goal.wa;
    setChatSent(text);
    convert({ who: form.who.trim() || ANON, via: "WhatsApp", what: text });
  };

  const shownName = name.trim() || DEFAULT_NAME;
  const domain = toDomain(name);
  const width = DEVICES.find((d) => d.id === device).width;
  const headline = headlines[goalId];
  const firstName = form.who.trim().split(" ")[0];
  const lastLead = leads[0];
  const share = (n) => `${Math.round((n / funnel.visits) * 100)}%`;
  const stages = [
    { label: "Visitas", n: funnel.visits },
    { label: "Hicieron clic", n: funnel.clicks },
    { label: "Te contactaron", n: funnel.contacts },
  ];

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
              <span className="cs-url"><Icon size={11}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>{domain}/{goal.path}</span>
            </div>

            <div className="lp">
              <div className="lp-top">
                <span className="lp-logo"><i></i><Editable value={name} onChange={setName} label="Nombre de la marca" /></span>
                <button type="button" className="lp-top-cta" onClick={toForm}>{goal.cta} →</button>
              </div>

              <div className="lp-main" key={goalId}>
                <div className="lp-copy">
                  <span className="ms-pill">{goal.pill}</span>
                  <Editable as="h3" value={headline} label="Titular de la landing"
                    onChange={(v) => setHeadlines((h) => ({ ...h, [goalId]: v }))} />
                  <p>{goal.sub}</p>
                  <ul className="lp-points">
                    {goal.points.map((point) => <li key={point}><Icon size={13}>{CHECK}</Icon>{point}</li>)}
                  </ul>
                </div>

                <div className="lp-side">
                  <div className="lp-offer">
                    <i><Icon size={22}>{goal.offerIcon}</Icon></i>
                    <div><b>{goal.offer.title}</b><span>{goal.offer.text}</span></div>
                  </div>
                  {sent ? (
                    <div className="lp-form lp-done" role="status">
                      <Icon size={26}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icon>
                      <b>{firstName ? `Gracias, ${firstName}.` : "Gracias."}</b>
                      <p>{goal.done}</p>
                      <button type="button" className="ms-link" onClick={() => newVisit()}>Simular otra visita →</button>
                    </div>
                  ) : (
                    <form className="lp-form" onSubmit={submit}>
                      <label className="lp-field">Nombre
                        <input ref={firstField} type="text" autoComplete="off" placeholder="Tu nombre" maxLength={40}
                          value={form.who} onChange={(e) => setForm((f) => ({ ...f, who: e.target.value }))} />
                      </label>
                      <label className="lp-field">{goal.field.label}
                        <input type={goal.field.type} autoComplete="off" placeholder={goal.field.placeholder} maxLength={60}
                          value={form.how} onChange={(e) => setForm((f) => ({ ...f, how: e.target.value }))} />
                      </label>
                      <button type="submit" className="ms-btn lp-submit">{goal.cta}</button>
                      <span className="lp-note">Es una demo: puedes enviarlo vacío y nada sale de esta página.</span>
                    </form>
                  )}
                </div>
              </div>

              <ol className="lp-steps">
                {goal.steps.map((step, i) => <li key={step}><i>{i + 1}</i>{step}</li>)}
              </ol>

              {chatOpen && (
                <div className="lp-chat" role="group" aria-label="Chat de WhatsApp simulado">
                  <div className="lp-chat-head">
                    <i>{shownName[0].toUpperCase()}</i>
                    <span><b>{shownName}</b><small>Chat simulado</small></span>
                    <button type="button" aria-label="Cerrar chat" onClick={() => setChatOpen(false)}><Icon size={16}><path d="M6 6l12 12M18 6 6 18" /></Icon></button>
                  </div>
                  <div className="lp-chat-body">
                    <p className="in">Hola, ¿en qué te ayudamos?</p>
                    {chatSent && (
                      <>
                        <p className="out">{chatSent}<Icon size={13}><path d="m2 13 4 4 8-9M11 16l1 1 9-10" /></Icon></p>
                        <small>En tu landing, este botón abre un chat directo contigo.</small>
                      </>
                    )}
                  </div>
                  {!chatSent && (
                    <form className="lp-chat-send" onSubmit={sendChat}>
                      <input type="text" aria-label="Mensaje" maxLength={90} value={chatDraft ?? goal.wa} onChange={(e) => setChatDraft(e.target.value)} />
                      <button type="submit" aria-label="Enviar mensaje"><Icon size={17}><path d="M4 12 20 4l-5 16-3-7z" /></Icon></button>
                    </form>
                  )}
                </div>
              )}
              <button type="button" className="lp-wa" aria-expanded={chatOpen} onClick={toggleChat}>
                <Icon size={18}>{CHAT}</Icon>WhatsApp
              </button>
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar la landing de ejemplo">
            <div className="cs-group">
              {GOALS.map((g) => (
                <button key={g.id} type="button" className={`cs-opt${goalId === g.id ? " on" : ""}`} title={`Objetivo: ${g.label}`}
                  aria-label={`Objetivo: ${g.label}`} aria-pressed={goalId === g.id} onClick={() => pickGoal(g)}>
                  <Icon>{g.icon}</Icon>
                </button>
              ))}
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
          <p className="cs-caption">
            <span className="lp-goal">Objetivo: {goal.label}.</span> Es una landing de ejemplo y funciona: cambia el objetivo, reescribe el titular y envía el formulario.
          </p>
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
            <h2>Todo empuja hacia un solo botón.</h2>
            <p>Estas piezas siguen conectadas a la landing de arriba: lo que hagas allá se cuenta aquí.</p>
          </div>

          <div className="cs-bento" style={{ "--brand": brand }}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Mide visitas y contactos.</h3>
                <p>
                  Dejamos la analítica configurada. En esta demo: {funnel.contacts} de {funnel.visits} {funnel.visits === 1 ? "visita terminó" : "visitas terminaron"} en contacto.
                </p>
              </div>
              <div className="lp-funnel" aria-hidden="true">
                {stages.map((s) => (
                  <div key={s.label}>
                    <span>{s.label}</span>
                    <em><i style={{ width: share(s.n) }}></i></em>
                    <b key={s.n}>{s.n}</b>
                  </div>
                ))}
                <small>Tus acciones en la landing de arriba</small>
              </div>
            </article>

            <article className="cs-tile">
              <div className="lp-leads" aria-hidden="true">
                <b key={leads.length}>{leads.length}</b>
                <ul>
                  {leads.length === 0 && <li className="idle"><i><Icon size={15}>{CHAT}</Icon></i><span>Nuevo contacto<small>Formulario o WhatsApp</small></span></li>}
                  {leads.slice(0, 2).map((l) => (
                    <li key={l.id}>
                      <i><Icon size={15}>{l.via === "WhatsApp" ? CHAT : <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>}</Icon></i>
                      <span>{l.who}<small>{l.via} · {l.what}</small></span>
                    </li>
                  ))}
                </ul>
              </div>
              <h3>Formulario y WhatsApp.</h3>
              <p>{leads.length === 0 ? "Envía el formulario o escribe por el botón de WhatsApp y mira llegar el primero." : "Dos caminos para que te contacten; aquí aparece cada uno."}</p>
            </article>

            <article className="cs-tile">
              <div className="lp-one" aria-hidden="true">
                <div><s>Menú</s><s>Blog</s><s>Enlaces</s></div>
                <span>{goal.cta}</span>
              </div>
              <h3>Un solo llamado a la acción.</h3>
              <p>Un mensaje claro y un botón. Sin distracciones que se lleven la visita a otro lado.</p>
            </article>

            <article className="cs-tile">
              <ol className="lp-wire" aria-hidden="true">
                <li><span>Titular</span><b>{headline || "Tu titular aquí"}</b></li>
                <li><span>Oferta</span><b>{goal.offer.title}</b></li>
                <li><span>Formulario</span><em>Nombre</em><em>{goal.field.label}</em></li>
              </ol>
              <h3>Pensada para tu objetivo.</h3>
              <p>La estructura cambia según lo que buscas: ahora, {goal.label}.</p>
            </article>

            <article className="cs-tile">
              <div className="lp-speed" aria-hidden="true">
                <div className={device === "desktop" ? "on" : ""}><i></i><b></b><b></b></div>
                <div className={`ph${device === "phone" ? " on" : ""}`}><i></i><b></b></div>
                <em key={`${device}${goalId}`}><i></i></em>
              </div>
              <h3>Carga rápida.</h3>
              <p>En cualquier dispositivo. Ahora la estás viendo en {device === "phone" ? "celular" : "escritorio"}.</p>
            </article>

            <article className="cs-tile half">
              <div className="cs-lock" aria-hidden="true"><Icon size={16}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>https://{domain}/{goal.path}</div>
              <h3>En tu propio dominio.</h3>
              <p>Publicada con tu nombre y con certificado SSL.</p>
            </article>

            <article className="cs-tile half">
              <ul className="lp-spam" aria-hidden="true">
                <li className={lastLead ? "lit" : ""}><Icon size={13}>{CHECK}</Icon><span>{lastLead ? lastLead.who : "Persona real"}</span><small>{lastLead ? "Entregado" : "En espera"}</small></li>
                <li><Icon size={13}><path d="M6 6l12 12M18 6 6 18" /></Icon><s>Envío automático</s><small>Bloqueado</small></li>
              </ul>
              <h3>Sin spam en tu bandeja.</h3>
              <p>Los formularios van protegidos para que te lleguen contactos, no basura.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
