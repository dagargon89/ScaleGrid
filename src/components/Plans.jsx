import SectionHead from "./SectionHead";

const PLANS = [
  {
    featured: true, badge: "Servicio principal", title: "Sitio Corporativo", priceLabel: "desde", price: "$25,000 MXN",
    desc: "Proyecto llave en mano para empresas e instituciones que necesitan un sitio completo.",
    bullets: ["Diseño y programación 100% personalizados", "Panel para que edites tu contenido", "Optimizado para Google y para celulares", "Acompañamiento y soporte después del lanzamiento"],
    cta: "Armar cotización 3D →", slug: "sitios-web-corporativos", service: "Sitio corporativo",
  },
  {
    badge: "Arranque rápido", title: "Landing Page", priceLabel: "desde", price: "$8,000 MXN",
    desc: "Una página enfocada en convertir visitas en clientes, lista en poco tiempo.",
    bullets: ["Diseño enfocado en tu objetivo", "Formulario de contacto y botón de WhatsApp", "Optimizada para cargar rápido", "Publicada en tu propio dominio"],
    cta: "Cotizar landing en 3D →", slug: "landing-pages", service: "Landing page",
  },
  {
    badge: "Continuidad", title: "Hosting & Mantenimiento", priceLabel: "desde", price: "$1,500 / mes",
    desc: "Tu sitio siempre en línea, seguro y actualizado, sin que tengas que preocuparte.",
    bullets: ["Hosting administrado, dominio y certificado SSL", "Actualizaciones y respaldos periódicos", "Monitoreo para que tu sitio no se caiga", "Horas de soporte para cambios y mejoras"],
    cta: "Configurar plan →", slug: "hosting-y-mantenimiento", service: "Hosting y mantenimiento",
  },
];

export default function Plans({ onSelectService }) {
  return (
    <section className="sec" id="planes">
      <div className="wrap sec-inner">
        <SectionHead idx="03" title="Planes" sub="Arma el alcance exacto de tu sitio en nuestro cotizador interactivo 3D (precios + IVA)." />
        <div className="model-grid">
          {PLANS.map((p) => (
            <div className={`model${p.featured ? " feat" : ""} reveal`} key={p.title}>
              <span className="badge">{p.badge}</span>
              <h3>{p.title}</h3>
              <div className="price"><span>{p.priceLabel}</span> <b>{p.price}</b></div>
              <p className="desc">{p.desc}</p>
              <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <a
                href={`/cotizador/?servicio=${p.slug}`}
                className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} mbtn`}
                onClick={() => onSelectService?.(p.service)}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
        <p className="reveal" style={{ textAlign: "center", marginTop: "28px", color: "var(--muted)", fontSize: "15px" }}>
          ¿Buscas un <strong>Portafolio</strong>, <strong>Micrositio para evento</strong> o <strong>Blog editorial</strong>?{" "}
          <a href="/cotizador/" style={{ color: "var(--mint)", textDecoration: "underline", fontFamily: "var(--mono)", fontSize: "13.5px" }}>
            Abrir el cotizador interactivo completo →
          </a>
        </p>
      </div>
    </section>
  );
}
