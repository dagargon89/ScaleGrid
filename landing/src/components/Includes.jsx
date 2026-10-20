import SectionHead from "./SectionHead";
import CapGrid from "./CapGrid";

const ITEMS = [
  {
    k: "inc_01", title: "Carga rápida",
    text: "Imágenes y código optimizados, con meta de 90+ en Google PageSpeed. Un sitio lento pierde visitas.",
    icon: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  },
  {
    k: "inc_02", title: "Hecho para celular",
    text: "Diseñado desde el inicio para verse y funcionar bien en celular, tablet y escritorio.",
    icon: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></>,
  },
  {
    k: "inc_03", title: "SEO base listo",
    text: "Metadatos, mapa del sitio y alta en Google Search Console para que te encuentren desde el primer día.",
    icon: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></>,
  },
  {
    k: "inc_04", title: "SSL y seguridad",
    text: "Certificado HTTPS y formularios protegidos contra spam, para ti y para tus visitantes.",
    icon: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  },
  {
    k: "inc_05", title: "Tuyo al 100%",
    text: "El código, el dominio, los accesos y la documentación son tuyos. Sin ataduras ni cajas negras.",
    icon: <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4" />,
  },
  {
    k: "inc_06", title: "Analítica configurada",
    text: "Mide cuántas personas visitan tu sitio y cuántas te contactan, desde el lanzamiento.",
    icon: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></>,
  },
];

export default function Includes() {
  return (
    <section className="sec" id="incluye">
      <div className="wrap sec-inner">
        <SectionHead idx="04" title="Ingeniería, no plantillas." sub="Todo sitio que entregamos cumple estos estándares, sin importar el plan que elijas." />
        <CapGrid items={ITEMS} />
      </div>
    </section>
  );
}
