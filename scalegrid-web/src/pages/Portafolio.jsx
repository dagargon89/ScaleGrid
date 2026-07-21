import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { CASES } from "../data/cases.js";
import { PageHero, CtaBand } from "./Servicios.jsx";

export default function Portafolio() {
  const { T, lang } = useLang();
  const [filter, setFilter] = useState("all");
  useReveal([lang, filter]);
  useSeo({ title: T("work_title"), description: T("work_sub") });

  return (
    <>
      <PageHero tag="hero_tag" title="work_title" lead="work_sub" />

      <section className="sec">
        <div className="wrap sec-inner">
          <div className="filterbar reveal">
            <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>{T("filt_all")}</button>
            <button className={filter === "corp" ? "on" : ""} onClick={() => setFilter("corp")}>{T("filt_corp")}</button>
            <button className={filter === "mvp" ? "on" : ""} onClick={() => setFilter("mvp")}>{T("filt_mvp")}</button>
          </div>
          <div className="work-grid">
            {CASES.map((c) => (
              <Link
                key={c.slug}
                to={`/portafolio/${c.slug}`}
                className={`case reveal${filter !== "all" && filter !== c.cat ? " hide" : ""}`}
                data-cat={c.cat}
              >
                <div className="thumb" style={{ backgroundImage: `url(${c.img})` }}>
                  <span className="pill">{T(c.metaKey)}</span>
                </div>
                <div className="body">
                  <h3>{T(c.tKey)}</h3>
                  <p>{T(c.dKey)}</p>
                  <div className="res">
                    <div><b>{c.val1}</b><span>{T(c.r1Key)}</span></div>
                    <div><b>{c.val2}</b><span>{T(c.r2Key)}</span></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
