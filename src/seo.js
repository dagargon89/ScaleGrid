// Etiquetas del <head>, datos estructurados (JSON-LD) y sitemap de cada ruta.
import { SITE_URL, ROUTES } from "./routes.js";
import { getServicePage, SERVICE_PAGES } from "./content/services.js";
import { QUOTER_FAQ } from "./content/quoter.js";
import { HOME_FAQ } from "./content/faq.js";
import { CONTACT_EMAIL } from "./config.js";

const OG_IMAGE = `${SITE_URL}/logo.png`;

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// "<" escapado para que ningún texto pueda cerrar el <script>.
export const serializeJsonLd = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

const faqPage = (faq) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export function jsonLd(route) {
  const url = SITE_URL + route.path;
  if (route.quoter) {
    return [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Cotizador Web 3D — ScaleGrid Tech",
        description: route.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        url,
        provider: { "@type": "ProfessionalService", name: "ScaleGrid Tech", url: `${SITE_URL}/` },
      },
      faqPage(QUOTER_FAQ),
    ];
  }
  const page = route.service && getServicePage(route.service);
  if (!page) {
    const business = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "ScaleGrid Tech",
      url,
      logo: OG_IMAGE,
      email: CONTACT_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ciudad Juárez",
        addressRegion: "Chihuahua",
        addressCountry: "MX",
      },
      areaServed: "MX",
    };
    return route.comingSoon ? [business] : [business, faqPage(HOME_FAQ)];
  }
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.name,
      description: page.description,
      serviceType: page.name,
      url,
      provider: { "@type": "ProfessionalService", name: "ScaleGrid Tech", url: `${SITE_URL}/` },
    },
    faqPage(page.faq),
  ];
}

export function headTags(route) {
  const url = SITE_URL + route.path;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  // Mantenimiento y 404: sin canonical, Open Graph ni JSON-LD, y fuera de buscadores.
  if (route.noindex) {
    return [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}">`,
      `<meta name="robots" content="noindex">`,
    ].join("\n  ");
  }
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_MX">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    ...jsonLd(route).map((o) => `<script type="application/ld+json">${serializeJsonLd(o)}</script>`),
  ].join("\n  ");
}

export function sitemapXml(routes = ROUTES) {
  const urls = routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Modos de página única (próximamente, mantenimiento): las landings redirigen
// temporalmente (302) a esa página.
export function comingSoonRedirects() {
  const slugs = [...SERVICE_PAGES.map((p) => p.slug), "cotizador"].join("|");
  return [
    "<IfModule mod_rewrite.c>",
    "  RewriteEngine On",
    `  RewriteRule ^(${slugs})/?$ ${SITE_URL}/ [R=302,L]`,
    "</IfModule>",
    "",
  ].join("\n");
}
