// Tabla de rutas del sitio. La usan el cliente, el prerender y el sitemap.
import { SERVICE_PAGES } from "./content/services.js";
import { COMING_SOON } from "./config.js";

export const SITE_URL = "https://scalegridtech.com";

export const SITE_ROUTES = [
  {
    path: "/",
    title: "ScaleGrid Tech | Desarrollo web, landing pages y tiendas",
    description: "Estudio de desarrollo web: landing pages, sitios corporativos, tiendas en línea y sitios para negocios locales, con hosting y mantenimiento.",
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
  description: "Nuestro nuevo sitio está en construcción. Desarrollamos landing pages, sitios corporativos y tiendas en línea. Cuéntanos tu proyecto.",
  comingSoon: true,
};

export const getRoutes = (comingSoon) => (comingSoon ? [COMING_SOON_ROUTE] : SITE_ROUTES);

export const ROUTES = getRoutes(COMING_SOON);

export function findRoute(pathname, routes = ROUTES) {
  let path = (pathname || "/").toLowerCase().replace(/index\.html$/, "");
  if (!path.endsWith("/")) path += "/";
  return routes.find((r) => r.path === path) ?? routes[0];
}
