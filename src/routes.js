// Tabla de rutas del sitio. La usan el cliente, el prerender y el sitemap.
import { SERVICE_PAGES } from "./content/services.js";

export const SITE_URL = "https://scalegridtech.com";

export const ROUTES = [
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

export function findRoute(pathname) {
  let path = (pathname || "/").toLowerCase().replace(/index\.html$/, "");
  if (!path.endsWith("/")) path += "/";
  return ROUTES.find((r) => r.path === path) ?? ROUTES[0];
}
