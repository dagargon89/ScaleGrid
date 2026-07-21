import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { useCases } from "../data/useCases.js";
import { PageHero, CtaBand } from "./Servicios.jsx";

export default function Portafolio() {
  const { T, lang } = useLang();
  const { cases } = useCases();
  const [filter, setFilter] = useState("all");
  useReveal([lang, filter, cases]);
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
            {cases.map((c) => (
              <Link
                key={c.slug}
                to={`/portafolio/${c.slug}`}
                className={`case reveal${filter !== "all" && filter !== c.cat ? " hide" : ""}`}
                data-cat={c.cat}
              >
                <div className="thumb" style={c.img ? { backgroundImage: `url(${c.img})` } : undefined}>
                  <span className="pill">{c.meta}</span>
                </div>
                <div className="body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="res">
                    <div><b>{c.m1v}</b><span>{c.m1l}</span></div>
                    <div><b>{c.m2v}</b><span>{c.m2l}</span></div>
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
