import { NavLink, Outlet, Navigate, useNavigate, Link } from "react-router-dom";
import { useLang } from "../../context/LanguageContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import logoImg from "../../assets/images/logo.png";

const NAV = [
  { to: "/admin", key: "ad_dash", end: true },
  { to: "/admin/articulos", key: "ad_nav_articles" },
  { to: "/admin/portafolio", key: "ad_nav_portfolio" },
  { to: "/admin/leads", key: "ad_nav_leads" },
];

export default function AdminLayout() {
  const { T } = useLang();
  const { isAuthed, ready, user, logout } = useAuth();
  const navigate = useNavigate();

  if (!ready) {
    return <div className="admin-loading mono">cargando…</div>;
  }
  if (!isAuthed) {
    return <Navigate to="/admin/login" replace />;
  }

  const onLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link className="admin-brand" to="/admin">
          <img src={logoImg} alt="" />
          <b>Scale<i>Grid</i></b>
        </Link>
        <nav className="admin-nav">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? "active" : undefined)}>
              {T(n.key)}
            </NavLink>
          ))}
        </nav>
        <div className="admin-side-foot">
          <span className="mono admin-user">{user?.email}</span>
          <button className="mono admin-logout" onClick={onLogout}>{T("ad_logout")}</button>
          <Link className="mono admin-back" to="/">← ver sitio</Link>
        </div>
      </aside>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
