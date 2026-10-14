import { NavLink, Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import logoImg from "../assets/images/logo.png";

const NAV = [
  { to: "/servicios", key: "nav_svc" },
  { to: "/portafolio", key: "nav_work" },
  { to: "/sobre-mi", key: "nav_about" },
  { to: "/blog", key: "nav_blog" },
];

export default function Header({ onOpenDrawer }) {
  const { T, lang, setLang } = useLang();
  const linkClass = ({ isActive }) => (isActive ? "active" : undefined);

  return (
    <header id="top">
      <div className="wrap nav">
        <Link className="brand" to="/">
          <img src={logoImg} alt="ScaleGrid Tech" />
          <b>Scale<i>Grid</i> Tech</b>
        </Link>
        <nav className="navlinks">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {T(item.key)}
            </NavLink>
          ))}
        </nav>
        <div className="nav-right">
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")} aria-pressed={lang === "es"}>ES</button>
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
          </div>
          <Link to="/contacto" className="btn btn-primary">{T("nav_cta")}</Link>
          <button className="menu-toggle" onClick={onOpenDrawer} aria-label="Menú">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
