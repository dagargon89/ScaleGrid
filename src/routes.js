// Tabla de rutas del sitio. La usan el cliente, el prerender y el sitemap.
import { SERVICE_PAGES } from "./content/services.js";
import { COMING_SOON, MAINTENANCE } from "./config.js";

export const SITE_URL = "https://scalegridtech.com";

export const SITE_ROUTES = [
  {
    path: "/",
    title: "ScaleGrid Tech | Desarrollo web y landing pages",
    description: "Diseñamos landing pages y sitios web a la medida. Precios claros desde $8,000 MXN + IVA, factura CFDI y código tuyo al 100%. Cotiza en línea hoy.",
  },
  {
    path: "/cotizador/",
    title: "Cotizador web en línea (MXN) | ScaleGrid Tech",
    description: "Elige una plantilla según tu negocio, responde 4 preguntas sencillas y calcula tu estimado en MXN más IVA en menos de 2 minutos. Sin compromiso.",
    quoter: true,
  },
  ...SERVICE_PAGES.map((p) => ({
    path: `/${p.slug}/`,
    title: p.title,
    description: p.description,
    service: p.slug,
  })),
];

// Mientras el contenido no está listo se publica solo esta página (COMING_SOON).
export const COMING_SOON_ROUTE = {
  path: "/",
  title: "ScaleGrid Tech | Desarrollo web en Ciudad Juárez",
  description: "Nuestro nuevo sitio está en construcción. Desarrollamos landing pages y sitios corporativos. Cuéntanos tu proyecto.",
  comingSoon: true,
};

// Mantenimiento: página única temporal (MAINTENANCE). No se indexa.
export const MAINTENANCE_ROUTE = {
  path: "/",
  title: "ScaleGrid Tech | Sitio en mantenimiento",
  description: "Estamos haciendo mejoras en el sitio. Volvemos pronto; mientras tanto puedes escribirnos por correo.",
  maintenance: true,
  noindex: true,
};

// Página 404: no es una ruta del sitio (no va al sitemap); el build la escribe en dist/404.html.
export const NOT_FOUND_ROUTE = {
  path: "/404.html",
  title: "Página no encontrada | ScaleGrid Tech",
  description: "La página que buscas no existe o cambió de dirección.",
  notFound: true,
  noindex: true,
};

export const getRoutes = (comingSoon, maintenance = false) =>
  maintenance ? [MAINTENANCE_ROUTE] : comingSoon ? [COMING_SOON_ROUTE] : SITE_ROUTES;

export const ROUTES = getRoutes(COMING_SOON, MAINTENANCE);

export function findRoute(pathname, routes = ROUTES) {
  let path = (pathname || "/").toLowerCase().replace(/index\.html$/, "");
  if (!path.endsWith("/")) path += "/";
  const found = routes.find((r) => r.path === path);
  if (found) return found;
  // En los modos de página única todo lleva a esa página; en el sitio completo, al 404.
  return routes.length === 1 ? routes[0] : NOT_FOUND_ROUTE;
}
