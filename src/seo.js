// Etiquetas del <head>, datos estructurados (JSON-LD) y sitemap de cada ruta.
import { SITE_URL, ROUTES } from "./routes.js";
import { getServicePage, SERVICE_PAGES } from "./content/services.js";
import { QUOTER_FAQ, QUOTER_SERVICES, getQuoterService } from "./content/quoter.js";
import { HOME_FAQ } from "./content/faq.js";
import { CONTACT_EMAIL } from "./config.js";

const LOGO_IMAGE = `${SITE_URL}/logo.png`;
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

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

const breadcrumbList = (name, url) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

const AREA_SERVED = "MX";

const offerCatalog = () => ({
  "@type": "OfferCatalog",
  name: "Servicios de desarrollo web",
  itemListElement: QUOTER_SERVICES.map((s) => ({
    "@type": "Offer",
    name: s.name,
    url: `${SITE_URL}/${s.slug}/`,
    price: String(s.baseMin),
    priceCurrency: "MXN",
    description: s.baseSummary,
  })),
});

export function jsonLd(route) {
  const url = SITE_URL + route.path;
  if (route.quoter) {
    return [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Cotizador Web en Línea — ScaleGrid Tech",
        description: route.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        url,
        offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
        provider: { "@type": "ProfessionalService", name: "ScaleGrid Tech", url: `${SITE_URL}/` },
      },
      faqPage(QUOTER_FAQ),
      breadcrumbList("Cotizador web", url),
    ];
  }
  const page = route.service && getServicePage(route.service);
  if (!page) {
    const business = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "ScaleGrid Tech",
      url,
      logo: LOGO_IMAGE,
      image: OG_IMAGE,
      email: CONTACT_EMAIL,
      priceRange: "$1,500 – $25,000+ MXN",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ciudad Juárez",
        addressRegion: "Chihuahua",
        addressCountry: "MX",
      },
      areaServed: AREA_SERVED,
      hasOfferCatalog: offerCatalog(),
    };
    return route.comingSoon ? [business] : [business, faqPage(HOME_FAQ)];
  }
  const pricing = getQuoterService(page.slug);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.name,
      description: page.description,
      serviceType: page.name,
      url,
      areaServed: AREA_SERVED,
      ...(pricing
        ? {
            offers: {
              "@type": "Offer",
              price: String(pricing.baseMin),
              priceCurrency: "MXN",
              url: `${SITE_URL}/cotizador/?servicio=${page.slug}`,
            },
          }
        : {}),
      provider: { "@type": "ProfessionalService", name: "ScaleGrid Tech", url: `${SITE_URL}/` },
    },
    faqPage(page.faq),
    breadcrumbList(page.name, url),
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
    `<meta property="og:site_name" content="ScaleGrid Tech">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_MX">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="ScaleGrid Tech — Desarrollo web y landing pages">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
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
