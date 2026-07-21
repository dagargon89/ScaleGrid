// Loads Google Analytics (GA4) only when VITE_GA_ID is configured.
// Call initAnalytics() once on app start and trackPageview() on route changes.

const GA_ID = import.meta.env.VITE_GA_ID || "";

export function hasAnalytics() {
  return GA_ID.length > 0;
}

export function initAnalytics() {
  if (!hasAnalytics() || window.__gaLoaded) return;
  window.__gaLoaded = true;

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, { send_page_view: false });
}

export function trackPageview(path) {
  if (!hasAnalytics() || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
