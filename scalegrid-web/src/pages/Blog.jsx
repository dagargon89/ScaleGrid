import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { PageHero } from "./Servicios.jsx";
import { ARTICLES } from "../data/articles.js";
import { normalizeArticle } from "../data/normalizeArticle.js";
import { fetchArticles, hasApi } from "../lib/api.js";

function formatDate(iso, lang) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString(lang === "en" ? "en-US" : "es-MX", { year: "numeric", month: "short", day: "numeric" });
}

export default function Blog() {
  const { T, lang } = useLang();
  const [articles, setArticles] = useState(ARTICLES);
  const [filter, setFilter] = useState("all");
  useReveal([lang, filter, articles]);
  useSeo({ title: T("bl_title"), description: T("bl_lead") });

  // Try the API; fall back to seed content on any error / when unconfigured.
  useEffect(() => {
    let alive = true;
    if (!hasApi()) return;
    fetchArticles()
      .then((rows) => {
        // A successful response is authoritative — even an empty list replaces
        // the seed, so admin unpublish/delete is reflected. Seed is only used
        // when the API is unconfigured or the request fails.
        if (!alive || !Array.isArray(rows)) return;
        setArticles(rows.map(normalizeArticle));
      })
      .catch(() => { /* keep seed on failure */ });
    return () => { alive = false; };
  }, []);

  const cats = useMemo(() => ["all", ...new Set(articles.map((a) => a.cat))], [articles]);
  const list = filter === "all" ? articles : articles.filter((a) => a.cat === filter);

  return (
    <>
      <PageHero tag="bl_tag" title="bl_title" lead="bl_lead" />

      <section className="sec">
        <div className="wrap sec-inner">
          <div className="filterbar reveal">
            {cats.map((c) => (
              <button key={c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>
                {c === "all" ? T("bl_all") : c}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <p className="mono" style={{ color: "var(--muted)" }}>{T("bl_empty")}</p>
          ) : (
            <div className="blog-grid">
              {list.map((a) => {
                const c = a[lang] || a.es;
                return (
                  <Link key={a.slug} to={`/blog/${a.slug}`} className="post-card reveal">
                    <div className="post-meta mono">
                      <span className="post-cat">{a.cat}</span>
                      <span>{formatDate(a.date, lang)} · {a.readMin} {T("bl_min")}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.excerpt}</p>
                    <span className="post-read mono">{T("bl_read")}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
