import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { PageHero } from "./Servicios.jsx";
import logoImg from "../assets/images/logo.png";

const VALUES = [
  { t: "ab_v1_t", d: "ab_v1_d", k: "val_01" },
  { t: "ab_v2_t", d: "ab_v2_d", k: "val_02" },
  { t: "ab_v3_t", d: "ab_v3_d", k: "val_03" },
  { t: "ab_v4_t", d: "ab_v4_d", k: "val_04" },
];

const TEAM = [
  { name: "Diego Salinas", role: "role1", id: "usr_001" },
  { name: "Mariana Ortiz", role: "role2", id: "usr_002" },
  { name: "Andrés Lima", role: "role3", id: "usr_003" },
  { name: "Sofía Navarro", role: "role4", id: "usr_004" },
];

export default function SobreMi() {
  const { T, lang } = useLang();
  useReveal([lang]);
  useSeo({ title: T("ab_title"), description: T("ab_lead") });

  return (
    <>
      <PageHero tag="ab_tag" title="ab_title" lead="ab_lead" />

      {/* STORY */}
      <section className="sec">
        <div className="wrap sec-inner">
          <div className="about-story">
            <div className="reveal">
              <span className="idx mono">// {T("ab_story_t")}</span>
              <p className="case-p">{T("ab_story_p1")}</p>
              <p className="case-p">{T("ab_story_p2")}</p>
              <p className="case-p">{T("ab_story_p3")}</p>
            </div>
            <div className="about-mv reveal">
              <div className="mv-card">
                <span className="lbl mono">{T("ab_mission_t")}</span>
                <p>{T("ab_mission_d")}</p>
              </div>
              <div className="mv-card">
                <span className="lbl mono">{T("ab_vision_t")}</span>
                <p>{T("ab_vision_d")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        <div className="wrap"><div className="stats-grid">
          <div className="stat reveal"><div className="n" data-count="80" data-suffix="+">0</div><div className="l">{T("impact1")}</div></div>
          <div className="stat reveal"><div className="n" data-count="99.9" data-suffix="%">0</div><div className="l">{T("impact2")}</div></div>
          <div className="stat reveal"><div className="n" data-count="214" data-suffix="%">0</div><div className="l">{T("impact3")}</div></div>
          <div className="stat reveal"><div className="n" data-count="12" data-suffix="+">0</div><div className="l">{T("impact4")}</div></div>
        </div></div>
      </div>

      {/* VALUES */}
      <section className="sec">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ + ]</span>
            <h2>{T("ab_values_t")}</h2>
            <span className="sub">{T("ab_values_sub")}</span>
          </div>
          <div className="caps">
            {VALUES.map((v) => (
              <div key={v.k} className="cap reveal">
                <span className="k">{v.k}</span>
                <h4>{T(v.t)}</h4>
                <p>{T(v.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="sec" id="equipo">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ team ]</span>
            <h2>{T("team_title")}</h2>
            <span className="sub">{T("team_sub")}</span>
          </div>
          <div className="team-grid">
            {TEAM.map((m) => (
              <div key={m.id} className="mem reveal">
                <div className="ph"><img src={logoImg} alt="" /></div>
                <h3>{m.name}</h3>
                <div className="role">{T(m.role)}</div>
                <div className="id">{m.id}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="glow"></div>
        <div className="wrap cta-inner reveal">
          <h2>{T("ab_cta_t")}</h2>
          <div className="row">
            <Link to="/contacto" className="btn btn-primary">{T("ab_cta_btn")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
