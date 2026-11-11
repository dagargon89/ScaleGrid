import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";
import "../../styles/showcase-portfolio.css";

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></>,
  <><circle cx="12" cy="5" r="2" /><path d="m11 7-5 14M13 7l5 14M5.5 15a9 9 0 0 0 13 0" /></>,
  <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5" />,
  <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" /></>,
];

// Las "fotos" de cada proyecto: composiciones dibujadas que toman el color de
// acento (clases .pa-*), para no depender de imágenes de terceros.
const ART = {
  dunas: (
    <>
      <rect className="pa-l" width="400" height="300" />
      <circle className="pa-p" cx="292" cy="92" r="36" />
      <path className="pa-m" d="M0 188C80 150 150 150 230 184s110 30 170-14v130H0z" />
      <path className="pa-b" d="M0 236c90-46 170-30 250 0s100 20 150-10v74H0z" />
      <path className="pa-d" d="M150 300c60-50 150-50 250-32v32z" />
      <path className="pa-ln" d="M0 236c90-46 170-30 250 0" />
    </>
  ),
  retrato: (
    <>
      <rect className="pa-d" width="400" height="300" />
      <circle className="pa-b" cx="200" cy="150" r="112" />
      <circle className="pa-p" cx="200" cy="125" r="42" />
      <path className="pa-l" d="M200 83a42 42 0 0 1 0 84z" />
      <path className="pa-p" d="M108 300c0-84 50-110 92-110s92 26 92 110z" />
      <path className="pa-l" d="M200 190c42 0 92 26 92 110h-92z" />
    </>
  ),
  ciudad: (
    <>
      <rect className="pa-n" width="400" height="300" />
      <circle className="pa-p" cx="318" cy="62" r="20" />
      <rect className="pa-d" x="88" y="104" width="52" height="196" />
      <rect className="pa-d" x="284" y="138" width="62" height="162" />
      <rect className="pa-b" x="18" y="150" width="62" height="150" />
      <rect className="pa-b" x="150" y="172" width="72" height="128" />
      <rect className="pa-m" x="230" y="88" width="46" height="212" />
      <rect className="pa-b" x="352" y="182" width="48" height="118" />
      <g className="pa-p">
        <rect x="30" y="166" width="9" height="12" /><rect x="58" y="166" width="9" height="12" /><rect x="44" y="192" width="9" height="12" /><rect x="30" y="218" width="9" height="12" /><rect x="58" y="244" width="9" height="12" />
        <rect x="99" y="120" width="8" height="12" /><rect x="121" y="146" width="8" height="12" /><rect x="99" y="172" width="8" height="12" /><rect x="121" y="224" width="8" height="12" />
        <rect x="164" y="188" width="10" height="12" /><rect x="198" y="188" width="10" height="12" /><rect x="181" y="214" width="10" height="12" /><rect x="164" y="240" width="10" height="12" />
        <rect x="297" y="154" width="9" height="12" /><rect x="323" y="180" width="9" height="12" /><rect x="297" y="206" width="9" height="12" /><rect x="364" y="198" width="9" height="12" /><rect x="380" y="224" width="9" height="12" />
      </g>
      <g className="pa-n">
        <rect x="240" y="104" width="8" height="12" /><rect x="258" y="130" width="8" height="12" /><rect x="240" y="156" width="8" height="12" /><rect x="258" y="208" width="8" height="12" />
      </g>
    </>
  ),
  mesa: (
    <>
      <rect className="pa-l" width="400" height="300" />
      <rect className="pa-m" x="236" y="150" width="120" height="120" rx="6" transform="rotate(14 296 210)" />
      <circle className="pa-p" cx="150" cy="158" r="84" />
      <circle className="pa-ln2" cx="150" cy="158" r="60" />
      <circle className="pa-b" cx="138" cy="150" r="30" />
      <circle className="pa-d" cx="176" cy="178" r="14" />
      <circle className="pa-p" cx="316" cy="84" r="50" />
      <circle className="pa-d" cx="316" cy="84" r="24" />
      <circle className="pa-d" cx="300" cy="214" r="36" />
      <circle className="pa-b" cx="300" cy="214" r="26" />
      <path className="pa-tool" d="M40 96v116M28 96v32h24V96" />
    </>
  ),
  casa: (
    <>
      <rect className="pa-l" width="400" height="300" />
      <circle className="pa-p" cx="70" cy="62" r="24" />
      <rect className="pa-m" y="230" width="400" height="70" />
      <path className="pa-sh" d="M70 230h270l-44 34H26z" />
      <rect className="pa-p" x="70" y="120" width="200" height="110" />
      <rect className="pa-b" x="230" y="150" width="110" height="80" />
      <rect className="pa-d" x="50" y="106" width="262" height="15" />
      <rect className="pa-d" x="94" y="148" width="96" height="82" />
      <path className="pa-ln" d="M126 148v82M158 148v82" />
      <rect className="pa-p" x="262" y="178" width="26" height="52" />
      <path className="pa-tool" d="M352 232v-44" />
      <circle className="pa-d" cx="352" cy="166" r="30" />
    </>
  ),
  pabellon: (
    <>
      <rect className="pa-p" width="400" height="300" />
      <rect className="pa-l" x="20" y="70" width="360" height="170" />
      <rect className="pa-m" y="240" width="400" height="60" />
      {[38, 123, 208, 293].map((x) => (
        <g key={x}>
          <path className="pa-b" d={`M${x} 240V142a35 35 0 0 1 70 0v98z`} />
          <path className="pa-d" d={`M${x + 36} 240V108a35 35 0 0 1 34 34v98z`} />
          <path className="pa-sh" d={`M${x} 240h70l-34 44h-70z`} />
        </g>
      ))}
    </>
  ),
  estudio: (
    <>
      <rect className="pa-d" width="400" height="300" />
      <rect className="pa-p" x="40" y="40" width="320" height="222" />
      <rect className="pa-l" x="246" y="58" width="96" height="104" />
      <path className="pa-ln3" d="M294 58v104M246 110h96" />
      <path className="pa-b" d="M336 262v-12h-16v-12h-16v-12h-16v-12h-16v-12h-16v-12h-16v-12h-16v-12h-16v-12h-18v108z" />
      <rect className="pa-d" x="40" y="142" width="152" height="10" />
      <rect className="pa-m" x="60" y="234" width="96" height="28" rx="7" />
      <circle className="pa-d" cx="112" cy="104" r="7" />
      <rect className="pa-d" x="107" y="113" width="10" height="29" rx="5" />
      <path className="pa-tool2" d="M150 152v34" />
      <circle className="pa-b" cx="150" cy="192" r="9" />
    </>
  ),
  planta: (
    <>
      <rect className="pa-b" width="400" height="300" />
      <path className="pa-plan" d="M60 50h280v200H60zM200 50v100M200 190v60M60 150h90M250 150h90" />
      <path className="pa-plan thin" d="M150 150a40 40 0 0 1 40 40M250 150a40 40 0 0 0-40 40M60 272h280M60 266v12M340 266v12M200 266v12" />
      <rect className="pa-plan thin dash" x="228" y="174" width="88" height="54" />
      <circle className="pa-plan thin" cx="108" cy="100" r="16" />
      <path className="pa-plan thin" d="M108 84v32M92 100h32" />
      <rect className="pa-p" x="84" y="186" width="56" height="36" rx="3" opacity=".9" />
    </>
  ),
  identidad: (
    <>
      <rect className="pa-l" width="400" height="300" />
      <g transform="rotate(-8 165 128)">
        <rect className="pa-b" x="62" y="66" width="200" height="122" rx="9" />
        <circle className="pa-p" cx="162" cy="127" r="26" />
        <path className="pa-b" d="M162 101a26 26 0 0 1 0 52c10-16 10-36 0-52z" />
      </g>
      <g transform="rotate(6 248 190)">
        <rect className="pa-sh" x="152" y="138" width="200" height="122" rx="9" />
        <rect className="pa-p" x="146" y="130" width="200" height="122" rx="9" />
        <circle className="pa-b" cx="176" cy="160" r="12" />
        <path className="pa-tool" d="M166 206h76M166 224h48" />
      </g>
      <circle className="pa-d" cx="326" cy="74" r="36" />
      <circle className="pa-ln2 light" cx="326" cy="74" r="26" />
      <circle className="pa-p" cx="326" cy="74" r="9" />
    </>
  ),
  cartel: (
    <>
      <rect className="pa-d" width="400" height="300" />
      <rect className="pa-m" x="-46" y="46" width="130" height="208" />
      <rect className="pa-b" x="316" y="46" width="130" height="208" />
      <circle className="pa-d" cx="330" cy="150" r="40" />
      <rect className="pa-sh" x="126" y="30" width="160" height="250" />
      <rect className="pa-p" x="120" y="22" width="160" height="250" />
      <circle className="pa-b" cx="200" cy="108" r="56" />
      <path className="pa-d" d="M144 108a56 56 0 0 0 112 0z" />
      <path className="pa-l" d="M200 52v112a56 56 0 0 0 0-112z" opacity=".55" />
      <path className="pa-tool" d="M140 196h120M140 216h84" />
      <rect className="pa-b" x="140" y="240" width="40" height="12" />
    </>
  ),
  empaque: (
    <>
      <rect className="pa-m" width="400" height="300" />
      <ellipse className="pa-sh" cx="214" cy="256" rx="150" ry="16" />
      <path className="pa-b" d="M134 108l120 20v124l-120-20z" />
      <path className="pa-d" d="M254 128l62-26v118l-62 32z" />
      <path className="pa-l" d="M134 108l62-22 120 16-62 26z" />
      <path className="pa-p" d="M154 148l80 13v54l-80-13z" />
      <path className="pa-b" d="M194 164c14 4 18 16 12 30-14-4-18-16-12-30z" />
      <rect className="pa-p" x="52" y="196" width="56" height="60" />
      <ellipse className="pa-p" cx="80" cy="256" rx="28" ry="8" />
      <ellipse className="pa-d" cx="80" cy="196" rx="28" ry="8" />
      <rect className="pa-b" x="52" y="216" width="56" height="16" />
    </>
  ),
  app: (
    <>
      <rect className="pa-l" width="400" height="300" />
      <rect className="pa-p" x="36" y="92" width="86" height="64" rx="12" />
      <path className="pa-tool" d="M52 114h54M52 134h32" />
      <rect className="pa-b" x="278" y="150" width="88" height="72" rx="12" />
      <circle className="pa-p" cx="304" cy="176" r="10" />
      <path className="pa-ln" d="M294 202h56" />
      <rect className="pa-k" x="140" y="18" width="120" height="264" rx="22" />
      <rect className="pa-p" x="148" y="27" width="104" height="246" rx="15" />
      <path className="pa-ln3" d="M148 96h104M148 170h104M196 27v246" />
      <path className="pa-route" d="M166 208c14-40 50-20 40-60s22-48 28-70" />
      <circle className="pa-d" cx="166" cy="208" r="7" />
      <circle className="pa-b" cx="234" cy="74" r="11" />
      <circle className="pa-p" cx="234" cy="74" r="4" />
      <rect className="pa-b" x="158" y="228" width="84" height="34" rx="9" />
      <path className="pa-ln" d="M172 245h40" />
    </>
  ),
};

const Art = ({ id }) => (
  <svg className="pf-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{ART[id]}</svg>
);

// Tres perfiles de ejemplo, uno por tipo de cliente de page.audience.
const DISCIPLINES = [
  {
    id: "foto", name: "Fotografía",
    icon: <><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13.5" r="3.5" /></>,
    tagline: "Retrato, paisaje y la luz del desierto.",
    about: "Trabajo con luz natural y sin prisa. Hago retrato, paisaje y fotografía para marcas que quieren verse como son.",
    services: "Retrato, producto y cobertura de eventos.",
    projects: [
      { id: "dunas", slug: "dunas", title: "Dunas al amanecer", kind: "Paisaje", role: "Fotografía y edición", text: "Una serie sobre la primera hora de luz en el desierto: líneas limpias, sombras largas y casi ningún color de más." },
      { id: "retrato", slug: "retratos-de-oficio", title: "Retratos de oficio", kind: "Retrato", role: "Fotografía y dirección", text: "Personas retratadas en su lugar de trabajo, con una sola fuente de luz y el fondo que ya estaba ahí." },
      { id: "ciudad", slug: "ciudad-de-noche", title: "Ciudad de noche", kind: "Urbano", role: "Fotografía", text: "Recorridos a pie después del atardecer, cuando las ventanas encendidas dibujan otra ciudad." },
      { id: "mesa", slug: "mesa-de-domingo", title: "Mesa de domingo", kind: "Gastronomía", role: "Fotografía y estilismo", text: "Platos vistos desde arriba, como se ven en la mesa: sin trucos y con buena luz de ventana." },
    ],
  },
  {
    id: "arq", name: "Arquitectura",
    icon: <path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6" />,
    tagline: "Casas y espacios serenos, pensados para habitarse.",
    about: "Diseño casas y espacios de trabajo a partir del clima, la luz y la forma en que se van a habitar.",
    services: "Proyecto arquitectónico, remodelación e interiores.",
    projects: [
      { id: "casa", slug: "casa-del-patio", title: "Casa del patio", kind: "Vivienda", role: "Proyecto y supervisión", text: "Una casa de una planta que se abre hacia adentro: todas las habitaciones miran a un patio con sombra." },
      { id: "pabellon", slug: "pabellon-de-sombra", title: "Pabellón de sombra", kind: "Espacio público", role: "Proyecto", text: "Una galería de arcos que da sombra a mediodía y se convierte en punto de reunión por la tarde." },
      { id: "estudio", slug: "estudio-en-doble-altura", title: "Estudio en doble altura", kind: "Interiores", role: "Diseño de interiores", text: "Un espacio de trabajo con tapanco y una sola ventana grande que ordena todo lo demás." },
      { id: "planta", slug: "planta-baja", title: "Planta baja", kind: "Planos", role: "Dibujo y documentación", text: "Los planos también cuentan el proyecto: plantas, cortes y detalles presentados para leerse con calma." },
    ],
  },
  {
    id: "dis", name: "Diseño",
    icon: <><path d="m12 3 7 12-7 6-7-6z" /><path d="M12 3v11" /><circle cx="12" cy="15.5" r="1.5" /></>,
    tagline: "Identidades, carteles y empaques con carácter.",
    about: "Ayudo a proyectos y negocios a verse como lo que son: identidad, piezas impresas y diseño para pantallas.",
    services: "Identidad visual, editorial y diseño de interfaces.",
    projects: [
      { id: "identidad", slug: "identidad-de-cafeteria", title: "Identidad de cafetería", kind: "Identidad", role: "Marca y papelería", text: "Un símbolo sencillo que funciona igual en una tarjeta, en un vaso y en el letrero de la entrada." },
      { id: "cartel", slug: "cartel-de-festival", title: "Cartel de festival", kind: "Cartel", role: "Diseño e ilustración", text: "Una familia de carteles hecha con tres formas y dos tintas, pensada para verse desde la otra acera." },
      { id: "empaque", slug: "empaque-de-te", title: "Empaque de té", kind: "Empaque", role: "Diseño de empaque", text: "Caja y lata para una línea de té: color pleno, una hoja como marca y nada que estorbe." },
      { id: "app", slug: "app-de-rutas", title: "App de rutas", kind: "Interfaz", role: "Diseño de producto", text: "Pantallas para planear recorridos a pie: el mapa al centro y cada decisión a un toque." },
    ],
  },
];

// Todos dan contraste ≥4.5:1 con texto blanco (botones del mini sitio).
const BRANDS = [
  { name: "Terracota", color: "#C2410C" },
  { name: "Azul", color: "#1D4ED8" },
  { name: "Bosque", color: "#166534" },
  { name: "Vino", color: "#9F1239" },
];

const NAV = [
  { id: "inicio", label: "Proyectos" },
  { id: "sobre", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

const DEFAULT_NAME = "Tu Nombre";
const AUTOPLAY_MS = 4600;
const STATEMENT = "Tu trabajo habla por ti cuando se ve bien. En un sitio propio, con tu nombre. Y a un mensaje de distancia.".split(" ");

export default function PortfolioShowcase({ page, onQuote }) {
  const [discId, setDiscId] = useState("foto");
  const [view, setView] = useState("inicio");
  const [openId, setOpenId] = useState(null);
  const [layout, setLayout] = useState("grid");
  const [name, setName] = useState(DEFAULT_NAME);
  const [customTagline, setCustomTagline] = useState(null);
  const [brand, setBrand] = useState(BRANDS[0].color);
  const [dark, setDark] = useState(false);
  const [seen, setSeen] = useState({});
  const [requests, setRequests] = useState([]);
  const [sent, setSent] = useState(false);
  const [touched, setTouched] = useState(false);

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  // Mientras nadie interactúa, el portafolio cambia de disciplina solo.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setDiscId((current) => DISCIPLINES[(DISCIPLINES.findIndex((d) => d.id === current) + 1) % DISCIPLINES.length].id);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [touched]);

  const disc = DISCIPLINES.find((d) => d.id === discId);
  const projects = disc.projects;
  const openIndex = Math.max(0, projects.findIndex((p) => p.id === openId));
  const project = projects[openIndex];

  const touch = () => setTouched(true);
  const go = (id) => { touch(); setView(id); };
  // Solo cuentan como "vistos" los proyectos que el visitante abre.
  const open = (id) => {
    touch(); setOpenId(id); setView("proyecto");
    setSeen((s) => ({ ...s, [id]: true }));
  };
  const step = (delta) => open(projects[(openIndex + delta + projects.length) % projects.length].id);
  // Los proyectos son de cada disciplina: al cambiarla se vuelve a la galería.
  const pickDiscipline = (id) => {
    setDiscId(id);
    if (view === "proyecto") setView("inicio");
  };
  const submit = (e) => {
    e.preventDefault();
    const from = String(new FormData(e.currentTarget).get("nombre") || "").trim() || "Un visitante";
    setRequests((list) => [{ from }, ...list]);
    setSent(true);
  };

  const shownName = name.trim() || DEFAULT_NAME;
  const initials = shownName.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const domain = toDomain(shownName);
  const tagline = customTagline ?? disc.tagline;
  const shownTagline = tagline.trim() || disc.tagline;
  const brandName = BRANDS.find((b) => b.color === brand).name;
  const seenCount = projects.filter((p) => seen[p.id]).length;
  const lastRequest = requests[0];

  const path = view === "proyecto" ? `proyectos/${project.slug}` : view === "sobre" ? "sobre-mi" : view === "contacto" ? "contacto" : "";
  const seoTitle = view === "proyecto" ? `${project.title} | ${shownName}`
    : view === "sobre" ? `Sobre mí | ${shownName}`
    : view === "contacto" ? `Contacto | ${shownName}`
    : `${shownName} · ${disc.name}`;
  const seoText = view === "proyecto" ? project.text : view === "sobre" ? disc.about : shownTagline;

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
          <div className={`cs-browser${dark ? " dark" : ""}`} style={{ maxWidth: "1080px", "--brand": brand }}>
            <div className="cs-bar">
              <span className="cs-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="cs-url"><Icon size={11}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>{domain}/{path}</span>
            </div>

            <div className="pf">
              <div className="pf-nav">
                <span className="pf-name"><i aria-hidden="true"></i><Editable value={name} onChange={setName} label="Tu nombre" /></span>
                <div className="pf-links">
                  {NAV.map((n) => {
                    const on = view === n.id || (n.id === "inicio" && view === "proyecto");
                    return <button key={n.id} type="button" className={on ? "on" : ""} aria-current={on ? "page" : undefined} onClick={() => go(n.id)}>{n.label}</button>;
                  })}
                </div>
              </div>

              <div className="pf-page" key={`${view}-${discId}`}>
                {view === "inicio" && (
                  <div className="pf-home">
                    <div className="pf-intro">
                      <span className="pf-role">{disc.name} · Portafolio</span>
                      <Editable as="h3" value={tagline} onChange={setCustomTagline} label="Frase de presentación" />
                      <p>Una selección de proyectos de {shownName}. Abre cualquiera para verlo completo.</p>
                      <div className="pf-actions">
                        <button type="button" className="ms-btn" onClick={() => go("contacto")}>Contáctame</button>
                        <button type="button" className="ms-link" onClick={() => go("sobre")}>Sobre mí →</button>
                      </div>
                    </div>

                    {layout === "grid" ? (
                      <ul className="pf-grid">
                        {projects.map((p) => (
                          <li key={p.id}>
                            <button type="button" className="pf-card" onClick={() => open(p.id)}>
                              <span className="pf-shot"><Art id={p.id} /></span>
                              <span className="pf-cap"><b>{p.title}</b><span>{p.kind}</span></span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul className="pf-list">
                        {projects.map((p, i) => (
                          <li key={p.id}>
                            <button type="button" className="pf-row" onClick={() => open(p.id)}>
                              <i>0{i + 1}</i>
                              <span className="pf-row-copy"><b>{p.title}</b><span>{p.kind}</span></span>
                              <span className="pf-shot"><Art id={p.id} /></span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {view === "proyecto" && (
                  <div className="pf-project">
                    <div className="pf-top">
                      <button type="button" className="ms-link pf-back" onClick={() => go("inicio")}>← Todos los proyectos</button>
                      <div className="pf-step">
                        <span>{openIndex + 1} / {projects.length}</span>
                        <button type="button" className="pf-arrow" aria-label="Proyecto anterior" onClick={() => step(-1)}><Icon><path d="m14 6-6 6 6 6" /></Icon></button>
                        <button type="button" className="pf-arrow" aria-label="Proyecto siguiente" onClick={() => step(1)}><Icon><path d="m10 6 6 6-6 6" /></Icon></button>
                      </div>
                    </div>
                    <div className="pf-detail" key={project.id}>
                      <div className="pf-shot big"><Art id={project.id} /></div>
                      <div className="pf-info">
                        <span className="ms-pill">{project.kind}</span>
                        <h3>{project.title}</h3>
                        <p>{project.text}</p>
                        <dl className="pf-meta">
                          <div><dt>Rol</dt><dd>{project.role}</dd></div>
                          <div><dt>Autor</dt><dd>{shownName}</dd></div>
                        </dl>
                        <button type="button" className="ms-btn" onClick={() => go("contacto")}>Quiero algo así</button>
                      </div>
                    </div>
                  </div>
                )}

                {view === "sobre" && (
                  <div className="pf-about">
                    <div className="pf-shot portrait"><Art id="retrato" /></div>
                    <div className="pf-info">
                      <span className="ms-pill">Sobre mí</span>
                      <h3>Hola, soy {shownName}.</h3>
                      <p>{disc.about}</p>
                      <ul className="pf-facts">
                        <li><b>Formación</b><span>Dónde estudiaste y qué te formó.</span></li>
                        <li><b>Experiencia</b><span>Los encargos y colaboraciones que quieres destacar.</span></li>
                        <li><b>Servicios</b><span>{disc.services}</span></li>
                      </ul>
                    </div>
                  </div>
                )}

                {view === "contacto" && (
                  <div className="pf-contact">
                    <div className="pf-info">
                      <span className="ms-pill">Contacto</span>
                      <h3>Cuéntame de tu proyecto.</h3>
                      <p>Escríbeme qué necesitas y para cuándo. Este formulario funciona dentro de la demo: envíalo y mira qué pasa más abajo.</p>
                    </div>
                    {sent ? (
                      <div className="pf-sent" role="status">
                        <Icon size={24}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icon>
                        <b>Mensaje enviado.</b>
                        <p>Así recibes las solicitudes de quien ve tu trabajo.</p>
                        <button type="button" className="ms-link" onClick={() => setSent(false)}>Enviar otro →</button>
                      </div>
                    ) : (
                      <form className="pf-form" onSubmit={submit}>
                        <label>Tu nombre<input type="text" name="nombre" autoComplete="off" maxLength={40} /></label>
                        <label>Tu correo<input type="text" name="correo" inputMode="email" autoComplete="off" maxLength={60} /></label>
                        <label>Mensaje<textarea name="mensaje" rows={3} maxLength={240}></textarea></label>
                        <button type="submit" className="ms-btn">Enviar mensaje</button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar el portafolio de ejemplo">
            <div className="cs-group">
              {DISCIPLINES.map((d) => (
                <button key={d.id} type="button" className={`cs-opt${discId === d.id ? " on" : ""}`} aria-label={`Portafolio de ${d.name.toLowerCase()}`} aria-pressed={discId === d.id} onClick={() => pickDiscipline(d.id)}>
                  <Icon>{d.icon}</Icon>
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
              <button type="button" className={`cs-opt${layout === "grid" ? " on" : ""}`} aria-label="Galería en cuadrícula" aria-pressed={layout === "grid"} onClick={() => { setLayout("grid"); setView("inicio"); }}>
                <Icon><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></Icon>
              </button>
              <button type="button" className={`cs-opt${layout === "list" ? " on" : ""}`} aria-label="Galería en lista" aria-pressed={layout === "list"} onClick={() => { setLayout("list"); setView("inicio"); }}>
                <Icon><path d="M4 6h16M4 12h16M4 18h16" /></Icon>
              </button>
            </div>
            <div className="cs-group">
              <button type="button" className={`cs-opt${!dark ? " on" : ""}`} aria-label="Tema claro" aria-pressed={!dark} onClick={() => setDark(false)}>
                <Icon><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Icon>
              </button>
              <button type="button" className={`cs-opt${dark ? " on" : ""}`} aria-label="Tema oscuro" aria-pressed={dark} onClick={() => setDark(true)}>
                <Icon><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></Icon>
              </button>
            </div>
          </div>
          <p className="cs-caption">Es un portafolio de ejemplo y funciona: abre un proyecto, cambia de disciplina y haz clic en el nombre para escribir el tuyo.</p>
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
            <h2>Todo para que tu trabajo se vea y te escriban.</h2>
            <p>Estas piezas siguen conectadas al portafolio de arriba: lo que hagas allá se refleja aquí.</p>
          </div>

          <div className="cs-bento" style={{ "--brand": brand }}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Que te encuentren por tu nombre.</h3>
                <p>El sitio sale optimizado para aparecer en Google, con título y descripción propios en cada página.</p>
              </div>
              <div className="cs-serp" aria-hidden="true">
                <div className="cs-search"><Icon size={15}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>{shownName.toLowerCase()} {disc.name.toLowerCase()}</div>
                <div className="cs-result">
                  <span><i></i>{domain}{path && ` › ${path.replace("/", " › ")}`}</span>
                  <b>{seoTitle}</b>
                  <p className="pf-snippet">{seoText}</p>
                </div>
              </div>
            </article>

            <article className="cs-tile">
              <div className="pf-thumbs" aria-hidden="true">
                {projects.map((p) => (
                  <div key={p.id} className={seen[p.id] ? "on" : ""}><Art id={p.id} /><Icon size={12}><path d="m5 12 5 5 9-10" /></Icon></div>
                ))}
              </div>
              <h3>Cada proyecto, con su espacio.</h3>
              <p>{seenCount === 0 ? "Galería con imágenes y descripción. Abre un proyecto arriba y se marca aquí."
                : seenCount === projects.length ? `Abriste los ${projects.length} proyectos de esta galería. Cada uno con sus imágenes y su descripción.`
                : `Abriste ${seenCount} de ${projects.length} proyectos en esta demo. Cada uno con sus imágenes y su descripción.`}</p>
            </article>

            <article className="cs-tile">
              <div className="pf-me" aria-hidden="true">
                <i>{initials}</i>
                <div><b>{shownName}</b><span>{disc.name}</span></div>
                <p>{shownTagline}</p>
              </div>
              <h3>Cuenta quién eres.</h3>
              <p>Una sección sobre ti y tu trayectoria, con tus palabras.</p>
            </article>

            <article className="cs-tile">
              <div className="cs-inbox" aria-hidden="true">
                <b key={requests.length}>{requests.length}</b>
                <div className={lastRequest ? "on" : ""}><i></i><span>{lastRequest ? `Solicitud de ${lastRequest.from}` : "Nueva solicitud"}<small>Formulario de contacto</small></span></div>
              </div>
              <h3>Que te escriban es fácil.</h3>
              <p>{requests.length === 0 ? "Envía el formulario de Contacto del portafolio y mira llegar la primera solicitud."
                : `${requests.length} ${requests.length === 1 ? "solicitud enviada" : "solicitudes enviadas"} por ti en esta demo. El formulario va protegido contra spam.`}</p>
            </article>

            <article className="cs-tile">
              <div className="pf-devs" aria-hidden="true">
                <div className="d1"><Art id={project.id} /><b></b><b></b></div>
                <div className="d2"><Art id={project.id} /><b></b><b></b></div>
                <div className="d3"><Art id={project.id} /><b></b></div>
              </div>
              <h3>Se ve bien en cada pantalla.</h3>
              <p>Adaptado a celulares, tablets y computadoras.</p>
            </article>

            <article className="cs-tile half">
              <div className="cs-lock" aria-hidden="true"><Icon size={16}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>https://{domain}</div>
              <h3>Tu propio dominio.</h3>
              <p>Una dirección con tu nombre y certificado SSL, lista para tu currículum, tus redes y tus propuestas.</p>
            </article>

            <article className="cs-tile half">
              <ul className="pf-style" aria-hidden="true">
                <li><i></i>{brandName}</li>
                <li>{disc.name}</li>
                <li>{layout === "grid" ? "Cuadrícula" : "Lista"}</li>
                <li>{dark ? "Tema oscuro" : "Tema claro"}</li>
              </ul>
              <h3>Con tu estilo.</h3>
              <p>Diseño 100% personalizado: color, galería y tono se deciden contigo, como acabas de hacer arriba.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
