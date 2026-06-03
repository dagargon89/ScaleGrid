import { useEffect, useState, useRef } from "react";
import "./index.css";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(SplitText, ScrambleTextPlugin);
import logoImg from "./assets/images/logo.png";
import img_38904d3d from "./assets/images/img_38904d3d.jpg";
import img_6fa8ca8b from "./assets/images/img_6fa8ca8b.jpg";
import img_69438953 from "./assets/images/img_69438953.jpg";
import img_967111d1 from "./assets/images/img_967111d1.jpg";
import img_0698f0ca from "./assets/images/img_0698f0ca.jpg";
import img_18ad70ce from "./assets/images/img_18ad70ce.jpg";

// ── i18n ─────────────────────────────────────────────────────────────────────
const ES = {
  back:"Comparar propuestas", nav_svc:"servicios", nav_stack:"stack", nav_proc:"proceso",
  nav_work:"portafolio", nav_models:"modelos", nav_team:"equipo", nav_faq:"faq",
  nav_cta:"init_consultoria()",
  hero_tag:"// estudio_desarrollo_web · agile-studio",
  hero_title_pre:"Infraestructura digital que ",
  hero_hl:"escala sin fricciones.",
  hero_lead:"Construimos sitios corporativos premium y MVPs listos para crecer. Arquitectura sólida, despliegues veloces y dominio técnico absoluto.",
  hero_cta1:"Agenda consultoría →", hero_cta2:"Ver casos",
  stat1:"deploys", stat2:"uptime", stat3:"to_prod (MVP)",
  svc_title:"Servicios", svc_sub:"Estructuramos, optimizamos y automatizamos plataformas listas para escalar.",
  svc1_tag:"Foco 100%", svc1_title:"Sitios Web Corporativos e Institucionales",
  svc1_desc:"Desarrollo a la medida para medianas y grandes empresas que exigen presencia digital premium, segura y optimizada.",
  svc1_a:"Sitios web rápidos y estables", svc1_b:"Optimizado para aparecer en Google",
  svc1_c:"Adaptado a celulares, tablets y computadoras", svc1_d:"Imagen digital profesional y confiable",
  svc2_tag:"Alta agilidad", svc2_title:"Desarrollo de MVPs",
  svc2_desc:"Construcción ágil de productos para startups y validación de modelos de negocio, listos para el mercado en tiempo récord.",
  svc2_a:"Código preparado para crecer en el futuro", svc2_b:"Conexión con otros sistemas y herramientas",
  svc2_c:"Lanzamientos rápidos con mejoras constantes", svc2_d:"Eficiencia que reduce tus costos de mantenimiento",
  cap1_t:"Arquitectura modular", cap1_d:"Estructuras organizadas que crecen ordenadamente y son fáciles de actualizar a futuro.",
  cap2_t:"SEO técnico", cap2_d:"Optimización para que Google te encuentre fácil y aparezcas en mejores posiciones.",
  cap3_t:"Performance", cap3_d:"Carga instantánea desde cualquier lugar del mundo para que nadie abandone tu web.",
  cap4_t:"Seguridad", cap4_d:"Protección avanzada para los datos de tu empresa y clientes bajo normas internacionales.",
  cap5_t:"APIs & integraciones", cap5_d:"Conexión directa con tus sistemas de cobro, bases de datos y herramientas de venta.",
  cap6_t:"CI/CD & DevOps", cap6_d:"Actualizaciones seguras y automáticas sin que tu web deje de funcionar un solo segundo.",
  stack_title:"Stack tecnológico", stack_sub:"Herramientas modernas, probadas y elegidas por proyecto.",
  stk1:"Frontend", stk2:"Backend", stk3:"Infra", stk4:"Data & Ops",
  proc_title:"Proceso · Pipeline", proc_sub:"CI/CD de principio a fin, como las líneas del imagotipo.",
  p1_t:"Descubrimiento", p1_d:"Entendemos tus metas, definimos el proyecto y planeamos la estructura del sitio.", p1_w:"1–2 semanas",
  p2_t:"Arquitectura", p2_d:"Diseñamos la experiencia de tus usuarios y organizamos la tecnología que la soportará.", p2_w:"1–3 semanas",
  p3_t:"Sprints de build", p3_d:"Programamos el sitio por etapas, entregando avances listos para probar cada dos semanas.", p3_w:"2–8 semanas",
  p4_t:"Deploy & escala", p4_d:"Publicamos tu web, vigilamos su rendimiento y la mantenemos optimizada de forma automática.", p4_w:"continuo",
  impact1:"proyectos desplegados", impact2:"uptime garantizado",
  impact3:"crecimiento orgánico medio", impact4:"años de experiencia combinada",
  work_title:"Portafolio", work_sub:"Plataformas reales construidas para escalar.",
  filt_all:"todos", filt_corp:"corporativo", filt_mvp:"mvp",
  case1_meta:"corporate · fintech", case1_t:"Atlas Fintech — Portal institucional",
  case1_d:"Rediseño completo con SEO técnico y CMS a la medida.",
  case1_r1:"tráfico orgánico", case1_r2:"LCP",
  case2_meta:"mvp · saas", case2_t:"Vertex Labs — Plataforma SaaS",
  case2_d:"MVP con auth, billing e integraciones en 6 semanas.",
  case2_r1:"a producción", case2_r2:"ARR año 1",
  case3_meta:"corporate · health", case3_t:"Quantum Health — Web corporativa",
  case3_d:"Infraestructura HIPAA-ready, modular y multilenguaje.",
  case3_r1:"uptime", case3_r2:"cobertura",
  case4_meta:"mvp · marketplace", case4_t:"Meridian — Marketplace logístico",
  case4_d:"APIs de pagos y geolocalización en tiempo real.",
  case4_r1:"usuarios beta", case4_r2:"satisfacción",
  case5_meta:"corporate · industria", case5_t:"Northwind — Web institucional",
  case5_d:"Presencia global con portal de inversionistas y prensa.",
  case5_r1:"leads B2B", case5_r2:"TTFB",
  case6_meta:"mvp · edtech", case6_t:"Axiom — App de aprendizaje",
  case6_d:"MVP móvil-first con contenido modular y analítica.",
  case6_r1:"a beta", case6_r2:"usuarios mes 1",
  models_title:"Modelos de trabajo", models_sub:"Estructurados para mitigar el riesgo y dar visibilidad total.",
  m1_badge:"Servicio principal", m1_t:"Web Corporativa",
  m1_from:"desde", m1_d:"Proyecto a la medida llave en mano para empresas medianas y grandes.",
  m1_a:"Diseño y programación 100% personalizados", m1_b:"Optimizado para Google con panel de control para que edites tu contenido",
  m1_c:"Servidores veloces, seguros y estables", m1_d2:"Acompañamiento técnico y soporte por 90 días gratis",
  m_cta:"Cotizar proyecto",
  m2_badge:"Alta agilidad", m2_t:"MVP Sprint",
  m2_from:"desde", m2_d:"Creamos tu producto mínimo viable en semanas para que tus clientes lo prueben y atraigas inversión.",
  m2_a:"Entregas con objetivos claros y fijos en cada etapa", m2_b:"Sistema preparado para crecer sin tener que programarlo todo de nuevo",
  m2_c:"Conexión con las herramientas indispensables de tu negocio", m2_d2:"Sitio listo y publicado en un plazo de 6 a 8 semanas",
  m_cta2:"Empezar sprint",
  m3_badge:"Continuidad", m3_t:"Retainer & Consultoría",
  m3_from:"desde", m3_d:"Equipo experto a tu disposición para actualizar, mejorar y mantener al día tu plataforma.",
  m3_a:"Horas mensuales de desarrollo reservadas para tu negocio", m3_b:"Creación de nuevas funciones e integraciones según las necesites",
  m3_c:"Vigilancia constante y tiempos de respuesta rápidos garantizados", m3_d2:"Asesoría constante para tomar las mejores decisiones tecnológicas",
  m_cta3:"Agendar llamada",
  tst_title:"Testimonios", tst_sub:"Aliados estratégicos, no proveedores.",
  tst1_q:"ScaleGrid Tech no entregó un sitio, entregó una infraestructura. Su dominio técnico nos dio una autoridad que el mercado notó de inmediato.",
  tst1_w:"CTO · Atlas Fintech",
  tst2_q:"Pasamos de idea a MVP en producción en seis semanas. La velocidad sin sacrificar arquitectura nos permitió levantar la ronda.",
  tst2_w:"Founder · Vertex Labs",
  tst3_q:"Seguridad, rendimiento y un equipo que entiende el negocio. El aliado tecnológico que toda empresa seria necesita.",
  tst3_w:"Dir. Digital · Quantum Health",
  team_title:"Equipo", team_sub:"Estudio compacto y senior. Cada proyecto lo lleva quien lo construye.",
  role1:"Founder · Arquitecto", role2:"Lead Frontend", role3:"Backend & DevOps", role4:"Product Designer",
  faq_title:"Preguntas frecuentes", faq_sub:"Lo que necesitas saber antes de empezar.",
  faq1_q:"¿Cuánto tarda un sitio corporativo?",
  faq1_a:"Un sitio web a la medida toma de 4 a 10 semanas según su complejidad. Desde la fase de planeación te entregamos un calendario claro para que sepas cuándo verás avances concretos.",
  faq2_q:"¿Trabajan con startups en etapa temprana?",
  faq2_a:"Sí. Diseñamos un proceso rápido para lanzar la primera versión de tu producto. Construimos cimientos sólidos para que, cuando crezcas, puedas expandir el sistema sin perder el trabajo inicial.",
  faq3_q:"¿Quién es dueño del código?",
  faq3_a:"Tú. Al finalizar, te entregamos el 100% de la propiedad del código, los accesos a servidores y la documentación técnica. Tendrás total independencia.",
  faq4_q:"¿Ofrecen soporte después del lanzamiento?",
  faq4_a:"Sí. Todos los proyectos incluyen un periodo de garantía y soporte. Después, puedes optar por un plan mensual de mantenimiento para añadir funciones y mantener tu web al día con respuesta prioritaria.",
  faq5_q:"¿Cómo garantizan el rendimiento y la seguridad?",
  faq5_a:"Programamos tu sitio para que cargue de inmediato (lo cual beneficia tu posición en Google), protegemos tu información con seguridad avanzada y cumplimos con leyes de privacidad de datos si es necesario.",
  cta_title_pre:"¿Listo para tu próximo ", cta_title_hl:"despliegue", cta_title_post:"?",
  cta_sub:"Cuéntanos qué necesitas construir. Respondemos en menos de 24 horas hábiles con una propuesta inicial.",
  cta_b1:"Agenda una consultoría →", cta_b2:"Ver portafolio",
  contact_title:"Contacto", contact_sub:"Respuesta en menos de 24 h hábiles.",
  contact_h:"Hablemos de tu próximo despliegue.",
  contact_lead:"Cuéntanos qué necesitas construir. Te respondemos con una propuesta inicial y un estimado de tiempos.",
  contact_loc:"Ciudad de México · Remoto global",
  f_name:"Nombre", f_company:"Empresa", f_email:"Correo", f_service:"Servicio",
  f_opt1:"Web Corporativa", f_opt2:"MVP Sprint", f_opt3:"Retainer / Consultoría",
  f_budget:"Presupuesto", f_b1:"$5k – $10k", f_b2:"$10k – $25k", f_b3:"$25k+",
  f_msg:"Mensaje", f_send:"enviar_solicitud()", f_ok:"Gracias. Te contactaremos en menos de 24 h.",
  foot_desc:"// estudio de desarrollo web premium. infraestructura digital lista para escalar sin fricciones.",
  foot_c1:"servicios", foot_l1:"web_corporativa", foot_l2:"desarrollo_mvp",
  foot_l3:"modelos_trabajo", foot_l7:"stack",
  foot_c2:"estudio", foot_l4:"portafolio", foot_l5:"equipo", foot_l8:"faq", foot_l6:"contacto",
  foot_c3:"contacto", foot_brand_i:"Grid",
};

const EN = {
  back:"compare", nav_svc:"services", nav_stack:"stack", nav_proc:"process",
  nav_work:"work", nav_models:"models", nav_team:"team", nav_faq:"faq",
  nav_cta:"init_consult()",
  hero_tag:"// web_dev_studio · agile-studio",
  hero_title_pre:"Digital infrastructure that ",
  hero_hl:"scales without friction.",
  hero_lead:"We build premium corporate websites and growth-ready MVPs. Solid architecture, fast deployments, absolute technical command.",
  hero_cta1:"Book consultation →", hero_cta2:"View work",
  stat1:"deploys", stat2:"uptime", stat3:"to_prod (MVP)",
  svc_title:"Services", svc_sub:"We structure, optimize and automate platforms built to scale.",
  svc1_tag:"100% focus", svc1_title:"Corporate & Institutional Websites",
  svc1_desc:"Custom development for mid-to-large companies that demand a premium, secure and optimized digital presence.",
  svc1_a:"High-performance infrastructure", svc1_b:"Rigorous technical SEO standards",
  svc1_c:"Responsive design & data normalization", svc1_d:"Maximum corporate authority",
  svc2_tag:"High agility", svc2_title:"MVP Development",
  svc2_desc:"Agile product building for startups and business model validation, market-ready in record time.",
  svc2_a:"Scalable logic foundations", svc2_b:"Efficient API integration",
  svc2_c:"Fast, continuous deployments", svc2_d:"Drastically reduced operating costs",
  cap1_t:"Modular architecture", cap1_d:"Decoupled, scalable and maintainable systems from day one.",
  cap2_t:"Technical SEO", cap2_d:"Indexing, structured data and Core Web Vitals in the green.",
  cap3_t:"Performance", cap3_d:"Sub-second loads, smart caching and global CDN delivery.",
  cap4_t:"Security", cap4_d:"Hardening, encryption and compliance (HIPAA / GDPR ready).",
  cap5_t:"APIs & integrations", cap5_d:"We connect payments, CRMs, ERPs and third-party services seamlessly.",
  cap6_t:"CI/CD & DevOps", cap6_d:"Automated pipelines, monitoring and zero-downtime deployments.",
  stack_title:"Tech stack", stack_sub:"Modern, proven tools chosen per project.",
  stk1:"Frontend", stk2:"Backend", stk3:"Infra", stk4:"Data & Ops",
  proc_title:"Process · Pipeline", proc_sub:"End-to-end CI/CD, like the lines of our logo.",
  p1_t:"Discovery", p1_d:"Business, architecture and measurable goals.", p1_w:"1–2 weeks",
  p2_t:"Architecture", p2_d:"Modular structure, data model and experience.", p2_w:"1–3 weeks",
  p3_t:"Build sprints", p3_d:"Iterative development with per-sprint deliverables.", p3_w:"2–8 weeks",
  p4_t:"Deploy & scale", p4_d:"Automated CI/CD, monitoring and optimization.", p4_w:"continuous",
  impact1:"projects deployed", impact2:"guaranteed uptime",
  impact3:"avg organic growth", impact4:"years combined experience",
  work_title:"Work", work_sub:"Real platforms built to scale.",
  filt_all:"all", filt_corp:"corporate", filt_mvp:"mvp",
  case1_meta:"corporate · fintech", case1_t:"Atlas Fintech — Institutional Portal",
  case1_d:"Full redesign with technical SEO and custom CMS.",
  case1_r1:"organic traffic", case1_r2:"LCP",
  case2_meta:"mvp · saas", case2_t:"Vertex Labs — SaaS Platform",
  case2_d:"MVP with auth, billing and integrations in 6 weeks.",
  case2_r1:"to production", case2_r2:"ARR year 1",
  case3_meta:"corporate · health", case3_t:"Quantum Health — Corporate Web",
  case3_d:"HIPAA-ready, modular, multilingual infrastructure.",
  case3_r1:"uptime", case3_r2:"coverage",
  case4_meta:"mvp · marketplace", case4_t:"Meridian — Logistics Marketplace",
  case4_d:"Real-time payment and geolocation APIs.",
  case4_r1:"beta users", case4_r2:"satisfaction",
  case5_meta:"corporate · industry", case5_t:"Northwind — Institutional Web",
  case5_d:"Global presence with investor and press portal.",
  case5_r1:"B2B leads", case5_r2:"TTFB",
  case6_meta:"mvp · edtech", case6_t:"Axiom — Learning App",
  case6_d:"Mobile-first MVP with modular content and analytics.",
  case6_r1:"to beta", case6_r2:"users month 1",
  models_title:"Engagement models", models_sub:"Choose the model that fits your phase.",
  m1_badge:"Core service", m1_t:"Corporate Web",
  m1_from:"from", m1_d:"Turnkey custom project for mid-to-large companies.",
  m1_a:"Full-custom design & development", m1_b:"Technical SEO + CMS",
  m1_c:"High-performance infra", m1_d2:"90-day post-launch support",
  m_cta:"Quote project",
  m2_badge:"High agility", m2_t:"MVP Sprint",
  m2_from:"from", m2_d:"From idea to production in weeks, ready to validate and raise capital.",
  m2_a:"Fixed sprint scope", m2_b:"Scalable logic foundation",
  m2_c:"Key API integration", m2_d2:"Deploy in 6–8 weeks",
  m_cta2:"Start sprint",
  m3_badge:"Continuity", m3_t:"Retainer & Consulting",
  m3_from:"from", m3_d:"Dedicated team for continuous evolution, optimization and support.",
  m3_a:"Monthly engineering hours", m3_b:"Improvements and new features",
  m3_c:"Monitoring and SLA", m3_d2:"Architecture consulting",
  m_cta3:"Schedule a call",
  tst_title:"Testimonials", tst_sub:"Strategic allies, not vendors.",
  tst1_q:"ScaleGrid Tech didn't deliver a website, they delivered infrastructure. Their technical mastery gave us an authority the market noticed immediately.",
  tst1_w:"CTO · Atlas Fintech",
  tst2_q:"We went from idea to MVP in production in six weeks. The speed without sacrificing architecture allowed us to close our round.",
  tst2_w:"Founder · Vertex Labs",
  tst3_q:"Security, performance, and a team that understands the business. The technology partner every serious company needs.",
  tst3_w:"Digital Director · Quantum Health",
  team_title:"Team", team_sub:"Compact, senior studio. Every project is led by the person who builds it.",
  role1:"Founder · Architect", role2:"Lead Frontend", role3:"Backend & DevOps", role4:"Product Designer",
  faq_title:"FAQ", faq_sub:"What you need to know before starting.",
  faq1_q:"How long does a corporate website take?",
  faq1_a:"A custom corporate site typically takes 4–10 weeks depending on scope, number of templates and integrations. During discovery we deliver a sprint-milestoned timeline.",
  faq2_q:"Do you work with early-stage startups?",
  faq2_a:"Yes. Our MVP Sprint model is designed to validate ideas fast: we build a scalable logical foundation that won't need rewriting when growth arrives.",
  faq3_q:"Who owns the code?",
  faq3_a:"You do. At project close we deliver 100% of the source code, documentation and infrastructure access. No lock-in.",
  faq4_q:"Do you offer post-launch support?",
  faq4_a:"Every project includes a support period. Afterwards you can continue with a monthly Retainer for evolution, monitoring and new features with SLA.",
  faq5_q:"How do you ensure performance and security?",
  faq5_a:"We apply rigorous standards: Core Web Vitals in the green, hardening, encryption, CI/CD with automated tests and continuous monitoring. Designed for HIPAA/GDPR compliance when applicable.",
  cta_title_pre:"Ready for your next ", cta_title_hl:"deploy", cta_title_post:"?",
  cta_sub:"Tell us what you need to build. We respond within 24 business hours with an initial proposal.",
  cta_b1:"Book a consultation →", cta_b2:"View portfolio",
  contact_title:"Contact", contact_sub:"Response in under 24 business hours.",
  contact_h:"Let's talk about your next deploy.",
  contact_lead:"Tell us what you need to build. We'll respond with an initial proposal and timeline estimate.",
  contact_loc:"Mexico City · Remote global",
  f_name:"Name", f_company:"Company", f_email:"Email", f_service:"Service",
  f_opt1:"Corporate Web", f_opt2:"MVP Sprint", f_opt3:"Retainer / Consulting",
  f_budget:"Budget", f_b1:"$5k – $10k", f_b2:"$10k – $25k", f_b3:"$25k+",
  f_msg:"Message", f_send:"send_request()", f_ok:"Thanks. We'll reach out within 24 h.",
  foot_desc:"// premium web development studio. digital infrastructure ready to scale without friction.",
  foot_c1:"services", foot_l1:"corporate_web", foot_l2:"mvp_dev",
  foot_l3:"engagement_models", foot_l7:"stack",
  foot_c2:"studio", foot_l4:"portfolio", foot_l5:"team", foot_l8:"faq", foot_l6:"contact",
  foot_c3:"contact", foot_brand_i:"Grid",
};

// Portfolio cases data
const CASES = [
  { img: img_38904d3d, cat: "corp", metaKey: "case1_meta", tKey: "case1_t", dKey: "case1_d", val1: "+214%", r1Key: "case1_r1", val2: "1.2s", r2Key: "case1_r2" },
  { img: img_6fa8ca8b, cat: "mvp",  metaKey: "case2_meta", tKey: "case2_t", dKey: "case2_d", val1: "6 sem", r1Key: "case2_r1", val2: "$0→1M", r2Key: "case2_r2" },
  { img: img_69438953, cat: "corp", metaKey: "case3_meta", tKey: "case3_t", dKey: "case3_d", val1: "99.9%", r1Key: "case3_r1", val2: "5 idiomas", r2Key: "case3_r2" },
  { img: img_967111d1, cat: "mvp",  metaKey: "case4_meta", tKey: "case4_t", dKey: "case4_d", val1: "+12k", r1Key: "case4_r1", val2: "4.8★", r2Key: "case4_r2" },
  { img: img_0698f0ca, cat: "corp", metaKey: "case5_meta", tKey: "case5_t", dKey: "case5_d", val1: "+180%", r1Key: "case5_r1", val2: "0.9s", r2Key: "case5_r2" },
  { img: img_18ad70ce, cat: "mvp",  metaKey: "case6_meta", tKey: "case6_t", dKey: "case6_d", val1: "8 sem", r1Key: "case6_r1", val2: "+9k", r2Key: "case6_r2" },
];

const FAQ_DATA = [
  { q: "faq1_q", a: "faq1_a", num: "Q1" },
  { q: "faq2_q", a: "faq2_a", num: "Q2" },
  { q: "faq3_q", a: "faq3_a", num: "Q3" },
  { q: "faq4_q", a: "faq4_a", num: "Q4" },
  { q: "faq5_q", a: "faq5_a", num: "Q5" },
];

// ── App ───────────────────────────────────────────────────────────────────────
function App() {
  const lang = "es";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [openFaq, setOpenFaq] = useState(null);
  const [formOk, setFormOk] = useState(false);
  const heroTitleRef = useRef(null);
  const heroLeadRef = useRef(null);
  const prevLeadTextRef = useRef("");
  const heroRef = useRef(null);
  const ctaBtnRef = useRef(null);

  const dict = ES;
  const T = (key) => dict[key] || ES[key] || key;

  // Set html lang attr
  useEffect(() => {
    document.documentElement.lang = "es";
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal, .pnode").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Animated counters
  useEffect(() => {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        cio.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const decimals = (String(target).split(".")[1] || "").length;
        const dur = 1400; const t0 = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toFixed(decimals) + suffix;
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(c => cio.observe(c));
    return () => cio.disconnect();
  }, []);

  // Scroll-spy nav
  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id], main div[id]")];
    const navlinks = document.querySelectorAll(".navlinks a");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const id = en.target.id;
          navlinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  // GSAP Hero Title Reveal Animation
  useEffect(() => {
    if (!heroTitleRef.current) return;

    // Set container to visible
    gsap.set(heroTitleRef.current, { opacity: 1 });

    // Split text into words (wrapped in span tags)
    const split = new SplitText(heroTitleRef.current, {
      type: "words",
      wordsClass: "split-word split-word++",
      tag: "span"
    });

    // Animate words
    const animation = gsap.from(split.words, {
      y: -100,
      opacity: 0,
      rotation: "random(-80, 80)",
      stagger: 0.1,
      duration: 1,
      ease: "back.out(1.7)"
    });

    // Cleanup
    return () => {
      animation.kill();
      split.revert();
    };
  }, []);

  // GSAP Hero Lead Scramble Animation
  useEffect(() => {
    if (!heroLeadRef.current) return;

    // To ensure character-by-character transition from old text,
    // temporarily restore the old text in the DOM before animating.
    if (prevLeadTextRef.current) {
      heroLeadRef.current.innerText = prevLeadTextRef.current;
    }

    const animation = gsap.to(heroLeadRef.current, {
      scrambleText: {
        text: T("hero_lead"),
        chars: "upperAndLowerCase",
        revealDelay: 0.1,
        tweenLength: true
      },
      ease: "power2.out",
      duration: 3.2
    });

    // Save current text for the next trigger
    prevLeadTextRef.current = T("hero_lead");

    return () => {
      animation.kill();
    };
  }, []);

  // GSAP Mouse Follower for Hero Button
  useEffect(() => {
    if (!ctaBtnRef.current || !heroRef.current) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    const btn = ctaBtnRef.current;
    const hero = heroRef.current;

    const xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "power3" });

    const onMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const currentX = gsap.getProperty(btn, "x") || 0;
      const currentY = gsap.getProperty(btn, "y") || 0;

      const origLeft = rect.left - currentX;
      const origTop = rect.top - currentY;
      const origCenterX = origLeft + rect.width / 2;
      const origCenterY = origTop + rect.height / 2;

      const targetX = e.clientX - origCenterX;
      const targetY = e.clientY - origCenterY;

      xTo(targetX);
      yTo(targetY);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    hero.addEventListener("mousemove", onMouseMove);
    hero.addEventListener("mouseleave", onMouseLeave);

    return () => {
      hero.removeEventListener("mousemove", onMouseMove);
      hero.removeEventListener("mouseleave", onMouseLeave);
      gsap.set(btn, { clearProps: "x,y" });
    };
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormOk(true);
  };

  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      {/* ── HEADER ── */}
      <header id="top">
        <div className="wrap nav">
          <a className="brand" href="#top">
            <img src={logoImg} alt="ScaleGrid Tech" />
            <b>Scale<i>Grid</i> Tech</b>
          </a>
          <nav className="navlinks">
            <a href="#servicios">{T("nav_svc")}</a>
            <a href="#stack">{T("nav_stack")}</a>
            <a href="#proceso">{T("nav_proc")}</a>
            <a href="#portafolio">{T("nav_work")}</a>
            <a href="#modelos">{T("nav_models")}</a>
            <a href="#equipo">{T("nav_team")}</a>
            <a href="#faq">{T("nav_faq")}</a>
          </nav>
          <div className="nav-right">
            <a href="#contacto" className="btn btn-primary">{T("nav_cta")}</a>
            <button className="menu-toggle" onClick={() => setDrawerOpen(true)} aria-label="Menú">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE DRAWER ── */}
      <div className={`drawer${drawerOpen ? " open" : ""}`} id="drawer">
        <div className="dtop">
          <a className="brand" href="#top" onClick={closeDrawer}>
            <img src={logoImg} alt="ScaleGrid Tech" />
            <b>Scale<i>Grid</i> Tech</b>
          </a>
          <button className="dclose" onClick={closeDrawer} aria-label="Cerrar">✕</button>
        </div>
        <a href="#servicios" onClick={closeDrawer}><span>01</span><span>{T("nav_svc")}</span></a>
        <a href="#stack" onClick={closeDrawer}><span>02</span><span>{T("nav_stack")}</span></a>
        <a href="#proceso" onClick={closeDrawer}><span>03</span><span>{T("nav_proc")}</span></a>
        <a href="#portafolio" onClick={closeDrawer}><span>04</span><span>{T("nav_work")}</span></a>
        <a href="#modelos" onClick={closeDrawer}><span>05</span><span>{T("nav_models")}</span></a>
        <a href="#equipo" onClick={closeDrawer}><span>06</span><span>{T("nav_team")}</span></a>
        <a href="#faq" onClick={closeDrawer}><span>07</span><span>{T("nav_faq")}</span></a>
        <a href="#contacto" className="btn btn-primary dbtn" onClick={closeDrawer}>{T("nav_cta")}</a>
      </div>

      <main>
        {/* ── HERO ── */}
        <section ref={heroRef} className="hero">
          <div className="grid"></div>
          <div className="glow"></div>
          <div className="wrap hero-inner">
            <div className="hero-left">
              <span className="tagline">{T("hero_tag")}</span>
              <h1 ref={heroTitleRef} style={{ opacity: 0 }}>{T("hero_title_pre")}<span className="hl">{T("hero_hl")}</span></h1>
              <p className="lead" ref={heroLeadRef}>{T("hero_lead")}</p>
              <div className="hero-cta">
                <a ref={ctaBtnRef} href="#contacto" className="btn btn-primary">{T("hero_cta1")}</a>
              </div>

            </div>
            <div className="hero-right">
              <div className="hero-visual">
                <div className="ring r1"></div>
                <div className="ring r2"></div>
                <span className="chip a">CI/CD ✓ deploy</span>
                <span className="chip b">99.9% uptime</span>
                <span className="chip c">API · scale</span>
                <img src={logoImg} alt="ScaleGrid Tech Dragon" />
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST MARQUEE ── */}
        <div className="trust">
          <div className="row" id="marq">
            <span>NORTHWIND</span><span>VERTEX LABS</span><span>ATLAS FINTECH</span>
            <span>QUANTUM HEALTH</span><span>MERIDIAN</span><span>AXIOM</span><span>NOVADATA</span>
            <span>NORTHWIND</span><span>VERTEX LABS</span><span>ATLAS FINTECH</span>
            <span>QUANTUM HEALTH</span><span>MERIDIAN</span><span>AXIOM</span><span>NOVADATA</span>
          </div>
        </div>

        {/* ── SERVICES ── */}
        <section className="sec" id="servicios">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 01 ]</span>
              <h2>{T("svc_title")}</h2>
              <span className="sub">{T("svc_sub")}</span>
            </div>
            <div className="svc-grid">
              <div className="svc primary reveal">
                <div className="top"><span className="num">SVC_01</span><span className="tag">{T("svc1_tag")}</span></div>
                <h3>{T("svc1_title")}</h3>
                <p>{T("svc1_desc")}</p>
                <ul>
                  <li>{T("svc1_a")}</li>
                  <li>{T("svc1_b")}</li>
                  <li>{T("svc1_c")}</li>
                  <li>{T("svc1_d")}</li>
                </ul>
              </div>
              <div className="svc secondary reveal">
                <div className="top"><span className="num">SVC_02</span><span className="tag">{T("svc2_tag")}</span></div>
                <h3>{T("svc2_title")}</h3>
                <p>{T("svc2_desc")}</p>
                <ul>
                  <li>{T("svc2_a")}</li>
                  <li>{T("svc2_b")}</li>
                  <li>{T("svc2_c")}</li>
                  <li>{T("svc2_d")}</li>
                </ul>
              </div>
            </div>
            {/* CAPABILITIES */}
            <div className="caps">
              <div className="cap reveal"><span className="k">cap_01</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></div><h4>{T("cap1_t")}</h4><p>{T("cap1_d")}</p></div>
              <div className="cap reveal"><span className="k">cap_02</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></div><h4>{T("cap2_t")}</h4><p>{T("cap2_d")}</p></div>
              <div className="cap reveal"><span className="k">cap_03</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg></div><h4>{T("cap3_t")}</h4><p>{T("cap3_d")}</p></div>
              <div className="cap reveal"><span className="k">cap_04</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><h4>{T("cap4_t")}</h4><p>{T("cap4_d")}</p></div>
              <div className="cap reveal"><span className="k">cap_05</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg></div><h4>{T("cap5_t")}</h4><p>{T("cap5_d")}</p></div>
              <div className="cap reveal"><span className="k">cap_06</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.2-8.5"/><path d="M21 3v6h-6"/></svg></div><h4>{T("cap6_t")}</h4><p>{T("cap6_d")}</p></div>
            </div>
          </div>
        </section>

        {/* ── STACK ── */}
        <section className="sec" id="stack">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 02 ]</span>
              <h2>{T("stack_title")}</h2>
              <span className="sub">{T("stack_sub")}</span>
            </div>
            <div className="stack-grid">
              <div className="stk reveal"><span className="lbl">{T("stk1")}</span><ul><li>React / Next.js<span>SSR</span></li><li>TypeScript<span>type-safe</span></li><li>Astro<span>static</span></li><li>Tailwind<span>UI</span></li></ul></div>
              <div className="stk reveal"><span className="lbl">{T("stk2")}</span><ul><li>Node.js<span>API</span></li><li>Python<span>data</span></li><li>Go<span>perf</span></li><li>PostgreSQL<span>SQL</span></li></ul></div>
              <div className="stk reveal"><span className="lbl">{T("stk3")}</span><ul><li>AWS / GCP<span>cloud</span></li><li>Docker<span>containers</span></li><li>Kubernetes<span>orchestr.</span></li><li>Cloudflare<span>edge</span></li></ul></div>
              <div className="stk reveal"><span className="lbl">{T("stk4")}</span><ul><li>GitHub Actions<span>ci/cd</span></li><li>Terraform<span>iac</span></li><li>Grafana<span>monitor</span></li><li>Redis<span>cache</span></li></ul></div>
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="sec" id="proceso">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 03 ]</span>
              <h2>{T("proc_title")}</h2>
              <span className="sub">{T("proc_sub")}</span>
            </div>
            <div className="pipe">
              <div className="pnode reveal"><div className="step">01_DISCOVERY</div><div className="bar"><i></i></div><h3>{T("p1_t")}</h3><p>{T("p1_d")}</p><span className="dur">{T("p1_w")}</span></div>
              <div className="pnode reveal"><div className="step">02_DESIGN</div><div className="bar"><i></i></div><h3>{T("p2_t")}</h3><p>{T("p2_d")}</p><span className="dur">{T("p2_w")}</span></div>
              <div className="pnode reveal"><div className="step">03_BUILD</div><div className="bar"><i></i></div><h3>{T("p3_t")}</h3><p>{T("p3_d")}</p><span className="dur">{T("p3_w")}</span></div>
              <div className="pnode reveal"><div className="step">04_DEPLOY</div><div className="bar"><i></i></div><h3>{T("p4_t")}</h3><p>{T("p4_d")}</p><span className="dur">{T("p4_w")}</span></div>
            </div>
          </div>
        </section>

        {/* ── STATS BAND ── */}
        <div className="stats">
          <div className="wrap"><div className="stats-grid">
            <div className="stat reveal"><div className="n" data-count="80" data-suffix="+">0</div><div className="l">{T("impact1")}</div></div>
            <div className="stat reveal"><div className="n" data-count="99.9" data-suffix="%">0</div><div className="l">{T("impact2")}</div></div>
            <div className="stat reveal"><div className="n" data-count="214" data-suffix="%">0</div><div className="l">{T("impact3")}</div></div>
            <div className="stat reveal"><div className="n" data-count="12" data-suffix="+">0</div><div className="l">{T("impact4")}</div></div>
          </div></div>
        </div>

        {/* ── PORTFOLIO ── */}
        <section className="sec" id="portafolio">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 04 ]</span>
              <h2>{T("work_title")}</h2>
              <span className="sub">{T("work_sub")}</span>
            </div>
            <div className="filterbar reveal">
              <button className={activeFilter === "all" ? "on" : ""} onClick={() => setActiveFilter("all")}>{T("filt_all")}</button>
              <button className={activeFilter === "corp" ? "on" : ""} onClick={() => setActiveFilter("corp")}>{T("filt_corp")}</button>
              <button className={activeFilter === "mvp" ? "on" : ""} onClick={() => setActiveFilter("mvp")}>{T("filt_mvp")}</button>
            </div>
            <div className="work-grid" id="workGrid">
              {CASES.map((c, i) => (
                <div key={i} className={`case reveal${activeFilter !== "all" && activeFilter !== c.cat ? " hide" : ""}`} data-cat={c.cat}>
                  <div className="thumb" style={{backgroundImage: `url(${c.img})`}}>
                    <span className="pill">{T(c.metaKey)}</span>
                  </div>
                  <div className="body">
                    <h3>{T(c.tKey)}</h3>
                    <p>{T(c.dKey)}</p>
                    <div className="res">
                      <div><b>{c.val1}</b><span>{T(c.r1Key)}</span></div>
                      <div><b>{c.val2}</b><span>{T(c.r2Key)}</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ENGAGEMENT MODELS ── */}
        <section className="sec" id="modelos">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 05 ]</span>
              <h2>{T("models_title")}</h2>
              <span className="sub">{T("models_sub")}</span>
            </div>
            <div className="model-grid">
              <div className="model feat reveal">
                <span className="badge">{T("m1_badge")}</span>
                <h3>{T("m1_t")}</h3>
                <div className="price"><span>{T("m1_from")}</span> <b>$8k</b> USD</div>
                <p className="desc">{T("m1_d")}</p>
                <ul>
                  <li>{T("m1_a")}</li>
                  <li>{T("m1_b")}</li>
                  <li>{T("m1_c")}</li>
                  <li>{T("m1_d2")}</li>
                </ul>
                <a href="#contacto" className="btn btn-primary mbtn">{T("m_cta")}</a>
              </div>
              <div className="model reveal">
                <span className="badge">{T("m2_badge")}</span>
                <h3>{T("m2_t")}</h3>
                <div className="price"><span>{T("m2_from")}</span> <b>$5k</b> USD</div>
                <p className="desc">{T("m2_d")}</p>
                <ul>
                  <li>{T("m2_a")}</li>
                  <li>{T("m2_b")}</li>
                  <li>{T("m2_c")}</li>
                  <li>{T("m2_d2")}</li>
                </ul>
                <a href="#contacto" className="btn btn-ghost mbtn">{T("m_cta2")}</a>
              </div>
              <div className="model reveal">
                <span className="badge">{T("m3_badge")}</span>
                <h3>{T("m3_t")}</h3>
                <div className="price"><span>{T("m3_from")}</span> <b>$2k</b> USD/mes</div>
                <p className="desc">{T("m3_d")}</p>
                <ul>
                  <li>{T("m3_a")}</li>
                  <li>{T("m3_b")}</li>
                  <li>{T("m3_c")}</li>
                  <li>{T("m3_d2")}</li>
                </ul>
                <a href="#contacto" className="btn btn-ghost mbtn">{T("m_cta3")}</a>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="sec">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 06 ]</span>
              <h2>{T("tst_title")}</h2>
              <span className="sub">{T("tst_sub")}</span>
            </div>
            <div className="tst-grid">
              <div className="tst reveal"><p className="q">{T("tst1_q")}</p><div className="who"><div className="av">CM</div><div><b>Carla Méndez</b><span>{T("tst1_w")}</span></div></div></div>
              <div className="tst reveal"><p className="q">{T("tst2_q")}</p><div className="who"><div className="av">JR</div><div><b>Javier Ruiz</b><span>{T("tst2_w")}</span></div></div></div>
              <div className="tst reveal"><p className="q">{T("tst3_q")}</p><div className="who"><div className="av">LT</div><div><b>Laura Torres</b><span>{T("tst3_w")}</span></div></div></div>
            </div>
          </div>
        </section>

        {/* ── TEAM ── */}
        <section className="sec" id="equipo">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 07 ]</span>
              <h2>{T("team_title")}</h2>
              <span className="sub">{T("team_sub")}</span>
            </div>
            <div className="team-grid">
              <div className="mem reveal"><div className="ph"><img src={logoImg} alt="" /></div><h3>Diego Salinas</h3><div className="role">{T("role1")}</div><div className="id">usr_001</div></div>
              <div className="mem reveal"><div className="ph"><img src={logoImg} alt="" /></div><h3>Mariana Ortiz</h3><div className="role">{T("role2")}</div><div className="id">usr_002</div></div>
              <div className="mem reveal"><div className="ph"><img src={logoImg} alt="" /></div><h3>Andrés Lima</h3><div className="role">{T("role3")}</div><div className="id">usr_003</div></div>
              <div className="mem reveal"><div className="ph"><img src={logoImg} alt="" /></div><h3>Sofía Navarro</h3><div className="role">{T("role4")}</div><div className="id">usr_004</div></div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="sec" id="faq">
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 08 ]</span>
              <h2>{T("faq_title")}</h2>
              <span className="sub">{T("faq_sub")}</span>
            </div>
            <div className="faq reveal">
              {FAQ_DATA.map((item, idx) => (
                <div key={idx} className={`qa${openFaq === idx ? " open" : ""}`}>
                  <button onClick={() => toggleFaq(idx)}>
                    <span><span className="qmark">{item.num}</span> <span>{T(item.q)}</span></span>
                    <span className="ico"></span>
                  </button>
                  <div className="ans" style={openFaq === idx ? {maxHeight: "400px"} : {maxHeight: null}}>
                    <p>{T(item.a)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BAND ── */}
        <section className="cta">
          <div className="glow"></div>
          <div className="wrap cta-inner reveal">
            <h2>{T("cta_title_pre")}<span className="hl">{T("cta_title_hl")}</span>{T("cta_title_post")}</h2>
            <p>{T("cta_sub")}</p>
            <div className="row">
              <a href="#contacto" className="btn btn-primary">{T("cta_b1")}</a>
              <a href="#portafolio" className="btn btn-ghost">{T("cta_b2")}</a>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="sec" id="contacto" style={{borderBottom: 0}}>
          <div className="wrap sec-inner">
            <div className="sechead reveal">
              <span className="idx">[ 09 ]</span>
              <h2>{T("contact_title")}</h2>
              <span className="sub">{T("contact_sub")}</span>
            </div>
            <div className="contact-grid">
              <div className="contact-l reveal">
                <h2>{T("contact_h")}</h2>
                <p className="lead">{T("contact_lead")}</p>
                <div className="cinfo">
                  <div className="row"><span className="ic">@</span>hola@scalegrid.studio</div>
                  <div className="row"><span className="ic">#</span>+52 (55) 0000 0000</div>
                  <div className="row"><span className="ic">⊚</span><span>{T("contact_loc")}</span></div>
                  <div className="row"><span className="ic">↗</span>linkedin.com/company/scalegrid</div>
                </div>
              </div>
              <form className="reveal" onSubmit={handleFormSubmit}>
                <div className="two">
                  <div className="field"><label>{T("f_name")}</label><input required type="text" placeholder="jane_doe" /></div>
                  <div className="field"><label>{T("f_company")}</label><input type="text" placeholder="acme_inc" /></div>
                </div>
                <div className="field"><label>{T("f_email")}</label><input required type="email" placeholder="jane@acme.com" /></div>
                <div className="two">
                  <div className="field"><label>{T("f_service")}</label>
                    <select>
                      <option>{T("f_opt1")}</option>
                      <option>{T("f_opt2")}</option>
                      <option>{T("f_opt3")}</option>
                    </select>
                  </div>
                  <div className="field"><label>{T("f_budget")}</label>
                    <select>
                      <option>{T("f_b1")}</option>
                      <option>{T("f_b2")}</option>
                      <option>{T("f_b3")}</option>
                    </select>
                  </div>
                </div>
                <div className="field"><label>{T("f_msg")}</label><textarea placeholder="// describe tu proyecto"></textarea></div>
                {!formOk && <button type="submit" className="btn btn-primary" style={{justifyContent: "center"}}>{T("f_send")}</button>}
                {formOk && <div className="ok" id="ok">✓ <span>{T("f_ok")}</span></div>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <a href="index.html" className="backlink">← <span>{T("back")}</span></a>

      {/* ── FOOTER ── */}
      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="brand">
                <img src={logoImg} style={{width: "32px"}} alt="" />
                <b>Scale<i style={{color: "var(--mint)", fontStyle: "normal"}}>Grid</i> Tech</b>
              </div>
              <p className="fdesc">{T("foot_desc")}</p>
            </div>
            <div className="foot-cols">
              <div className="foot-col">
                <h4>{T("foot_c1")}</h4>
                <a href="#servicios">{T("foot_l1")}</a>
                <a href="#servicios">{T("foot_l2")}</a>
                <a href="#modelos">{T("foot_l3")}</a>
                <a href="#stack">{T("foot_l7")}</a>
              </div>
              <div className="foot-col">
                <h4>{T("foot_c2")}</h4>
                <a href="#portafolio">{T("foot_l4")}</a>
                <a href="#equipo">{T("foot_l5")}</a>
                <a href="#faq">{T("foot_l8")}</a>
                <a href="#contacto">{T("foot_l6")}</a>
              </div>
              <div className="foot-col">
                <h4>{T("foot_c3")}</h4>
                <a href="mailto:hola@scalegrid.studio">hola@scalegrid.studio</a>
                <a href="#contacto">+52 (55) 0000 0000</a>
                <a href="#contacto">linkedin ↗</a>
              </div>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 ScaleGrid Tech Studio — Confidencial</span>
            <span>// Deep Slate &amp; Emerald · Modular Pipeline Dragon</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
