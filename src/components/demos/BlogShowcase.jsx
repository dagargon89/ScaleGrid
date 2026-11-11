import "../../styles/showcase-blog.css";
import { useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M8 9.5h6M8 12.5h4" /></>,
  <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h5v5H7zM15 8h2M15 12h2M7 16.5h10" /></>,
  <path d="M3 10v4l11 4V6zM14 8.5a3.5 3.5 0 0 1 0 7M6 15v3a2 2 0 0 0 4 0v-1.6" />,
];

// Landing de blogs: la imagen principal es un mini blog que funciona (portada,
// filtros por tema, lectura y un panel para publicar). El resto de la página
// reacciona a lo que el visitante lee o publica en él.
const BRANDS = [
  { name: "Vino", color: "#9F1239" },
  { name: "Azul", color: "#1D4ED8" },
  { name: "Verde bosque", color: "#166534" },
  { name: "Terracota", color: "#C2410C" },
  { name: "Grafito", color: "#475569" },
];

const SERIF = "'Iowan Old Style', 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const FONTS = [
  { id: "serif", name: "Serif, editorial", head: SERIF, body: SERIF },
  { id: "sans", name: "Sans, moderna", head: "'Space Grotesk', sans-serif", body: "'IBM Plex Sans', sans-serif" },
];

const DEVICES = [
  { id: "desktop", name: "Escritorio", width: "1080px", icon: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> },
  { id: "phone", name: "Celular", width: "350px", icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
];

const CATS = [
  { id: "trabajo", label: "Trabajo" },
  { id: "espacios", label: "Espacios" },
  { id: "habitos", label: "Hábitos" },
];
const catLabel = (id) => CATS.find((c) => c.id === id).label;

// Artículos de demostración: temas neutros y sin autor, escritos a propósito.
const BASE_POSTS = [
  {
    id: "reunion", cat: "trabajo", art: "meeting",
    title: "Cómo preparar tu primera reunión con un cliente",
    excerpt: "Llegar con tres preguntas claras vale más que una presentación larga.",
    body: [
      "La primera reunión con un cliente rara vez sale mal por falta de talento. Sale mal por falta de preparación: llegas sin saber qué necesita la otra persona y terminas hablando solo de ti.",
      "Antes de sentarte, escribe tres preguntas que de verdad quieras que te respondan. Qué problema quiere resolver, para cuándo lo necesita y cómo sabrá que quedó bien. Con eso basta para que la conversación tenga rumbo.",
      "Durante la reunión, escucha más de lo que hablas y toma notas a mano. Al final, repite en voz alta lo que entendiste y acuerda un siguiente paso con fecha. Ese pequeño cierre ahorra muchos malentendidos.",
    ],
  },
  {
    id: "escritorio", cat: "espacios", art: "desk",
    title: "Un espacio de trabajo pequeño, bien ordenado",
    excerpt: "No hace falta más espacio: hace falta decidir qué merece estar a la mano.",
    body: [
      "Un escritorio pequeño no es un problema si cada cosa tiene su lugar. El desorden casi nunca viene de la falta de metros, sino de objetos que nadie decidió dónde guardar.",
      "Empieza por vaciar la superficie y regresa solo lo que usas todos los días. Lo que usas una vez por semana va a un cajón; lo que no recuerdas cuándo usaste, a una caja fuera de la vista.",
      "Deja libre el espacio frente a ti y busca que la luz llegue de lado, no de frente ni por la espalda. Y al terminar la jornada, dedica dos minutos a dejar todo como lo encontraste: mañana lo vas a agradecer.",
    ],
  },
  {
    id: "pendientes", cat: "habitos", art: "list",
    title: "La lista de pendientes que sí se termina",
    excerpt: "Tres tareas importantes al día y una regla sencilla para todo lo demás.",
    body: [
      "Las listas eternas desaniman: por más que avances, siempre queda algo sin tachar. El truco no está en hacer más, sino en anotar menos.",
      "Cada mañana elige tres tareas que, si las terminas, harán que el día haya valido la pena. Escríbelas en papel, en el orden en que las vas a hacer, y empieza por la que menos ganas te da.",
      "Todo lo demás va a una segunda lista, sin culpa. Revísala los viernes: verás que varias cosas se resolvieron solas y otras ya no importan. Las que queden serán candidatas para la próxima semana.",
    ],
  },
  {
    id: "correos", cat: "trabajo", art: "mail",
    title: "Escribir correos que se entienden a la primera",
    excerpt: "Una idea por mensaje, lo importante al principio y un asunto que diga algo.",
    body: [
      "Un buen correo se puede responder sin tener que releerlo. Para lograrlo, pon lo importante al principio: qué necesitas y para cuándo. El contexto puede ir después, para quien quiera leerlo.",
      "Trata un solo tema por mensaje. Si tienes dos peticiones distintas, envía dos correos; así cada uno se contesta y se archiva por separado, y ninguno se queda a medias.",
      "Cuida el asunto como si fuera un titular: «Propuesta lista para tu revisión» dice mucho más que «Seguimiento». Y antes de enviar, lee el mensaje en voz alta. Si te cuesta decirlo, también costará leerlo.",
    ],
  },
];

const DEFAULT_NAME = "Tu Blog";
const DEFAULT_TITLE = "Mi primer artículo";
const DEFAULT_BODY = "Este artículo lo acabas de publicar tú desde la demo. En tu blog, aquí va lo que quieras contar.";
const EMPTY_DRAFT = { title: "", cat: "trabajo", body: "" };

const STATEMENT = "Un sitio donde escribir es sencillo. Donde leer es cómodo. Y donde cada artículo queda listo para que te encuentren.".split(" ");

// "Mi primer artículo" → "mi-primer-articulo", para la dirección de cada artículo.
const toSlug = (text) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48).replace(/-$/, "") || "articulo";

const readMinutes = (body) => Math.max(1, Math.round(body.join(" ").split(/\s+/).length / 200));

// Las portadas son dibujos que toman el color de acento del blog.
const ART = {
  meeting: (
    <>
      <ellipse className="c-l" cx="160" cy="92" rx="118" ry="62" />
      <g transform="rotate(-8 148 100)">
        <rect className="c-p" x="118" y="62" width="60" height="76" rx="4" />
        <path className="c-w" d="M130 82h36M130 95h36M130 108h22" />
      </g>
      <circle className="c-b" cx="216" cy="76" r="17" /><circle className="c-d" cx="216" cy="76" r="10" />
      <circle className="c-b" cx="90" cy="110" r="15" /><circle className="c-d" cx="90" cy="110" r="9" />
      <rect className="c-d" x="196" y="114" width="46" height="7" rx="3.5" transform="rotate(-24 219 117)" />
    </>
  ),
  desk: (
    <>
      <rect className="c-l" x="44" y="50" width="92" height="6" rx="3" />
      <rect className="c-b" x="54" y="28" width="11" height="22" rx="2" /><rect className="c-d" x="67" y="34" width="9" height="16" rx="2" /><rect className="c-p" x="78" y="26" width="12" height="24" rx="2" />
      <rect className="c-p" x="120" y="74" width="96" height="58" rx="6" /><rect className="c-l" x="127" y="81" width="82" height="44" rx="3" />
      <rect className="c-d" x="161" y="132" width="14" height="7" />
      <ellipse className="c-d" cx="70" cy="100" rx="7" ry="16" transform="rotate(-24 70 100)" /><ellipse className="c-d" cx="90" cy="100" rx="7" ry="16" transform="rotate(24 90 100)" /><ellipse className="c-d" cx="80" cy="94" rx="6" ry="18" />
      <path className="c-b" d="M62 112h36l-4 26H66z" />
      <rect className="c-b" x="249" y="88" width="5" height="46" /><path className="c-b" d="M231 90l9-28h23l9 28z" /><rect className="c-b" x="234" y="131" width="35" height="7" rx="3.5" />
      <rect className="c-d" x="36" y="138" width="248" height="8" rx="4" />
    </>
  ),
  list: (
    <>
      <g transform="rotate(-4 160 92)">
        <rect className="c-p" x="94" y="20" width="124" height="144" rx="8" />
        {[46, 76, 106, 136].map((y, i) => (
          <g key={y}>
            <rect className={i < 3 ? "c-b" : "c-m"} x="110" y={y - 9} width="18" height="18" rx="5" />
            {i < 3 && <path className="c-k" d={`M114.5 ${y}l3.5 3.5 6-7`} />}
            <rect className="c-l" x="138" y={y - 3} width={[62, 48, 56, 38][i]} height="6" rx="3" />
          </g>
        ))}
      </g>
      <g transform="rotate(20 246 88)">
        <rect className="c-d" x="240" y="44" width="12" height="78" rx="2" /><path className="c-b" d="M240 122h12l-6 14z" /><rect className="c-l" x="240" y="44" width="12" height="10" rx="2" />
      </g>
    </>
  ),
  mail: (
    <>
      <rect className="c-p" x="118" y="26" width="84" height="90" rx="5" />
      <rect className="c-l" x="131" y="42" width="58" height="5" rx="2.5" /><rect className="c-l" x="131" y="54" width="58" height="5" rx="2.5" /><rect className="c-l" x="131" y="66" width="36" height="5" rx="2.5" />
      <path className="c-b" d="M82 80l78 44 78-44v70a8 8 0 0 1-8 8H90a8 8 0 0 1-8-8z" />
      <path className="c-d" d="M82 80l78 44 78-44v12l-78 44-78-44z" />
    </>
  ),
  own: (
    <>
      <path className="c-w" d="M44 140c36-26 66 16 104-6s58-34 128-12" />
      <path className="c-b" d="M160 30l27 46-18 40h-18l-18-40z" /><path className="c-k" d="M160 84v32" /><circle className="c-p" cx="160" cy="80" r="6" />
      <rect className="c-d" x="146" y="116" width="28" height="12" rx="3" />
    </>
  ),
};
const Cover = ({ kind, className = "" }) => (
  <span className={`bl-cover ${className}`} aria-hidden="true">
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" focusable="false">{ART[kind]}</svg>
  </span>
);

const PenIcon = <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />;
const LockIcon = <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>;
const CheckIcon = <path d="m5 12 5 5 9-10" />;

export default function BlogShowcase({ page, onQuote }) {
  const [name, setName] = useState(DEFAULT_NAME);
  const [brand, setBrand] = useState(BRANDS[0].color);
  const [font, setFont] = useState("serif");
  const [dark, setDark] = useState(false);
  const [device, setDevice] = useState("desktop");
  const [posts, setPosts] = useState(BASE_POSTS);
  const [filter, setFilter] = useState("todo");
  // view: "home" | "compose" | id del artículo abierto
  const [view, setView] = useState("home");
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [published, setPublished] = useState(0);
  const [opens, setOpens] = useState({});

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  const barRef = useRef(null);
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  const article = posts.find((p) => p.id === view);
  const shownName = name.trim() || DEFAULT_NAME;
  const domain = toDomain(name.trim() ? name : DEFAULT_NAME);
  const fontDef = FONTS.find((f) => f.id === font);
  const width = DEVICES.find((d) => d.id === device).width;
  const siteVars = { "--brand": brand, "--head": fontDef.head, "--body-f": fontDef.body };

  const goHome = (cat = "todo") => { setFilter(cat); setView("home"); };
  // Cada artículo abierto por el visitante cuenta como una lectura en la analítica.
  const open = (id) => {
    setView(id);
    setOpens((o) => ({ ...o, [id]: (o[id] || 0) + 1 }));
  };
  const compose = (cat) => {
    if (cat && cat !== "todo") setDraft((d) => ({ ...d, cat }));
    setView("compose");
  };
  const publish = (e) => {
    e.preventDefault();
    const title = draft.title.trim() || DEFAULT_TITLE;
    const body = draft.body.split(/\n+/).map((t) => t.trim()).filter(Boolean);
    const text = body.length ? body : [DEFAULT_BODY];
    const excerpt = text[0].length > 110 ? `${text[0].slice(0, 108).trimEnd()}…` : text[0];
    setPosts((list) => [{ id: `u${published + 1}`, cat: draft.cat, art: "own", title, excerpt, body: text, fresh: true }, ...list]);
    setPublished((n) => n + 1);
    setDraft({ ...EMPTY_DRAFT, cat: draft.cat });
    goHome();
  };
  // El avance de lectura se escribe directo en el DOM: no hace falta re-renderizar en cada scroll.
  const onRead = (e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    if (barRef.current) barRef.current.style.setProperty("--read", max > 0 ? (el.scrollTop / max).toFixed(3) : "1");
  };

  const visible = filter === "todo" ? posts : posts.filter((p) => p.cat === filter);
  const [featured, ...rest] = visible;
  const next = article && posts[(posts.indexOf(article) + 1) % posts.length];
  const path = article ? toSlug(article.title) : view === "compose" ? "panel/nuevo-articulo" : filter === "todo" ? "" : `tema/${filter}`;

  // Piezas del bento enlazadas al blog.
  const subject = article || posts[0];
  const subjectSlug = toSlug(subject.title);
  const draftTitle = draft.title.trim();
  const lastOwn = posts.find((p) => p.fresh);
  const totalOpens = Object.values(opens).reduce((sum, n) => sum + n, 0);
  const maxOpens = Math.max(1, ...Object.values(opens));
  const ranking = [...posts].sort((a, b) => (opens[b.id] || 0) - (opens[a.id] || 0)).slice(0, 4);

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
          <div className={`cs-browser${dark ? " dark" : ""}`} style={{ maxWidth: width, ...siteVars }}>
            <div className="cs-bar">
              <span className="cs-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="cs-url"><Icon size={11}>{LockIcon}</Icon><span className="bl-addr">{domain}/{path}</span></span>
            </div>

            <div className="bl-site">
              <div className="bl-mast">
                <span className="bl-logo"><i aria-hidden="true"></i><Editable value={name} onChange={setName} label="Nombre del blog" /></span>
                <div className="bl-filters" role="group" aria-label="Filtrar por tema">
                  {[{ id: "todo", label: "Todo" }, ...CATS].map((c) => {
                    const on = view === "home" && filter === c.id;
                    return <button key={c.id} type="button" className={`bl-chip${on ? " on" : ""}`} aria-pressed={on} onClick={() => goHome(c.id)}><span>{c.label}</span></button>;
                  })}
                </div>
                <button type="button" className="ms-btn bl-write" onClick={() => compose(filter)}><Icon size={15}>{PenIcon}</Icon>Escribir</button>
                {article && <div className="bl-progress" key={article.id} ref={barRef} aria-hidden="true"><i></i></div>}
              </div>

              <div className="bl-view" key={view} onScroll={article ? onRead : undefined} tabIndex={article ? 0 : undefined} role={article ? "region" : undefined} aria-label={article ? "Artículo" : undefined}>
                {view === "home" && (
                  <div className="bl-home">
                    <button type="button" className={`bl-feat${featured.fresh ? " fresh" : ""}`} onClick={() => open(featured.id)}>
                      <Cover kind={featured.art} />
                      <span className="bl-kicker">{catLabel(featured.cat)}{featured.fresh && <em>Recién publicado</em>}</span>
                      <span className="bl-feat-title">{featured.title}</span>
                      <span className="bl-excerpt">{featured.excerpt}</span>
                      <span className="bl-meta">Lectura de {readMinutes(featured.body)} min · Leer artículo →</span>
                    </button>
                    <div className="bl-list">
                      <span className="bl-label">{filter === "todo" ? "Más artículos" : `Más en ${catLabel(filter)}`}</span>
                      {rest.map((p) => (
                        <button key={p.id} type="button" className="bl-item" onClick={() => open(p.id)}>
                          <Cover kind={p.art} />
                          <span>
                            <span className="bl-kicker">{catLabel(p.cat)}</span>
                            <span className="bl-item-title">{p.title}</span>
                          </span>
                        </button>
                      ))}
                      {rest.length < 2 && (
                        <div className="bl-empty">
                          <p>{rest.length ? "Este tema tiene espacio para uno más." : "Por ahora es el único artículo de este tema."}</p>
                          <button type="button" className="ms-link" onClick={() => compose(filter)}>Escribir sobre {catLabel(filter)} →</button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {article && (
                  <div className="bl-article">
                    <button type="button" className="ms-link bl-back" onClick={() => goHome()}>← Todos los artículos</button>
                    <span className="bl-kicker">{catLabel(article.cat)}{article.fresh && <em>Recién publicado</em>}</span>
                    <h3>{article.title}</h3>
                    <span className="bl-meta">Lectura de {readMinutes(article.body)} min</span>
                    <Cover kind={article.art} className="wide" />
                    {article.body.map((text, i) => <p key={i}>{text}</p>)}
                    <button type="button" className="bl-next" onClick={() => open(next.id)}>
                      <span>
                        <span className="bl-label">Siguiente artículo</span>
                        <span className="bl-item-title">{next.title}</span>
                      </span>
                      <Cover kind={next.art} />
                    </button>
                  </div>
                )}

                {view === "compose" && (
                  <form className="bl-compose" onSubmit={publish}>
                    <div className="bl-compose-head">
                      <span className="ms-pill">Panel · Nuevo artículo</span>
                      <button type="button" className="ms-link" onClick={() => goHome()}>Cancelar</button>
                    </div>
                    <div className="bl-compose-grid">
                      <div className="bl-fields">
                        <label className="bl-field">
                          <span>Título</span>
                          <input type="text" value={draft.title} maxLength={70} placeholder={DEFAULT_TITLE} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                        </label>
                        <div className="bl-field" role="group" aria-label="Categoría">
                          <span>Categoría</span>
                          <div className="bl-cats">
                            {CATS.map((c) => (
                              <button key={c.id} type="button" className={`bl-chip${draft.cat === c.id ? " on" : ""}`} aria-pressed={draft.cat === c.id} onClick={() => setDraft({ ...draft, cat: c.id })}><span>{c.label}</span></button>
                            ))}
                          </div>
                        </div>
                        <label className="bl-field">
                          <span>Texto</span>
                          <textarea rows={4} value={draft.body} maxLength={600} placeholder="Escribe un par de líneas…" onChange={(e) => setDraft({ ...draft, body: e.target.value })}></textarea>
                        </label>
                        <div className="bl-compose-actions">
                          <button type="submit" className="ms-btn">Publicar</button>
                          <span className="bl-meta">Se publica solo en esta demo.</span>
                        </div>
                      </div>
                      <div className="bl-preview" aria-hidden="true">
                        <span className="bl-label">Así se verá</span>
                        <Cover kind="own" />
                        <span className="bl-kicker">{catLabel(draft.cat)}</span>
                        <span className="bl-item-title">{draftTitle || DEFAULT_TITLE}</span>
                        <span className="bl-slug"><Icon size={11}>{LockIcon}</Icon>{domain}/{toSlug(draftTitle || DEFAULT_TITLE)}</span>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar el blog de ejemplo">
            <div className="cs-group">
              {BRANDS.map((b) => (
                <button key={b.color} type="button" className={`cs-dot${brand === b.color ? " on" : ""}`} style={{ "--c": b.color }}
                  aria-label={`Color ${b.name}`} aria-pressed={brand === b.color} onClick={() => setBrand(b.color)}></button>
              ))}
            </div>
            <div className="cs-group">
              {FONTS.map((f) => (
                <button key={f.id} type="button" className={`cs-opt${font === f.id ? " on" : ""}`} style={{ fontFamily: f.head }}
                  aria-label={`Tipografía de lectura: ${f.name}`} aria-pressed={font === f.id} onClick={() => setFont(f.id)}>Aa</button>
              ))}
            </div>
            <div className="cs-group">
              <button type="button" className={`cs-opt${!dark ? " on" : ""}`} aria-label="Tema claro" aria-pressed={!dark} onClick={() => setDark(false)}>
                <Icon><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Icon>
              </button>
              <button type="button" className={`cs-opt${dark ? " on" : ""}`} aria-label="Tema oscuro" aria-pressed={dark} onClick={() => setDark(true)}>
                <Icon><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></Icon>
              </button>
            </div>
            <div className="cs-group">
              {DEVICES.map((d) => (
                <button key={d.id} type="button" className={`cs-opt${device === d.id ? " on" : ""}`} aria-label={d.name} aria-pressed={device === d.id} onClick={() => setDevice(d.id)}>
                  <Icon>{d.icon}</Icon>
                </button>
              ))}
            </div>
          </div>
          <p className="cs-caption">Es un blog de ejemplo y funciona: abre un artículo, filtra por tema o escribe el tuyo y publícalo.</p>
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
            <h2>Todo listo para que tú solo escribas.</h2>
            <p>Estas piezas siguen conectadas al blog de arriba: lo que leas o publiques allá se refleja aquí.</p>
          </div>

          <div className="cs-bento" style={{ "--brand": brand, "--head": fontDef.head }}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Cada artículo, preparado para Google.</h3>
                <p>Sale con su propio título, descripción y dirección. Cuándo y cómo lo muestra lo decide Google; la base queda lista.</p>
              </div>
              <div className="cs-serp" aria-hidden="true">
                <div className="cs-search"><Icon size={15}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon><span className="bl-query">{subject.title.toLowerCase()}</span></div>
                <div className="cs-result" key={subject.id}>
                  <span><i></i>{domain} › {subjectSlug}</span>
                  <b>{subject.title} | {shownName}</b>
                  <small className="bl-snippet">{subject.excerpt}</small>
                </div>
              </div>
            </article>

            <article className="cs-tile">
              <div className="bl-draft" aria-hidden="true">
                <span>Título</span>
                <div><b className={draftTitle || lastOwn ? "" : "ph"}>{draftTitle || (lastOwn ? lastOwn.title : DEFAULT_TITLE)}</b>{(draftTitle || !lastOwn) && <i></i>}</div>
                {!draftTitle && lastOwn
                  ? <em className="done" key={published}><Icon size={12}>{CheckIcon}</Icon>Publicado</em>
                  : <em>Borrador</em>}
              </div>
              <h3>Escribes, publicas y listo.</h3>
              <p>{published === 0
                ? "Un panel sencillo, sin programar. Pruébalo con el botón Escribir del blog de arriba."
                : `Un panel sencillo, sin programar. En esta demo ya publicaste ${published} ${published === 1 ? "artículo" : "artículos"}.`}</p>
            </article>

            <article className="cs-tile">
              <div className="bl-topics" aria-hidden="true">
                {CATS.map((c) => (
                  <span key={c.id} className={view === "home" && filter === c.id ? "on" : ""}>{c.label}<b>{posts.filter((p) => p.cat === c.id).length}</b></span>
                ))}
              </div>
              <h3>Ordenado por temas.</h3>
              <p>Categorías para que tu contenido no se pierda conforme publicas más.</p>
            </article>

            <article className="cs-tile">
              <div className="bl-rank" aria-hidden="true">
                {ranking.map((p) => (
                  <div key={p.id}>
                    <span>{p.title}</span><b>{opens[p.id] || 0}</b>
                    <i style={{ "--w": `${((opens[p.id] || 0) / maxOpens) * 100}%` }}></i>
                  </div>
                ))}
              </div>
              <h3>Sabes qué se lee más.</h3>
              <p>{totalOpens === 0
                ? "Analítica por artículo. Abre alguno en el blog de arriba y mira moverse las barras."
                : `Analítica por artículo. En esta demo llevas ${totalOpens} ${totalOpens === 1 ? "lectura" : "lecturas"}.`}</p>
            </article>

            <article className="cs-tile">
              <div className="bl-screens" aria-hidden="true">
                <div className={`s1${device === "desktop" ? " on" : ""}`}><em>Aa</em><b></b><b></b><b></b></div>
                <div className={`s2${device === "phone" ? " on" : ""}`}><em>Aa</em><b></b><b></b><b></b></div>
              </div>
              <h3>Cómodo de leer.</h3>
              <p>Diseño a tu medida, adaptado a celulares, tablets y computadoras.</p>
            </article>

            <article className="cs-tile half">
              <div className="cs-lock" aria-hidden="true"><Icon size={16}>{LockIcon}</Icon>https://{domain}</div>
              <h3>En tu propio dominio.</h3>
              <p>Publicado con tu nombre y con certificado SSL.</p>
            </article>

            <article className="cs-tile half">
              <ul className="cs-own" aria-hidden="true">
                {["Sitio", "Dominio", "Accesos", "Lo que publiques"].map((item) => (
                  <li key={item}><Icon size={13}>{CheckIcon}</Icon>{item}</li>
                ))}
              </ul>
              <h3>Todo es tuyo.</h3>
              <p>El sitio, el dominio, los accesos y cada artículo que publiques.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
