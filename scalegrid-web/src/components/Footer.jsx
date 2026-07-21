import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import logoImg from "../assets/images/logo.png";

export default function Footer() {
  const { T } = useLang();
  const year = 2026;

  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand">
              <img src={logoImg} style={{ width: "32px" }} alt="" />
              <b>Scale<i style={{ color: "var(--mint)", fontStyle: "normal" }}>Grid</i> Tech</b>
            </div>
            <p className="fdesc">{T("foot_desc")}</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <h4>{T("foot_c1")}</h4>
              <Link to="/servicios">{T("foot_l1")}</Link>
              <Link to="/servicios">{T("foot_l2")}</Link>
              <Link to="/servicios">{T("foot_l3")}</Link>
              <Link to="/#stack">{T("foot_l7")}</Link>
            </div>
            <div className="foot-col">
              <h4>{T("foot_c2")}</h4>
              <Link to="/portafolio">{T("foot_l4")}</Link>
              <Link to="/sobre-mi">{T("foot_l5")}</Link>
              <Link to="/blog">{T("nav_blog")}</Link>
              <Link to="/#faq">{T("foot_l8")}</Link>
            </div>
            <div className="foot-col">
              <h4>{T("foot_c3")}</h4>
              <a href="mailto:hola@scalegrid.studio">hola@scalegrid.studio</a>
              <Link to="/contacto">+52 (55) 0000 0000</Link>
              <Link to="/contacto">linkedin ↗</Link>
            </div>
            <div className="foot-col">
              <h4>{T("foot_legal")}</h4>
              <Link to="/aviso-privacidad">{T("foot_privacy")}</Link>
              <Link to="/terminos">{T("foot_terms")}</Link>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {year} ScaleGrid Tech Studio — Confidencial</span>
          <span>// Deep Slate &amp; Emerald · Modular Pipeline Dragon</span>
        </div>
      </div>
    </footer>
  );
}
