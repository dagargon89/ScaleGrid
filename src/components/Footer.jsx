import logo from "../assets/images/logo.png";
import { CONTACT_EMAIL } from "../config";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand">
              <img src={logo} style={{ width: "32px" }} alt="" />
              <b>Scale<i style={{ color: "var(--mint)", fontStyle: "normal" }}>Grid</i> Tech</b>
            </div>
            <p className="fdesc">Estudio de desarrollo web. Sitios listos para crecer sin fricciones.</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <h4>Servicios</h4>
              <a href="/sitios-web-corporativos/">Sitios corporativos</a>
              <a href="/landing-pages/">Landing pages</a>
              <a href="/tiendas-en-linea/">Tiendas en línea</a>
              <a href="/sitios-para-negocios-locales/">Negocios locales</a>
              <a href="/portafolios-y-sitios-personales/">Portafolios</a>
              <a href="/micrositios-y-eventos/">Micrositios y eventos</a>
              <a href="/blogs-y-sitios-de-contenido/">Blogs</a>
              <a href="/hosting-y-mantenimiento/">Hosting y mantenimiento</a>
            </div>
            <div className="foot-col">
              <h4>Estudio</h4>
              <a href="/#proceso">Proceso</a>
              <a href="/#planes">Planes</a>
              <a href="/#incluye">Qué incluye</a>
              <a href="/#faq">Preguntas frecuentes</a>
            </div>
            <div className="foot-col">
              <h4>Contacto</h4>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a href="#contacto">Enviar solicitud</a>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span suppressHydrationWarning>© {new Date().getFullYear()} ScaleGrid Tech</span>
        </div>
      </div>
    </footer>
  );
}
