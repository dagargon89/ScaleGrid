import { Link, useParams } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { useCases } from "../data/useCases.js";
import { CtaBand } from "./Servicios.jsx";

export default function CasoEstudio() {
  const { slug } = useParams();
  const { T, lang } = useLang();
  const { cases, getCase, loading } = useCases();
  useReveal([lang, slug, cases]);

  const item = getCase(slug);
  useSeo({ title: item ? item.title : T("work_title"), description: item ? item.desc : undefined });

  if (!item) {
    if (loading) {
      return <section className="sec"><div className="wrap sec-inner"><p className="mono" style={{ color: "var(--muted)" }}>…</p></div></section>;
    }
    return (
      <section className="sec"><div className="wrap sec-inner" style={{ textAlign: "center" }}>
        <h2>{T("cs_notfound")}</h2>
        <p style={{ marginTop: 20 }}><Link to="/portafolio" className="btn btn-ghost">{T("cs_back")}</Link></p>
      </div></section>
    );
  }

  const d = item.detail;
  const idx = cases.findIndex((c) => c.slug === slug);
  const prev = idx > 0 ? cases[idx - 1] : null;
  const next = idx >= 0 && idx < cases.length - 1 ? cases[idx + 1] : null;
  const heroBg = `linear-gradient(180deg, rgba(18,24,31,.55), rgba(18,24,31,.95))${item.img ? `, url(${item.img})` : ""}`;

  return (
    <>
      <section className="case-hero" style={{ backgroundImage: heroBg }}>
        <div className="wrap case-hero-inner reveal">
          <Link to="/portafolio" className="mono case-back">{T("cs_back")}</Link>
          <span className="pill">{item.meta}</span>
          <h1>{item.title}</h1>
          <p className="lead">{item.desc}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap sec-inner case-body">
          <div className="case-main">
            {d.challenge && (
              <div className="reveal">
                <span className="idx mono">// {T("cs_challenge")}</span>
                <p className="case-p">{d.challenge}</p>
              </div>
            )}
            {d.solution && (
              <div className="reveal">
                <span className="idx mono">// {T("cs_solution")}</span>
                <p className="case-p">{d.solution}</p>
              </div>
            )}
            {d.results?.length > 0 && (
              <div className="reveal">
                <span className="idx mono">// {T("cs_results")}</span>
                <ul className="dash-list plus case-results">
                  {d.results.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            )}
          </div>

          <aside className="case-aside reveal">
            <div className="case-meta">
              <span className="lbl mono">{T("cs_meta")}</span>
              <dl>
                {d.client && <div><dt>{T("cs_client")}</dt><dd>{d.client}</dd></div>}
                {d.year && <div><dt>{T("cs_year")}</dt><dd>{d.year}</dd></div>}
                {d.scope && <div><dt>{T("cs_scope")}</dt><dd>{d.scope}</dd></div>}
                {d.duration && <div><dt>{T("cs_duration")}</dt><dd>{d.duration}</dd></div>}
              </dl>
            </div>
            <div className="case-metrics">
              <div><b>{item.m1v}</b><span>{item.m1l}</span></div>
              <div><b>{item.m2v}</b><span>{item.m2l}</span></div>
            </div>
            {item.stack?.length > 0 && (
              <div className="case-stack">
                <span className="lbl mono">{T("cs_stack")}</span>
                <div className="chips">
                  {item.stack.map((s) => <span key={s} className="stack-chip">{s}</span>)}
                </div>
              </div>
            )}
          </aside>
        </div>

        <div className="wrap case-nav">
          <div>{prev && <Link to={`/portafolio/${prev.slug}`} className="mono">{T("cs_prev")}</Link>}</div>
          <div style={{ textAlign: "right" }}>{next && <Link to={`/portafolio/${next.slug}`} className="mono">{T("cs_next")}</Link>}</div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
