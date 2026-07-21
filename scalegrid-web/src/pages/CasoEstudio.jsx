import { Link, useParams } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { CASES, getCaseBySlug } from "../data/cases.js";
import { CtaBand } from "./Servicios.jsx";

export default function CasoEstudio() {
  const { slug } = useParams();
  const { T, lang } = useLang();
  useReveal([lang, slug]);

  const item = getCaseBySlug(slug);
  useSeo({ title: item ? T(item.tKey) : T("work_title"), description: item ? T(item.dKey) : undefined });

  if (!item) {
    return (
      <section className="sec"><div className="wrap sec-inner" style={{ textAlign: "center" }}>
        <h2>{T("cs_notfound")}</h2>
        <p style={{ marginTop: 20 }}><Link to="/portafolio" className="btn btn-ghost">{T("cs_back")}</Link></p>
      </div></section>
    );
  }

  const d = item.detail[lang] || item.detail.es;
  const idx = CASES.findIndex((c) => c.slug === slug);
  const prev = idx > 0 ? CASES[idx - 1] : null;
  const next = idx < CASES.length - 1 ? CASES[idx + 1] : null;

  return (
    <>
      <section className="case-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(18,24,31,.55), rgba(18,24,31,.95)), url(${item.img})` }}>
        <div className="wrap case-hero-inner reveal">
          <Link to="/portafolio" className="mono case-back">{T("cs_back")}</Link>
          <span className="pill">{T(item.metaKey)}</span>
          <h1>{T(item.tKey)}</h1>
          <p className="lead">{T(item.dKey)}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap sec-inner case-body">
          <div className="case-main">
            <div className="reveal">
              <span className="idx mono">// {T("cs_challenge")}</span>
              <p className="case-p">{d.challenge}</p>
            </div>
            <div className="reveal">
              <span className="idx mono">// {T("cs_solution")}</span>
              <p className="case-p">{d.solution}</p>
            </div>
            <div className="reveal">
              <span className="idx mono">// {T("cs_results")}</span>
              <ul className="dash-list plus case-results">
                {d.results.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          </div>

          <aside className="case-aside reveal">
            <div className="case-meta">
              <span className="lbl mono">{T("cs_meta")}</span>
              <dl>
                <div><dt>{T("cs_client")}</dt><dd>{d.client}</dd></div>
                <div><dt>{T("cs_year")}</dt><dd>{d.year}</dd></div>
                <div><dt>{T("cs_scope")}</dt><dd>{d.scope}</dd></div>
                <div><dt>{T("cs_duration")}</dt><dd>{d.duration}</dd></div>
              </dl>
            </div>
            <div className="case-metrics">
              <div><b>{item.val1}</b><span>{T(item.r1Key)}</span></div>
              <div><b>{item.val2}</b><span>{T(item.r2Key)}</span></div>
            </div>
            <div className="case-stack">
              <span className="lbl mono">{T("cs_stack")}</span>
              <div className="chips">
                {item.stack.map((s) => <span key={s} className="stack-chip">{s}</span>)}
              </div>
            </div>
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
