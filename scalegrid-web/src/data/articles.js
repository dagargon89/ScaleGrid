// Seed blog content. These act as a static fallback; when the CodeIgniter 4
// API is reachable, lib/api.js fetches live articles and the app uses those
// instead (falling back to this list on any error).
export const ARTICLES = [
  {
    slug: "arquitectura-modular-que-escala",
    cat: "arquitectura",
    date: "2026-06-12",
    readMin: 6,
    author: "ScaleGrid Tech",
    cover: null,
    es: {
      title: "Arquitectura modular: por qué tu sitio debe crecer sin reescribirse",
      excerpt: "La mayoría de los sitios se vuelven inmantenibles porque nacieron sin estructura. Aquí explico cómo diseñar módulos que escalan.",
      body: [
        "Cuando un proyecto empieza, todo cabe en un archivo. El problema aparece seis meses después, cuando cada cambio rompe tres cosas y nadie recuerda por qué. La causa casi siempre es la misma: el sitio nació sin una arquitectura pensada para crecer.",
        "Una arquitectura modular divide el sistema en piezas con responsabilidades claras. Cada módulo hace una cosa, expone una interfaz y no conoce los detalles internos de los demás. Así, agregar una función nueva no obliga a tocar todo lo demás.",
        "En la práctica esto significa: componentes reutilizables, una capa de datos separada de la presentación y contratos explícitos entre partes. El costo inicial es un poco mayor; el ahorro a lo largo de la vida del proyecto es enorme.",
        "La regla que sigo: si un cambio de negocio te obliga a modificar código en cinco lugares distintos, tu arquitectura te está cobrando intereses. Refactoriza antes de que la deuda te alcance.",
      ],
    },
    en: {
      title: "Modular architecture: why your site should grow without rewrites",
      excerpt: "Most sites become unmaintainable because they were born without structure. Here's how to design modules that scale.",
      body: [
        "When a project starts, everything fits in one file. The problem shows up six months later, when every change breaks three things and nobody remembers why. The cause is almost always the same: the site was born without an architecture built to grow.",
        "A modular architecture splits the system into pieces with clear responsibilities. Each module does one thing, exposes an interface and doesn't know the internals of the others. So adding a new feature doesn't force you to touch everything else.",
        "In practice this means: reusable components, a data layer separated from presentation, and explicit contracts between parts. The upfront cost is slightly higher; the savings over the project's life are enormous.",
        "The rule I follow: if a business change forces you to edit code in five different places, your architecture is charging you interest. Refactor before the debt catches up.",
      ],
    },
  },
  {
    slug: "core-web-vitals-en-verde",
    cat: "performance",
    date: "2026-05-28",
    readMin: 5,
    author: "ScaleGrid Tech",
    cover: null,
    es: {
      title: "Core Web Vitals en verde: qué mueve realmente la aguja",
      excerpt: "No todo optimizar es igual. Estas son las tres métricas que Google mira y qué hacer con cada una.",
      body: [
        "Google mide la experiencia real de tus usuarios con tres métricas: LCP (qué tan rápido aparece el contenido principal), INP (qué tan ágil responde a interacciones) y CLS (qué tan estable es el diseño al cargar).",
        "El error común es optimizar a ciegas. Antes de tocar nada, mide con datos de campo, no solo de laboratorio. Un sitio puede verse perfecto en tu máquina y ser lento en un celular de gama media con red 4G.",
        "Para LCP: sirve las imágenes en el tamaño correcto, usa formatos modernos y prioriza el recurso crítico. Para INP: reduce el JavaScript que bloquea el hilo principal. Para CLS: reserva el espacio de imágenes y anuncios antes de que carguen.",
        "Tener las tres en verde no es vanidad técnica: se traduce en mejor posicionamiento y menos gente que abandona antes de ver tu contenido.",
      ],
    },
    en: {
      title: "Core Web Vitals in the green: what actually moves the needle",
      excerpt: "Not all optimization is equal. These are the three metrics Google looks at and what to do with each.",
      body: [
        "Google measures your users' real experience with three metrics: LCP (how fast the main content appears), INP (how responsive it is to interactions) and CLS (how stable the layout is while loading).",
        "The common mistake is optimizing blindly. Before touching anything, measure with field data, not just lab data. A site can look perfect on your machine and be slow on a mid-range phone on 4G.",
        "For LCP: serve images at the right size, use modern formats and prioritize the critical resource. For INP: reduce JavaScript that blocks the main thread. For CLS: reserve space for images and ads before they load.",
        "Getting all three green isn't technical vanity: it translates into better rankings and fewer people leaving before they see your content.",
      ],
    },
  },
  {
    slug: "mvp-sin-deuda-tecnica",
    cat: "producto",
    date: "2026-05-09",
    readMin: 7,
    author: "ScaleGrid Tech",
    cover: null,
    es: {
      title: "Cómo construir un MVP rápido sin heredar deuda técnica",
      excerpt: "Velocidad y calidad no están peleadas. La clave está en qué recortas y qué nunca negocias.",
      body: [
        "Un MVP no es una excusa para escribir código descartable. Es la primera versión de algo que, si funciona, vas a hacer crecer. Confundir 'mínimo' con 'improvisado' es la trampa más cara del ecosistema startup.",
        "Lo que sí puedes recortar en un MVP: features secundarias, casos borde raros, personalización excesiva, dashboards internos. Nada de esto valida tu hipótesis de negocio.",
        "Lo que nunca negocio: el modelo de datos, la autenticación y los límites del sistema. Estas son las decisiones que, si las tomas mal, te obligan a reescribir todo cuando crezcas.",
        "El MVP correcto se ve simple por fuera y es sólido por dentro. Entregar en semanas y poder escalar después no es magia: es decidir bien qué es 'mínimo' y qué es 'viable'.",
      ],
    },
    en: {
      title: "How to build a fast MVP without inheriting technical debt",
      excerpt: "Speed and quality aren't enemies. The key is what you cut and what you never negotiate.",
      body: [
        "An MVP is not an excuse to write throwaway code. It's the first version of something that, if it works, you'll grow. Confusing 'minimum' with 'improvised' is the most expensive trap in the startup ecosystem.",
        "What you can cut in an MVP: secondary features, rare edge cases, excessive customization, internal dashboards. None of this validates your business hypothesis.",
        "What I never negotiate: the data model, authentication and system boundaries. These are the decisions that, if you get them wrong, force you to rewrite everything when you grow.",
        "The right MVP looks simple on the outside and is solid on the inside. Shipping in weeks and being able to scale later isn't magic: it's deciding well what's 'minimum' and what's 'viable'.",
      ],
    },
  },
];

export const getArticleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug);
