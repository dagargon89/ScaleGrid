import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 13v.01M9 17v.01" />,
  <path d="M3 21h18M4 10h16M12 3 3 8h18zM6 10v8M10 10v8M14 10v8M18 10v8" />,
  <><rect x="2" y="7" width="20" height="14" rx="1" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20" /></>,
  <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" />,
];

// Landing de sitios corporativos: el producto es el protagonista. Un mini sitio
// real (navegable y editable en el propio texto) hace de imagen principal, y
// todo lo demás de la página reacciona a lo que el visitante hace en él.
const TABS = [
  { id: "inicio", label: "Inicio", path: "", seo: "Sitio oficial" },
  { id: "nosotros", label: "Nosotros", path: "nosotros", seo: "Quiénes somos" },
  { id: "servicios", label: "Servicios", path: "servicios", seo: "Nuestros servicios" },
  { id: "noticias", label: "Noticias", path: "noticias", seo: "Noticias y comunicados" },
  { id: "contacto", label: "Contacto", path: "contacto", seo: "Contáctanos" },
];

const BRANDS = [
  { name: "Azul", color: "#1D4ED8" },
  { name: "Verde azulado", color: "#0F766E" },
  { name: "Vino", color: "#9F1239" },
  { name: "Violeta", color: "#6D28D9" },
  { name: "Terracota", color: "#C2410C" },
];

const FONTS = [
  { id: "grotesk", name: "Moderna", head: "'Space Grotesk', sans-serif", body: "'IBM Plex Sans', sans-serif" },
  { id: "serif", name: "Editorial", head: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif", body: "'IBM Plex Sans', sans-serif" },
  { id: "plex", name: "Neutra", head: "'IBM Plex Sans', sans-serif", body: "'IBM Plex Sans', sans-serif" },
];

const DEVICES = [
  { id: "desktop", name: "Escritorio", width: "1080px", icon: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> },
  { id: "tablet", name: "Tablet", width: "640px", icon: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M11 18h2" /></> },
  { id: "phone", name: "Celular", width: "350px", icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
];

const BASE_NEWS = [
  { id: "n1", title: "Abrimos nueva sucursal", date: "hace 2 semanas" },
  { id: "n2", title: "Reconocimiento a nuestro equipo", date: "hace 1 mes" },
];
const BASE_SERVICES = ["Consultoría", "Capacitación", "Soporte"];
const MAX_SERVICES = 6;
const DEFAULT_NAME = "Tu Empresa";
const DEFAULT_HEADLINE = "Soluciones que hacen crecer a tu organización";
const AUTOPLAY_MS = 4200;

const STATEMENT = "Un sitio que explica quién eres. Que tu equipo actualiza sin depender de nadie. Y que aparece cuando te buscan.".split(" ");

export default function CorporateShowcase({ page, onQuote }) {
  const [tab, setTab] = useState("inicio");
  const [name, setName] = useState(DEFAULT_NAME);
  const [headline, setHeadline] = useState(DEFAULT_HEADLINE);
  const [brand, setBrand] = useState(BRANDS[0].color);
  const [font, setFont] = useState("grotesk");
  const [dark, setDark] = useState(false);
  const [device, setDevice] = useState("desktop");
  const [services, setServices] = useState(BASE_SERVICES);
  const [news, setNews] = useState(BASE_NEWS);
  const [draft, setDraft] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [inbox, setInbox] = useState(0);
  const [views, setViews] = useState({ inicio: 1 });
  const [touched, setTouched] = useState(false);

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  // Mientras nadie interactúa, el mini sitio recorre sus páginas solo.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setTab((current) => TABS[(TABS.findIndex((t) => t.id === current) + 1) % TABS.length].id);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [touched]);

  const touch = () => setTouched(true);
  // Cada navegación del visitante cuenta como una página vista en la analítica.
  const go = (id) => {
    touch(); setTab(id); setMenuOpen(false);
    setViews((v) => ({ ...v, [id]: (v[id] || 0) + 1 }));
  };
  const addService = () => {
    if (services.length < MAX_SERVICES) setServices((list) => [...list, "Nuevo servicio"]);
  };
  const publish = (e) => {
    e.preventDefault();
    const title = draft.trim() || `Comunicado de ${name || DEFAULT_NAME}`;
    setNews((list) => [{ id: `p${list.length}`, title, date: "hoy", fresh: true }, ...list]);
    setDraft("");
  };

  const shownName = name.trim() || DEFAULT_NAME;
  const domain = toDomain(name);
  const current = TABS.find((t) => t.id === tab);
  const fontDef = FONTS.find((f) => f.id === font);
  const width = DEVICES.find((d) => d.id === device).width;
  const maxViews = Math.max(1, ...TABS.map((t) => views[t.id] || 0));
  const totalViews = TABS.reduce((sum, t) => sum + (views[t.id] || 0), 0);
  const siteVars = { "--brand": brand, "--head": fontDef.head, "--body-f": fontDef.body };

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
          <div className={`cs-browser${dark ? " dark" : ""}`} style={{ maxWidth: width, ...siteVars }}>
            <div className="cs-bar">
              <span className="cs-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="cs-url"><Icon size={11}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>{domain}/{current.path}</span>
            </div>

            <div className="ms">
              <div className="ms-nav">
                <span className="ms-logo"><i></i><Editable value={name} onChange={setName} label="Nombre de la empresa" /></span>
                <div className={`ms-links${menuOpen ? " open" : ""}`}>
                  {TABS.map((t) => (
                    <button key={t.id} type="button" className={tab === t.id ? "on" : ""} onClick={() => go(t.id)}>{t.label}</button>
                  ))}
                </div>
                <button type="button" className="ms-burger" aria-label="Menú" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}><i></i><i></i></button>
              </div>

              <div className="ms-page" key={tab}>
                {tab === "inicio" && (
                  <>
                    <div className="ms-hero">
                      <div className="ms-hero-copy">
                        <span className="ms-pill">Empresa · Institución</span>
                        <Editable as="h3" value={headline} onChange={setHeadline} label="Titular de inicio" />
                        <p>Presenta con claridad qué hace tu organización y por qué elegirla.</p>
                        <div className="ms-actions">
                          <button type="button" className="ms-btn" onClick={() => go("contacto")}>Contáctanos</button>
                          <button type="button" className="ms-link" onClick={() => go("nosotros")}>Conócenos →</button>
                        </div>
                      </div>
                      <div className="ms-art" aria-hidden="true">
                        <i className="a1"></i><i className="a2"></i><i className="a3"></i>
                        <div className="ms-art-card"><b></b><b></b><b></b><b></b></div>
                      </div>
                    </div>
                    <div className="ms-feats">
                      <div><Icon><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /></Icon><b>Trayectoria</b><span>Tu historia y tus resultados.</span></div>
                      <div><Icon><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></Icon><b>Servicios</b><span>Lo que ofreces, bien explicado.</span></div>
                      <div><Icon><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="m9 12 2 2 4-4" /></Icon><b>Confianza</b><span>Alianzas y certificaciones.</span></div>
                    </div>
                  </>
                )}

                {tab === "nosotros" && (
                  <>
                    <span className="ms-pill">Quiénes somos</span>
                    <h3 className="ms-quote">La misión, la visión y los valores de {shownName}, contados con tus palabras.</h3>
                    <div className="ms-team">
                      {["Dirección", "Operaciones", "Atención"].map((role) => (
                        <div key={role}><i>{role[0]}</i><b>{role}</b><span>Nombre y cargo</span></div>
                      ))}
                    </div>
                  </>
                )}

                {tab === "servicios" && (
                  <>
                    <span className="ms-pill">Servicios</span>
                    <h3>Lo que hacemos</h3>
                    <div className="ms-cards">
                      {services.map((s, i) => (
                        <div key={i}>
                          <i></i>
                          <Editable as="b" value={s} label={`Servicio ${i + 1}`} onChange={(v) => setServices((list) => list.map((x, j) => (j === i ? v : x)))} />
                          <span>Descripción breve y un botón para pedir informes.</span>
                        </div>
                      ))}
                      {services.length < MAX_SERVICES && (
                        <button type="button" className="ms-add" onClick={addService}>+ Agregar servicio</button>
                      )}
                    </div>
                  </>
                )}

                {tab === "noticias" && (
                  <>
                    <span className="ms-pill">Noticias</span>
                    <h3>Lo más reciente</h3>
                    <form className="ms-publish" onSubmit={publish}>
                      <input type="text" aria-label="Título de la noticia" placeholder="Escribe un titular y publícalo…" value={draft} maxLength={56} onChange={(e) => setDraft(e.target.value)} />
                      <button type="submit" className="ms-btn">Publicar</button>
                    </form>
                    <ul className="ms-news">
                      {news.map((n) => (
                        <li key={n.id} className={n.fresh ? "fresh" : ""}><span>{n.date}</span><b>{n.title}</b><em>→</em></li>
                      ))}
                    </ul>
                  </>
                )}

                {tab === "contacto" && (
                  <>
                    <span className="ms-pill">Contacto</span>
                    <h3>Hablemos</h3>
                    {sent ? (
                      <div className="ms-sent">
                        <Icon size={22}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icon>
                        <p>Mensaje enviado. Así llegan las solicitudes a tu correo.</p>
                        <button type="button" className="ms-link" onClick={() => setSent(false)}>Enviar otro →</button>
                      </div>
                    ) : (
                      <form className="ms-form" onSubmit={(e) => { e.preventDefault(); setSent(true); setInbox((n) => n + 1); }}>
                        <input type="text" placeholder="Tu nombre" aria-label="Tu nombre" />
                        <input type="text" placeholder="Tu correo" aria-label="Tu correo" />
                        <button type="submit" className="ms-btn">Enviar mensaje</button>
                      </form>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar el sitio de ejemplo">
            <div className="cs-group">
              {BRANDS.map((b) => (
                <button key={b.color} type="button" className={`cs-dot${brand === b.color ? " on" : ""}`} style={{ "--c": b.color }}
                  aria-label={`Color ${b.name}`} aria-pressed={brand === b.color} onClick={() => setBrand(b.color)}></button>
              ))}
            </div>
            <div className="cs-group">
              {FONTS.map((f) => (
                <button key={f.id} type="button" className={`cs-opt${font === f.id ? " on" : ""}`} style={{ fontFamily: f.head }}
                  aria-label={`Tipografía ${f.name}`} aria-pressed={font === f.id} onClick={() => setFont(f.id)}>Aa</button>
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
          <p className="cs-caption">Es un sitio de ejemplo y funciona: navega su menú, haz clic en cualquier título para reescribirlo y cámbiale la marca.</p>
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
            <h2>Cada detalle trabaja para tu organización.</h2>
            <p>Estas piezas siguen conectadas al sitio de arriba: lo que cambies allá se refleja aquí.</p>
          </div>

          <div className="cs-bento" style={{ "--brand": brand }}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Te encuentran en Google.</h3>
                <p>Cada página sale con su propio título y descripción desde el lanzamiento.</p>
              </div>
              <div className="cs-serp" aria-hidden="true">
                <div className="cs-search"><Icon size={15}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>{shownName.toLowerCase()}</div>
                <div className="cs-result">
                  <span><i></i>{domain}{current.path && ` › ${current.path}`}</span>
                  <b>{current.seo} | {shownName}</b>
                  <em></em><em></em>
                </div>
              </div>
            </article>

            <article className="cs-tile">
              <div className="cs-devices" aria-hidden="true">
                <div className="d1"><i></i><b></b><b></b></div>
                <div className="d2"><i></i><b></b><b></b></div>
                <div className="d3"><i></i><b></b></div>
              </div>
              <h3>Se adapta a cada pantalla.</h3>
              <p>Celular, tablet y computadora, desde el primer boceto.</p>
            </article>

            <article className="cs-tile">
              <div className="cs-editor" aria-hidden="true">
                <span>Titular de inicio</span>
                <div><b>{headline || "Tu titular aquí"}</b><i></i></div>
                <em><Icon size={12}><path d="m5 12 5 5 9-10" /></Icon>Guardado</em>
              </div>
              <h3>Tu equipo lo actualiza.</h3>
              <p>Un panel sencillo para textos, imágenes y noticias. Sin programar.</p>
            </article>

            <article className="cs-tile">
              <div className="cs-inbox" aria-hidden="true">
                <b key={inbox}>{inbox}</b>
                <div className={inbox > 0 ? "on" : ""}><i></i><span>Nueva solicitud<small>Formulario de contacto</small></span></div>
              </div>
              <h3>Solicitudes a tu correo.</h3>
              <p>{inbox === 0 ? "Envía el formulario de Contacto del sitio y mira llegar la primera." : "Cada formulario llega al instante, protegido contra spam."}</p>
            </article>

            <article className="cs-tile">
              <div className="cs-chart" aria-hidden="true">
                {TABS.map((t) => (
                  <div key={t.id}><i style={{ height: `${12 + ((views[t.id] || 0) / maxViews) * 88}%` }}></i><span>{t.label}</span></div>
                ))}
              </div>
              <h3>Mide lo que pasa.</h3>
              <p>Analítica configurada: {totalViews} {totalViews === 1 ? "página vista" : "páginas vistas"} en esta demo.</p>
            </article>

            <article className="cs-tile half">
              <div className="cs-lock" aria-hidden="true"><Icon size={16}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>https://{domain}</div>
              <h3>Seguro por defecto.</h3>
              <p>Certificado SSL y formularios protegidos, para ti y para quien te visita.</p>
            </article>

            <article className="cs-tile half">
              <ul className="cs-own" aria-hidden="true">
                {["Código", "Dominio", "Accesos", "Documentación"].map((item) => (
                  <li key={item}><Icon size={13}><path d="m5 12 5 5 9-10" /></Icon>{item}</li>
                ))}
              </ul>
              <h3>Tuyo al 100%.</h3>
              <p>Al terminar te entregamos todo. Sin ataduras ni cajas negras.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
