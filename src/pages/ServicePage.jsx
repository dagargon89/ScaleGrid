import SectionHead from "../components/SectionHead";
import CapGrid from "../components/CapGrid";
import Process from "../components/Process";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import { SERVICE_PAGES } from "../content/services";
import { SHOWCASES } from "../components/demos";

const PERSON_ICON = <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>;

// Plantilla única de las landings por servicio; el texto vive en content/services.js.
export default function ServicePage({ page, service, onServiceChange }) {
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug);
  const extras = SHOWCASES[page.slug] ?? {};
  const { Showcase } = extras;
  // Las secciones se numeran solas.
  let n = 0;
  const idx = () => String(++n).padStart(2, "0");

  return (
    <>
      {Showcase ? (
        <Showcase page={page} onQuote={() => onServiceChange(page.formService)} />
      ) : (
        <section className="hero svc-hero" id="hero">
          <div className="grid"></div>
          <div className="glow"></div>
          <div className="wrap">
            <div className="svc-hero-inner">
              <div className="tagline">{page.name} · Desarrollo web a la medida</div>
              <h1>{page.h1}</h1>
              <p className="lead">{page.lead}</p>
              <div className="hero-cta">
                <a href={`/cotizador/?servicio=${page.slug}`} className="btn btn-primary">Calcular precio en 2 min →</a>
                <a href="#contacto" className="btn btn-ghost" onClick={() => onServiceChange(page.formService)}>Contacto directo</a>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={`sec${page.audience.length === 4 ? " aud-4" : ""}`} id="para-quien">
        <div className="wrap sec-inner">
          <SectionHead idx={idx()} title="¿Para quién es?" sub="Pensado para negocios como el tuyo." />
          <CapGrid items={page.audience.map((a, i) => ({ ...a, icon: extras.audienceIcons?.[i] ?? PERSON_ICON }))} />
        </div>
      </section>

      <section className="sec" id="incluye">
        <div className="wrap sec-inner">
          <SectionHead idx={idx()} title="Qué incluye" sub="Lo que recibes con este servicio." />
          <ul className="svc-includes reveal">
            {page.includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="reveal" style={{ marginTop: "32px", display: "flex", justifyContent: "center" }}>
            <a href={`/cotizador/?servicio=${page.slug}`} className="btn btn-primary">
              Cotizar {page.name.toLowerCase()} en línea →
            </a>
          </div>
        </div>
      </section>

      <Process idx={idx()} />

      <Faq idx={idx()} sub={`Dudas comunes sobre ${page.name.toLowerCase()}.`} questions={page.faq} />

      <section className="sec" id="otros-servicios">
        <div className="wrap sec-inner">
          <SectionHead idx={idx()} title="Otros servicios" sub="Todo lo que tu negocio necesita en internet." />
          <div className="svc-others">
            {others.map((p) => (
              <a className="svc-other reveal" href={`/${p.slug}/`} key={p.slug}>
                <span className="k">{p.num}</span>
                <h3>{p.name}</h3>
                <p>{p.cardText}</p>
                <span className="more">Ver más →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Contact service={service} onServiceChange={onServiceChange} />
    </>
  );
}
