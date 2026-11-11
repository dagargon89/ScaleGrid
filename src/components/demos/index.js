// Apertura interactiva de cada landing de servicio, por slug.
// StoreShowcase (tiendas-en-linea) y LocalShowcase (sitios-para-negocios-locales)
// siguen en esta carpeta; se vuelven a importar aquí al reactivar esos servicios.
import CorporateShowcase, { audienceIcons as corporateIcons } from "./CorporateShowcase";
import LandingShowcase, { audienceIcons as landingIcons } from "./LandingShowcase";
import HostingShowcase, { audienceIcons as hostingIcons } from "./HostingShowcase";
import PortfolioShowcase, { audienceIcons as portfolioIcons } from "./PortfolioShowcase";
import EventShowcase, { audienceIcons as eventIcons } from "./EventShowcase";
import BlogShowcase, { audienceIcons as blogIcons } from "./BlogShowcase";

export const SHOWCASES = {
  "sitios-web-corporativos": { Showcase: CorporateShowcase, audienceIcons: corporateIcons },
  "landing-pages": { Showcase: LandingShowcase, audienceIcons: landingIcons },
  "hosting-y-mantenimiento": { Showcase: HostingShowcase, audienceIcons: hostingIcons },
  "portafolios-y-sitios-personales": { Showcase: PortfolioShowcase, audienceIcons: portfolioIcons },
  "micrositios-y-eventos": { Showcase: EventShowcase, audienceIcons: eventIcons },
  "blogs-y-sitios-de-contenido": { Showcase: BlogShowcase, audienceIcons: blogIcons },
};
