import img_38904d3d from "../assets/images/img_38904d3d.jpg";
import img_6fa8ca8b from "../assets/images/img_6fa8ca8b.jpg";
import img_69438953 from "../assets/images/img_69438953.jpg";
import img_967111d1 from "../assets/images/img_967111d1.jpg";
import img_0698f0ca from "../assets/images/img_0698f0ca.jpg";
import img_18ad70ce from "../assets/images/img_18ad70ce.jpg";

// Portfolio cases. Grid labels reuse i18n keys (metaKey/tKey/dKey/rNkey) so the
// listing stays bilingual; each case also carries a `slug` and a `detail`
// object with per-language case-study copy consumed by /portafolio/:slug.
export const CASES = [
  {
    slug: "atlas-fintech",
    img: img_38904d3d, cat: "corp",
    metaKey: "case1_meta", tKey: "case1_t", dKey: "case1_d",
    val1: "+214%", r1Key: "case1_r1", val2: "1.2s", r2Key: "case1_r2",
    stack: ["Next.js", "TypeScript", "Headless CMS", "Cloudflare", "PostgreSQL"],
    detail: {
      es: {
        client: "Atlas Fintech", year: "2025", scope: "Web corporativa · SEO técnico", duration: "8 semanas",
        challenge: "Atlas tenía un portal lento, difícil de actualizar y prácticamente invisible en Google. El área de marketing dependía de desarrollo para cada cambio de contenido.",
        solution: "Rediseñamos el portal con una arquitectura headless: un CMS que el equipo edita solo y un frontend ultrarrápido con SEO técnico riguroso. Migramos el contenido histórico sin perder posicionamiento.",
        results: ["+214% de tráfico orgánico en 6 meses", "LCP de 1.2s (antes 4.8s)", "Autonomía total del equipo de marketing"],
      },
      en: {
        client: "Atlas Fintech", year: "2025", scope: "Corporate web · Technical SEO", duration: "8 weeks",
        challenge: "Atlas had a slow portal, hard to update and nearly invisible on Google. Marketing depended on engineering for every content change.",
        solution: "We rebuilt the portal on a headless architecture: a CMS the team edits themselves and an ultra-fast frontend with rigorous technical SEO. We migrated legacy content without losing rankings.",
        results: ["+214% organic traffic in 6 months", "1.2s LCP (was 4.8s)", "Full autonomy for the marketing team"],
      },
    },
  },
  {
    slug: "vertex-labs",
    img: img_6fa8ca8b, cat: "mvp",
    metaKey: "case2_meta", tKey: "case2_t", dKey: "case2_d",
    val1: "6 sem", r1Key: "case2_r1", val2: "$0→1M", r2Key: "case2_r2",
    stack: ["React", "Node.js", "Stripe", "PostgreSQL", "AWS"],
    detail: {
      es: {
        client: "Vertex Labs", year: "2025", scope: "MVP SaaS · Auth + Billing", duration: "6 semanas",
        challenge: "Un equipo fundador necesitaba validar su SaaS y levantar una ronda, pero no tenía producto que mostrar a inversionistas.",
        solution: "Construimos un MVP funcional en 6 semanas con autenticación, cobros recurrentes con Stripe e integraciones clave. Priorizamos una base lógica escalable para no reescribir al crecer.",
        results: ["De idea a producción en 6 semanas", "Ronda pre-seed cerrada", "$0 → $1M ARR en el año 1"],
      },
      en: {
        client: "Vertex Labs", year: "2025", scope: "SaaS MVP · Auth + Billing", duration: "6 weeks",
        challenge: "A founding team needed to validate their SaaS and raise a round, but had no product to show investors.",
        solution: "We built a functional MVP in 6 weeks with authentication, recurring billing via Stripe and key integrations. We prioritized a scalable logic foundation to avoid rewrites when growth arrived.",
        results: ["Idea to production in 6 weeks", "Pre-seed round closed", "$0 → $1M ARR in year 1"],
      },
    },
  },
  {
    slug: "quantum-health",
    img: img_69438953, cat: "corp",
    metaKey: "case3_meta", tKey: "case3_t", dKey: "case3_d",
    val1: "99.9%", r1Key: "case3_r1", val2: "5 idiomas", r2Key: "case3_r2",
    stack: ["Astro", "TypeScript", "i18n", "Docker", "GCP"],
    detail: {
      es: {
        client: "Quantum Health", year: "2024", scope: "Web corporativa · Multilenguaje", duration: "10 semanas",
        challenge: "Una empresa de salud con presencia internacional necesitaba una web modular, multilenguaje y preparada para cumplir con normativas de datos sensibles.",
        solution: "Diseñamos una infraestructura HIPAA-ready, modular y en 5 idiomas, con contenido reutilizable y despliegues sin downtime.",
        results: ["99.9% de uptime", "Cobertura en 5 idiomas", "Infraestructura lista para auditorías"],
      },
      en: {
        client: "Quantum Health", year: "2024", scope: "Corporate web · Multilingual", duration: "10 weeks",
        challenge: "A health company with international presence needed a modular, multilingual site ready to comply with sensitive-data regulations.",
        solution: "We designed a HIPAA-ready, modular infrastructure in 5 languages, with reusable content and zero-downtime deployments.",
        results: ["99.9% uptime", "Coverage in 5 languages", "Audit-ready infrastructure"],
      },
    },
  },
  {
    slug: "meridian",
    img: img_967111d1, cat: "mvp",
    metaKey: "case4_meta", tKey: "case4_t", dKey: "case4_d",
    val1: "+12k", r1Key: "case4_r1", val2: "4.8★", r2Key: "case4_r2",
    stack: ["React", "Go", "PostgreSQL", "Mapbox", "Redis"],
    detail: {
      es: {
        client: "Meridian", year: "2024", scope: "MVP marketplace · Geolocalización", duration: "8 semanas",
        challenge: "Un marketplace logístico necesitaba conectar oferta y demanda en tiempo real, con pagos y ubicación en vivo.",
        solution: "Desarrollamos APIs de pagos y geolocalización en tiempo real sobre una arquitectura de alto rendimiento en Go, con caché en Redis.",
        results: ["+12k usuarios beta", "4.8★ de satisfacción", "Ubicación en vivo con baja latencia"],
      },
      en: {
        client: "Meridian", year: "2024", scope: "Marketplace MVP · Geolocation", duration: "8 weeks",
        challenge: "A logistics marketplace needed to connect supply and demand in real time, with payments and live location.",
        solution: "We built real-time payment and geolocation APIs on a high-performance Go architecture with Redis caching.",
        results: ["+12k beta users", "4.8★ satisfaction", "Low-latency live tracking"],
      },
    },
  },
  {
    slug: "northwind",
    img: img_0698f0ca, cat: "corp",
    metaKey: "case5_meta", tKey: "case5_t", dKey: "case5_d",
    val1: "+180%", r1Key: "case5_r1", val2: "0.9s", r2Key: "case5_r2",
    stack: ["Next.js", "TypeScript", "Headless CMS", "Vercel", "PostgreSQL"],
    detail: {
      es: {
        client: "Northwind", year: "2024", scope: "Web institucional · Portal inversionistas", duration: "9 semanas",
        challenge: "Una empresa industrial global necesitaba proyectar autoridad con un portal de inversionistas y sala de prensa.",
        solution: "Construimos una web institucional con presencia global, portal de inversionistas seguro y sala de prensa autoservicio, optimizada al máximo.",
        results: ["+180% en leads B2B", "TTFB de 0.9s", "Portal de inversionistas seguro"],
      },
      en: {
        client: "Northwind", year: "2024", scope: "Institutional web · Investor portal", duration: "9 weeks",
        challenge: "A global industrial company needed to project authority with an investor portal and press room.",
        solution: "We built an institutional site with global presence, a secure investor portal and a self-service press room, fully optimized.",
        results: ["+180% B2B leads", "0.9s TTFB", "Secure investor portal"],
      },
    },
  },
  {
    slug: "axiom",
    img: img_18ad70ce, cat: "mvp",
    metaKey: "case6_meta", tKey: "case6_t", dKey: "case6_d",
    val1: "8 sem", r1Key: "case6_r1", val2: "+9k", r2Key: "case6_r2",
    stack: ["React Native", "Node.js", "PostgreSQL", "Analytics", "AWS"],
    detail: {
      es: {
        client: "Axiom", year: "2023", scope: "MVP edtech · Móvil-first", duration: "8 semanas",
        challenge: "Una edtech quería validar una app de aprendizaje móvil-first con contenido modular y analítica de uso.",
        solution: "Entregamos un MVP móvil-first con contenido modular reutilizable y analítica integrada desde el día uno.",
        results: ["A beta en 8 semanas", "+9k usuarios el primer mes", "Analítica de uso en vivo"],
      },
      en: {
        client: "Axiom", year: "2023", scope: "Edtech MVP · Mobile-first", duration: "8 weeks",
        challenge: "An edtech wanted to validate a mobile-first learning app with modular content and usage analytics.",
        solution: "We delivered a mobile-first MVP with reusable modular content and analytics integrated from day one.",
        results: ["To beta in 8 weeks", "+9k users in the first month", "Live usage analytics"],
      },
    },
  },
];

export const getCaseBySlug = (slug) => CASES.find((c) => c.slug === slug);
