import SectionHead from "./SectionHead";
import CapGrid from "./CapGrid";
import { getServicePage } from "../content/services";

const MAIN = [
  {
    variant: "primary", num: "01. Corporativo", tag: "Desde $25,000 MXN", href: "/sitios-web-corporativos/",
    title: "Sitios Web Corporativos e Institucionales",
    text: "Sitios a la medida para empresas e instituciones que buscan presencia profesional, rápida y fácil de actualizar.",
    bullets: ["Diseño 100% personalizado sin plantillas", "Panel para editar textos, fotos y noticias", "Optimizado para Google y opción bilingüe (ES / EN)", "Adaptado a celulares, tablets y computadoras"],
  },
  {
    variant: "secondary", num: "02. Alta conversión", tag: "Desde $8,000 MXN", href: "/landing-pages/",
    title: "Landing Pages",
    text: "Páginas enfocadas en convertir visitas de anuncios o búsquedas en mensajes de WhatsApp y contactos reales.",
    bullets: ["Estructura orientada a captar clientes", "Formulario de contacto y botón de WhatsApp", "Carga rápida en cualquier dispositivo", "Publicada en tu propio dominio con SSL"],
  },
];

const CAPS = [
  {
    slug: "tiendas-en-linea", k: "03. Comercio", title: "Tiendas en línea", href: "/tiendas-en-linea/",
    text: "Catálogo, carrito y pagos en línea para que vendas tus productos las 24 horas.",
    icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" /></>,
  },
  {
    slug: "sitios-para-negocios-locales", k: "04. Local", title: "Negocios locales", href: "/sitios-para-negocios-locales/",
    text: "Sitios para restaurantes, clínicas y despachos con servicios, horarios, ubicación y contacto directo.",
    icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
  },
  {
    k: "03. Marca personal", title: "Portafolios y sitios personales", href: "/portafolios-y-sitios-personales/",
    price: "Desde $10,000 MXN + IVA",
    text: "Tu trabajo y tu experiencia presentados de forma profesional, ideal para despachos, arquitectos y creativos.",
    icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  },
  {
    k: "04. Eventos", title: "Micrositios y eventos", href: "/micrositios-y-eventos/",
    price: "Desde $15,000 MXN + IVA",
    text: "Páginas para congresos, cursos y webinars con registro, agenda y cuenta regresiva.",
    icon: <><rect x="3" y="4" width="18" height="18" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  },
  {
    k: "05. Editorial", title: "Blogs y sitios de contenido", href: "/blogs-y-sitios-de-contenido/",
    price: "Desde $18,000 MXN + IVA",
    text: "Publica artículos de forma sencilla y atrae visitas desde Google con contenido útil.",
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8" /></>,
  },
  {
    k: "06. Continuidad", title: "Hosting y mantenimiento", href: "/hosting-y-mantenimiento/",
    price: "Desde $1,500 MXN/mes + IVA",
    text: "Nos encargamos del servidor, certificado SSL, respaldos semanales y soporte mensual.",
    icon: <><rect x="2" y="2" width="20" height="8" /><rect x="2" y="14" width="20" height="8" /><path d="M6 6h.01M6 18h.01" /></>,
  },
];

export default function Services() {
  // Las tarjetas de servicios desactivados no se muestran. Con 4 se acomodan en 2×2.
  const caps = CAPS.filter((c) => !c.slug || getServicePage(c.slug));
  return (
    <section className={`sec${caps.length === 4 ? " aud-4" : ""}`} id="servicios">
      <div className="wrap sec-inner">
        <SectionHead idx="01" title="Servicios" sub="Precios base transparentes en MXN + IVA y factura CFDI para que elijas con total claridad." />
        <div className="svc-grid">
          {MAIN.map((s) => (
            <div className={`svc ${s.variant} reveal`} key={s.num}>
              <div className="top"><span className="num">{s.num}</span><span className="tag">{s.tag}</span></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {s.href && <a className="more" href={s.href}>Ver detalles →</a>}
            </div>
          ))}
        </div>
        <CapGrid items={caps} />
      </div>
    </section>
  );
}
