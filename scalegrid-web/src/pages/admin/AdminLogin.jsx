import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useLang } from "../../context/LanguageContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { hasApi } from "../../lib/api.js";
import logoImg from "../../assets/images/logo.png";

export default function AdminLogin() {
  const { T } = useLang();
  const { login, isAuthed } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isAuthed) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err?.status === 401 || err?.status === 403 ? T("ad_login_err") : (err?.message || T("ad_login_err")));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-auth">
      <div className="grid"></div>
      <div className="glow"></div>
      <form className="admin-auth-card" onSubmit={submit}>
        <div className="admin-auth-brand">
          <img src={logoImg} alt="ScaleGrid Tech" />
          <b>Scale<i>Grid</i> Tech</b>
        </div>
        <span className="tagline mono">{T("ad_login_sub")}</span>
        <h1>{T("ad_login_t")}</h1>

        {!hasApi() && (
          <div className="form-err" style={{ marginTop: 8 }}>
            ⚠ <span>Configura VITE_API_URL para conectar con el backend.</span>
          </div>
        )}

        <div className="field"><label>{T("ad_user")}</label>
          <input type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@scalegrid.studio" />
        </div>
        <div className="field"><label>{T("ad_pass")}</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>

        {error && <div className="form-err">✕ <span>{error}</span></div>}

        <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }} disabled={busy}>
          {busy ? "..." : T("ad_login_btn")}
        </button>
      </form>
    </div>
  );
}
