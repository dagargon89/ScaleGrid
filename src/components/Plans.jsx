import SectionHead from "./SectionHead";

const PLANS = [
  {
    featured: true, badge: "Más solicitado", title: "Sitio Corporativo", priceLabel: "desde", price: "$25,000 MXN",
    desc: "Proyecto llave en mano para empresas e instituciones que necesitan un sitio completo.",
    bullets: ["Hasta 5 páginas principales personalizadas", "Panel para editar tu contenido sin programar", "Optimizado para Google y opción bilingüe ES / EN", "Factura CFDI y entrega total del código"],
    cta: "Configurar mi sitio →", slug: "sitios-web-corporativos", service: "Sitio corporativo",
  },
  {
    badge: "Arranque rápido", title: "Landing Page", priceLabel: "desde", price: "$8,000 MXN",
    desc: "Una página enfocada en convertir visitas en clientes y mensajes de WhatsApp.",
    bullets: ["Hasta 5 bloques enfocados en tu objetivo", "Formulario a correo y botón de WhatsApp", "SSL, analítica base y carga rápida en celular", "Publicada en tu propio dominio"],
    cta: "Cotizar landing →", slug: "landing-pages", service: "Landing page",
  },
  {
    badge: "Continuidad", title: "Hosting & Mantenimiento", priceLabel: "desde", price: "$1,500 / mes",
    desc: "Tu sitio siempre en línea, seguro y respaldado, sin preocuparte por lo técnico.",
    bullets: ["Hosting administrado y certificado SSL", "Respaldos semanales y monitoreo continuo", "Actualizaciones de seguridad incluidas", "1 hora mensual de soporte para cambios"],
    cta: "Configurar plan →", slug: "hosting-y-mantenimiento", service: "Hosting y mantenimiento",
  },
];

const REFERENCE_ROWS = [
  { name: "Landing Page", scope: "1 vista larga (hasta 5 bloques), formulario, WhatsApp y analítica", price: "Desde $8,000 MXN", slug: "landing-pages", service: "Landing page" },
  { name: "Portafolio o sitio personal", scope: "Hasta 3 vistas, galería de proyectos, trayectoria y contacto", price: "Desde $10,000 MXN", slug: "portafolios-y-sitios-personales", service: "Portafolio o sitio personal" },
  { name: "Micrositio o evento", scope: "Cuenta regresiva, ponentes, agenda y registro de asistentes", price: "Desde $15,000 MXN", slug: "micrositios-y-eventos", service: "Micrositio o evento" },
  { name: "Blog o sitio editorial", scope: "Portada, categorías, vista de lectura SEO y panel CMS", price: "Desde $18,000 MXN", slug: "blogs-y-sitios-de-contenido", service: "Blog o sitio de contenido" },
  { name: "Sitio web corporativo", scope: "Hasta 5 páginas a medida, panel admin y SEO técnico", price: "Desde $25,000 MXN", slug: "sitios-web-corporativos", service: "Sitio corporativo" },
  { name: "Hosting y mantenimiento", scope: "Servidor, SSL, monitoreo, respaldos y 1 h de soporte/mes", price: "Desde $1,500 / mes", slug: "hosting-y-mantenimiento", service: "Hosting y mantenimiento" },
];

export default function Plans({ onSelectService }) {
  return (
    <section className="sec" id="planes">
      <div className="wrap sec-inner">
        <SectionHead idx="03" title="Precios de referencia" sub="Sin letras chiquitas: conoce desde cuánto inicia cada tipo de sitio (MXN + IVA) y ajusta el alcance exacto en el cotizador guiado." />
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

        <div className="ref-table-wrap reveal">
          <div className="ref-table-head">
            <h3>Comparativa rápida de los 6 servicios</h3>
            <p>Todos incluyen factura fiscal (CFDI) en México, entrega de accesos al 100% y diseño adaptado a celulares.</p>
          </div>
          <div className="ref-table-scroll">
            <table className="ref-table">
              <thead>
                <tr>
                  <th>Servicio</th>
                  <th>Qué incluye el precio base</th>
                  <th>Desde (MXN + IVA)</th>
                  <th aria-label="Acción"></th>
                </tr>
              </thead>
              <tbody>
                {REFERENCE_ROWS.map((row) => (
                  <tr key={row.slug}>
                    <td><b>{row.name}</b></td>
                    <td>{row.scope}</td>
                    <td className="ref-price">{row.price}</td>
                    <td className="ref-act">
                      <a
                        href={`/cotizador/?servicio=${row.slug}`}
                        onClick={() => onSelectService?.(row.service)}
                      >
                        Cotizar →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
