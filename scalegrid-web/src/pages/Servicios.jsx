import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";

export default function Servicios() {
  const { T, lang } = useLang();
  useReveal([lang]);
  useSeo({ title: T("sv_title"), description: T("sv_lead") });

  const services = [
    {
      num: "SVC_01", badge: "m1_badge", title: "m1_t", from: "m1_from", price: "$8k", unit: "USD",
      desc: "svc1_desc",
      incl: ["m1_a", "m1_b", "m1_c", "m1_d2"],
      deliv: ["sv1_d1", "sv1_d2", "sv1_d3", "sv1_d4"],
      ideal: "sv1_ideal", time: "sv1_time", feat: true,
    },
    {
      num: "SVC_02", badge: "m2_badge", title: "m2_t", from: "m2_from", price: "$5k", unit: "USD",
      desc: "svc2_desc",
      incl: ["m2_a", "m2_b", "m2_c", "m2_d2"],
      deliv: ["sv2_d1", "sv2_d2", "sv2_d3", "sv2_d4"],
      ideal: "sv2_ideal", time: "sv2_time", feat: false,
    },
    {
      num: "SVC_03", badge: "m3_badge", title: "m3_t", from: "m3_from", price: "$2k", unit: "USD/mes",
      desc: "m3_d",
      incl: ["m3_a", "m3_b", "m3_c", "m3_d2"],
      deliv: ["sv3_d1", "sv3_d2", "sv3_d3", "sv3_d4"],
      ideal: "sv3_ideal", time: "sv3_time", feat: false,
    },
  ];

  return (
    <>
      <PageHero tag="sv_tag" title="sv_title" lead="sv_lead" />

      <section className="sec">
        <div className="wrap sec-inner">
          {services.map((s, i) => (
            <div key={s.num} className="svc-detail reveal">
              <div className="svc-detail-head">
                <span className="num mono">{s.num}</span>
                <span className={`tag${s.feat ? " feat" : ""}`}>{T(s.badge)}</span>
              </div>
              <div className="svc-detail-grid">
                <div className="svc-detail-intro">
                  <h2>{T(s.title)}</h2>
                  <p className="desc">{T(s.desc)}</p>
                  <div className="svc-detail-facts">
                    <div><span className="k">{T("sv_ideal")}</span><p>{T(s.ideal)}</p></div>
                    <div><span className="k">{T("sv_time")}</span><p>{T(s.time)}</p></div>
                    <div><span className="k">{T(s.from)}</span><p><b className="price-b">{s.price}</b> {s.unit}</p></div>
                  </div>
                  <Link to="/contacto" className="btn btn-primary">{T("sv_quote")}</Link>
                </div>
                <div className="svc-detail-lists">
                  <div>
                    <span className="lbl mono">{T("sv_incl")}</span>
                    <ul className="dash-list">{s.incl.map((k) => <li key={k}>{T(k)}</li>)}</ul>
                  </div>
                  <div>
                    <span className="lbl mono">{T("sv_deliv")}</span>
                    <ul className="dash-list plus">{s.deliv.map((k) => <li key={k}>{T(k)}</li>)}</ul>
                  </div>
                </div>
              </div>
              {i < services.length - 1 && <div className="svc-detail-sep" />}
            </div>
          ))}

          <div className="reveal" style={{ marginTop: 40 }}>
            <Link to="/#faq" className="mono faq-inline-link">{T("sv_faq_link")}</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function PageHero({ tag, title, lead }) {
  const { T } = useLang();
  return (
    <section className="page-hero">
      <div className="grid"></div>
      <div className="glow"></div>
      <div className="wrap page-hero-inner reveal">
        {tag && <span className="tagline">{T(tag)}</span>}
        <h1>{T(title)}</h1>
        {lead && <p className="lead">{T(lead)}</p>}
      </div>
    </section>
  );
}

export function CtaBand() {
  const { T } = useLang();
  return (
    <section className="cta">
      <div className="glow"></div>
      <div className="wrap cta-inner reveal">
        <h2>{T("cta_title_pre")}<span className="hl">{T("cta_title_hl")}</span>{T("cta_title_post")}</h2>
        <p>{T("cta_sub")}</p>
        <div className="row">
          <Link to="/contacto" className="btn btn-primary">{T("cta_b1")}</Link>
          <Link to="/portafolio" className="btn btn-ghost">{T("cta_b2")}</Link>
        </div>
      </div>
    </section>
  );
}
