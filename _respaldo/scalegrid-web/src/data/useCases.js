import { useEffect, useMemo, useState } from "react";
import { useLang } from "../context/LanguageContext.jsx";
import { CASES } from "./cases.js";
import { fetchCases, hasApi } from "../lib/api.js";

// Unified, already-localized case shape consumed by the portfolio pages:
// { slug, cat, img, meta, title, desc, m1v, m1l, m2v, m2l, stack[],
//   detail: { challenge, solution, results[], client, year, scope, duration } }

function normalizeLocal(c, T, lang) {
  const d = c.detail[lang] || c.detail.es;
  return {
    slug: c.slug, cat: c.cat, img: c.img,
    meta: T(c.metaKey), title: T(c.tKey), desc: T(c.dKey),
    m1v: c.val1, m1l: T(c.r1Key), m2v: c.val2, m2l: T(c.r2Key),
    stack: c.stack,
    detail: { challenge: d.challenge, solution: d.solution, results: d.results, client: d.client, year: d.year, scope: d.scope, duration: d.duration },
  };
}

function normalizeApi(row, lang) {
  const pick = (base) => row[`${base}_${lang}`] || row[`${base}_es`] || "";
  const arr = (base) => (Array.isArray(row[`${base}_${lang}`]) ? row[`${base}_${lang}`] : (Array.isArray(row[`${base}_es`]) ? row[`${base}_es`] : []));
  return {
    slug: row.slug, cat: row.category, img: row.cover || null,
    meta: row.category === "mvp" ? "mvp" : "corporate",
    title: pick("title"), desc: pick("summary"),
    m1v: row.metric1_val, m1l: row[`metric1_${lang}`] || row.metric1_es || "",
    m2v: row.metric2_val, m2l: row[`metric2_${lang}`] || row.metric2_es || "",
    stack: Array.isArray(row.stack) ? row.stack : [],
    detail: {
      challenge: pick("challenge"), solution: pick("solution"), results: arr("results"),
      client: row.client, year: row.year || "", scope: "", duration: "",
    },
  };
}

/**
 * Returns portfolio cases for the current language. Prefers the API (a
 * successful response — even empty — is authoritative), falling back to the
 * bundled seed when the API is unconfigured or the request fails.
 */
export function useCases() {
  const { T, lang } = useLang();
  const local = useMemo(() => CASES.map((c) => normalizeLocal(c, T, lang)), [T, lang]);
  const [apiCases, setApiCases] = useState(null);
  const [loading, setLoading] = useState(() => hasApi());

  useEffect(() => {
    if (!hasApi()) return;
    let alive = true;
    fetchCases()
      .then((rows) => { if (alive && Array.isArray(rows)) setApiCases(rows.map((r) => normalizeApi(r, lang))); })
      .catch(() => { /* keep local */ })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [lang]);

  const cases = apiCases ?? local;
  const getCase = (slug) => cases.find((c) => c.slug === slug);
  return { cases, getCase, loading };
}
