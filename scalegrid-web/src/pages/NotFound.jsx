import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";

export default function NotFound() {
  const { T } = useLang();
  return (
    <section className="hero notfound">
      <div className="grid"></div>
      <div className="glow"></div>
      <div className="wrap notfound-inner">
        <span className="tagline">// {T("nf_code")}</span>
        <h1>404</h1>
        <h2>{T("nf_title")}</h2>
        <p className="lead">{T("nf_lead")}</p>
        <Link to="/" className="btn btn-primary">{T("nf_home")}</Link>
      </div>
    </section>
  );
}
