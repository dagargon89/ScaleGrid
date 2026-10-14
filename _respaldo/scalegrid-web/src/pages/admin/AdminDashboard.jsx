import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../context/LanguageContext.jsx";
import { adminArticles, adminPortfolio, adminLeads } from "../../lib/api.js";

export default function AdminDashboard() {
  const { T } = useLang();
  const [stats, setStats] = useState({ articles: "–", portfolio: "–", leads: "–", newLeads: "–" });

  useEffect(() => {
    let alive = true;
    Promise.all([adminArticles.list(), adminPortfolio.list(), adminLeads.list()])
      .then(([a, p, l]) => {
        if (!alive) return;
        setStats({
          articles: a.length,
          portfolio: p.length,
          leads: l.length,
          newLeads: l.filter((x) => x.status === "new").length,
        });
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const cards = [
    { label: T("ad_nav_articles"), value: stats.articles, to: "/admin/articulos" },
    { label: T("ad_nav_portfolio"), value: stats.portfolio, to: "/admin/portafolio" },
    { label: T("ad_nav_leads"), value: stats.leads, to: "/admin/leads" },
    { label: `${T("ad_nav_leads")} · new`, value: stats.newLeads, to: "/admin/leads" },
  ];

  return (
    <div className="admin-page">
      <header className="admin-head">
        <span className="idx mono">// {T("ad_dash")}</span>
        <h1>{T("ad_dash")}</h1>
      </header>
      <div className="admin-stats">
        {cards.map((c, i) => (
          <Link key={i} to={c.to} className="admin-stat">
            <b>{c.value}</b>
            <span>{c.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
