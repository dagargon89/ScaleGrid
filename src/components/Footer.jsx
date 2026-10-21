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
            <p className="fdesc">// estudio de desarrollo web. sitios listos para crecer sin fricciones.</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <h4>servicios</h4>
              <a href="/sitios-web-corporativos/">sitios_corporativos</a>
              <a href="/landing-pages/">landing_pages</a>
              <a href="/tiendas-en-linea/">tiendas_en_linea</a>
              <a href="/sitios-para-negocios-locales/">negocios_locales</a>
              <a href="/hosting-y-mantenimiento/">hosting_mantenimiento</a>
            </div>
            <div className="foot-col">
              <h4>estudio</h4>
              <a href="/#proceso">proceso</a>
              <a href="/#planes">planes</a>
              <a href="/#incluye">incluye</a>
              <a href="/#faq">faq</a>
            </div>
            <div className="foot-col">
              <h4>contacto</h4>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a href="#contacto">enviar_solicitud ↗</a>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span suppressHydrationWarning>© {new Date().getFullYear()} ScaleGrid Tech Studio — Confidencial</span>
          <span>// Deep Slate &amp; Emerald · Modular Pipeline Dragon</span>
        </div>
      </div>
    </footer>
  );
}
