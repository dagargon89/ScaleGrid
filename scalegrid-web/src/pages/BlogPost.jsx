import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { ARTICLES, getArticleBySlug } from "../data/articles.js";
import { normalizeArticle } from "../data/normalizeArticle.js";
import { fetchArticle, hasApi } from "../lib/api.js";

function formatDate(iso, lang) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString(lang === "en" ? "en-US" : "es-MX", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogPost() {
  const { slug } = useParams();
  const { T, lang } = useLang();
  const [article, setArticle] = useState(() => getArticleBySlug(slug) || null);
  const [loading, setLoading] = useState(!article && hasApi());
  useReveal([lang, slug, article]);
  const seo = article ? (article[lang] || article.es) : null;
  useSeo({ title: seo?.title || T("bl_title"), description: seo?.excerpt });

  useEffect(() => {
    let alive = true;
    if (!hasApi()) return;
    fetchArticle(slug)
      .then((row) => { if (alive && row) { setArticle(normalizeArticle(row)); } })
      .catch(() => { /* keep seed / null */ })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [slug]);

  if (loading) {
    return <section className="sec"><div className="wrap sec-inner"><p className="mono" style={{ color: "var(--muted)" }}>...</p></div></section>;
  }

  if (!article) {
    return (
      <section className="sec"><div className="wrap sec-inner" style={{ textAlign: "center" }}>
        <h2>{T("bl_notfound")}</h2>
        <p style={{ marginTop: 20 }}><Link to="/blog" className="btn btn-ghost">{T("bl_back")}</Link></p>
      </div></section>
    );
  }

  const c = article[lang] || article.es;
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <article className="sec article-page">
        <div className="wrap article-inner">
          <Link to="/blog" className="mono case-back reveal">{T("bl_back")}</Link>
          <div className="article-meta mono reveal">
            <span className="post-cat">{article.cat}</span>
            <span>{formatDate(article.date, lang)} · {article.readMin} {T("bl_min")} · {T("bl_by")} {article.author}</span>
          </div>
          <h1 className="reveal">{c.title}</h1>
          <div className="article-body reveal">
            {c.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="sec">
          <div className="wrap sec-inner">
            <div className="sechead reveal"><span className="idx">[ + ]</span><h2>{T("bl_related")}</h2></div>
            <div className="blog-grid">
              {related.map((a) => {
                const rc = a[lang] || a.es;
                return (
                  <Link key={a.slug} to={`/blog/${a.slug}`} className="post-card reveal">
                    <div className="post-meta mono"><span className="post-cat">{a.cat}</span></div>
                    <h3>{rc.title}</h3>
                    <p>{rc.excerpt}</p>
                    <span className="post-read mono">{T("bl_read")}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
