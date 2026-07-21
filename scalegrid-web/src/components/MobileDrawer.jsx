import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import logoImg from "../assets/images/logo.png";

const ITEMS = [
  { to: "/", key: "nav_home" },
  { to: "/servicios", key: "nav_svc" },
  { to: "/portafolio", key: "nav_work" },
  { to: "/sobre-mi", key: "nav_about" },
  { to: "/blog", key: "nav_blog" },
  { to: "/contacto", key: "nav_contact" },
];

export default function MobileDrawer({ open, onClose }) {
  const { T, lang, setLang } = useLang();

  return (
    <div className={`drawer${open ? " open" : ""}`} id="drawer">
      <div className="dtop">
        <Link className="brand" to="/" onClick={onClose}>
          <img src={logoImg} alt="ScaleGrid Tech" />
          <b>Scale<i>Grid</i> Tech</b>
        </Link>
        <button className="dclose" onClick={onClose} aria-label="Cerrar">✕</button>
      </div>
      {ITEMS.map((item, i) => (
        <Link key={item.to} to={item.to} onClick={onClose}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <span>{T(item.key)}</span>
        </Link>
      ))}
      <div className="lang dlang" role="group" aria-label="Language" style={{ marginTop: 24, alignSelf: "flex-start" }}>
        <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
        <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
      </div>
      <Link to="/contacto" className="btn btn-primary dbtn" onClick={onClose}>{T("nav_cta")}</Link>
    </div>
  );
}
