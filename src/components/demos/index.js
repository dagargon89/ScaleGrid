// Apertura interactiva de cada landing de servicio, por slug.
import CorporateShowcase, { audienceIcons as corporateIcons } from "./CorporateShowcase";
import LandingShowcase, { audienceIcons as landingIcons } from "./LandingShowcase";
import StoreShowcase, { audienceIcons as storeIcons } from "./StoreShowcase";
import LocalShowcase, { audienceIcons as localIcons } from "./LocalShowcase";
import HostingShowcase, { audienceIcons as hostingIcons } from "./HostingShowcase";
import PortfolioShowcase, { audienceIcons as portfolioIcons } from "./PortfolioShowcase";
import EventShowcase, { audienceIcons as eventIcons } from "./EventShowcase";
import BlogShowcase, { audienceIcons as blogIcons } from "./BlogShowcase";

export const SHOWCASES = {
  "sitios-web-corporativos": { Showcase: CorporateShowcase, audienceIcons: corporateIcons },
  "landing-pages": { Showcase: LandingShowcase, audienceIcons: landingIcons },
  "tiendas-en-linea": { Showcase: StoreShowcase, audienceIcons: storeIcons },
  "sitios-para-negocios-locales": { Showcase: LocalShowcase, audienceIcons: localIcons },
  "hosting-y-mantenimiento": { Showcase: HostingShowcase, audienceIcons: hostingIcons },
  "portafolios-y-sitios-personales": { Showcase: PortfolioShowcase, audienceIcons: portfolioIcons },
  "micrositios-y-eventos": { Showcase: EventShowcase, audienceIcons: eventIcons },
  "blogs-y-sitios-de-contenido": { Showcase: BlogShowcase, audienceIcons: blogIcons },
};
