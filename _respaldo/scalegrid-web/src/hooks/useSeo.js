import { useEffect } from "react";

const SITE_NAME = "ScaleGrid Tech";
const DEFAULT_DESC =
  "Estudio de desarrollo web premium. Sitios corporativos e institucionales y MVPs listos para escalar.";

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Updates document title and meta/OpenGraph tags per page.
 * Note: this is client-side; for perfect crawler OG previews an SSR/prerender
 * step would be needed, but this covers titles, descriptions and most crawlers.
 */
export function useSeo({ title, description, path } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} — Desarrollo Web Corporativo & MVPs`;
    const desc = description || DEFAULT_DESC;
    document.title = fullTitle;

    setMeta("name", "description", desc);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", desc);

    if (typeof window !== "undefined") {
      const url = window.location.origin + (path || window.location.pathname);
      setMeta("property", "og:url", url);
      setCanonical(url);
    }
  }, [title, description, path]);
}
