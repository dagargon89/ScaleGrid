import SectionHead from "./SectionHead";

const PLANS = [
  {
    featured: true, badge: "Servicio principal", title: "Sitio Corporativo", priceLabel: "inversión", price: "A cotizar",
    desc: "Proyecto llave en mano para empresas e instituciones que necesitan un sitio completo.",
    bullets: ["Diseño y programación 100% personalizados", "Panel para que edites tu contenido", "Optimizado para Google y para celulares", "Acompañamiento y soporte después del lanzamiento"],
    cta: "Cotizar proyecto", service: "Sitio corporativo",
  },
  {
    badge: "Arranque rápido", title: "Landing Page", priceLabel: "inversión", price: "A cotizar",
    desc: "Una página enfocada en convertir visitas en clientes, lista en poco tiempo.",
    bullets: ["Diseño enfocado en tu objetivo", "Formulario de contacto y botón de WhatsApp", "Optimizada para cargar rápido", "Publicada en tu propio dominio"],
    cta: "Cotizar landing", service: "Landing page",
  },
  {
    badge: "Continuidad", title: "Hosting & Mantenimiento", priceLabel: "plan", price: "Mensual",
    desc: "Tu sitio siempre en línea, seguro y actualizado, sin que tengas que preocuparte.",
    bullets: ["Hosting administrado, dominio y certificado SSL", "Actualizaciones y respaldos periódicos", "Monitoreo para que tu sitio no se caiga", "Horas de soporte para cambios y mejoras"],
    cta: "Contáctanos", service: "Hosting y mantenimiento",
  },
];

export default function Plans({ onSelectService }) {
  return (
    <section className="sec" id="planes">
      <div className="wrap sec-inner">
        <SectionHead idx="03" title="Planes" sub="Cotización a la medida según el alcance de tu proyecto." />
        <div className="model-grid">
          {PLANS.map((p) => (
            <div className={`model${p.featured ? " feat" : ""} reveal`} key={p.title}>
              <span className="badge">{p.badge}</span>
              <h3>{p.title}</h3>
              <div className="price"><span>{p.priceLabel}</span> <b>{p.price}</b></div>
              <p className="desc">{p.desc}</p>
              <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <a
                href="#contacto"
                className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} mbtn`}
                onClick={() => onSelectService(p.service)}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
