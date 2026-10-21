// ── Contenido de las landings por servicio ───────────────────────────────────
// Único lugar donde se edita el texto de cada landing. Lo consumen la plantilla
// ServicePage, las rutas, el JSON-LD y el sitemap.

// Opciones del campo "servicio" del formulario de contacto.
export const FORM_SERVICES = [
  "Sitio corporativo", "Landing page", "Tienda en línea", "Sitio para negocio local",
  "Portafolio o sitio personal", "Micrositio o evento", "Blog o sitio de contenido",
  "Hosting y mantenimiento", "Otro",
];

export const SERVICE_PAGES = [
  {
    slug: "sitios-web-corporativos",
    num: "SVC_01",
    name: "Sitios web corporativos",
    title: "Desarrollo de sitios web corporativos | ScaleGrid Tech",
    description: "Sitios web corporativos e institucionales a la medida: diseño 100% personalizado, panel para editar tu contenido y optimizados para Google.",
    h1: "Desarrollo de sitios web corporativos a la medida",
    lead: "Creamos el sitio de tu empresa o institución desde cero: una presencia digital profesional, segura y fácil de actualizar, que transmite confianza y está lista para crecer contigo.",
    audience: [
      { k: "perfil_01", title: "Empresas en crecimiento", text: "Necesitan un sitio que esté a la altura de su marca y que explique con claridad qué hacen y por qué elegirlas." },
      { k: "perfil_02", title: "Instituciones y organizaciones", text: "Publican información, programas y noticias, y requieren un sitio ordenado que su equipo pueda actualizar sin depender de nadie." },
      { k: "perfil_03", title: "Despachos y firmas profesionales", text: "Su reputación es su mejor carta: buscan un sitio sobrio, rápido y profesional que genere contactos." },
      { k: "perfil_04", title: "Sitios que ya se quedaron cortos", text: "Tienen un sitio lento, difícil de editar o que no se ve bien en celular, y quieren renovarlo sin perder lo que funciona." },
    ],
    includes: [
      "Diseño 100% personalizado, sin plantillas",
      "Panel sencillo para editar textos, imágenes y noticias",
      "Secciones definidas contigo según tu operación",
      "Adaptado a celulares, tablets y computadoras",
      "Optimizado para aparecer en Google desde el lanzamiento",
      "Formularios de contacto protegidos contra spam",
      "Certificado SSL y analítica configurada",
      "Entrega del código, accesos y documentación",
    ],
    faq: [
      ["¿Podemos editar el sitio nosotros mismos?", "Sí. Incluimos un panel sencillo para que tu equipo cambie textos, imágenes y publicaciones sin saber programar."],
      ["¿Pueden rediseñar el sitio que ya tenemos?", "Sí. Revisamos tu sitio actual, conservamos el contenido que funciona y lo reconstruimos con un diseño y una base técnica nuevos."],
      ["¿Cuánto cuesta un sitio corporativo?", "Se cotiza según el número de secciones, funciones e integraciones que necesites. Cuéntanos tu proyecto y te enviamos una propuesta sin costo ni compromiso."],
      ["¿Cuánto tarda en estar listo?", "Depende del alcance. Desde la primera reunión te damos un calendario con fechas de entrega y te mostramos avances por etapa."],
      ["¿De quién es el sitio al terminar?", "Tuyo al 100%: el código, el dominio, los accesos y la documentación. Sin ataduras ni cajas negras."],
    ],
    formService: "Sitio corporativo",
    cardText: "Presencia profesional, segura y fácil de actualizar para empresas e instituciones.",
  },
  {
    slug: "landing-pages",
    num: "SVC_02",
    name: "Landing pages",
    title: "Diseño de landing pages de alta conversión | ScaleGrid Tech",
    description: "Landing pages enfocadas en un solo objetivo: captar clientes, lanzar un producto o impulsar una campaña. Rápidas, en tu dominio y listas en poco tiempo.",
    h1: "Diseño de landing pages que convierten visitas en clientes",
    lead: "Una landing page tiene un solo trabajo: que quien llega te deje sus datos, te escriba o compre. La diseñamos alrededor de ese objetivo y la publicamos rápido para que tu campaña no espere.",
    audience: [
      { k: "perfil_01", title: "Campañas de publicidad", text: "Si pagas anuncios, cada visita cuesta: una página enfocada convierte más de esa inversión en contactos." },
      { k: "perfil_02", title: "Lanzamientos de producto o servicio", text: "Presenta tu oferta con un mensaje claro y un solo llamado a la acción, sin distracciones." },
      { k: "perfil_03", title: "Negocios que empiezan", text: "Una forma rápida de tener presencia en internet y empezar a recibir contactos mientras crece tu sitio completo." },
      { k: "perfil_04", title: "Captación de registros", text: "Cursos, listas de espera, descargas o promociones que necesitan reunir datos de interesados." },
    ],
    includes: [
      "Diseño orientado a conseguir contactos",
      "Textos y estructura pensados para tu objetivo",
      "Formulario de contacto y botón de WhatsApp",
      "Carga rápida en cualquier dispositivo",
      "Publicada en tu propio dominio con certificado SSL",
      "Analítica para medir visitas y contactos",
      "Formularios protegidos contra spam",
    ],
    faq: [
      ["¿Qué diferencia hay entre una landing page y un sitio web?", "Un sitio web presenta todo tu negocio en varias secciones; una landing page se enfoca en un solo objetivo, como conseguir contactos para una campaña."],
      ["¿Sirve para mis anuncios en redes sociales o Google?", "Sí, es su uso más común: dirigir el tráfico de tus anuncios a una página diseñada para convertir esas visitas en contactos."],
      ["¿Cuánto tarda en estar lista?", "Es nuestro servicio de arranque más rápido. Desde la primera reunión te damos una fecha de entrega clara."],
      ["¿Puedo medir cuántas personas me contactan?", "Sí. Dejamos la analítica configurada para que veas cuántas personas visitan tu página y cuántas te contactan."],
      ["¿Puedo convertirla después en un sitio completo?", "Sí. Tu landing puede ser el punto de partida de un sitio corporativo o de una tienda en línea cuando lo necesites."],
    ],
    formService: "Landing page",
    cardText: "Una página enfocada en un solo objetivo, lista en poco tiempo.",
  },
  {
    slug: "tiendas-en-linea",
    num: "SVC_03",
    name: "Tiendas en línea",
    title: "Desarrollo de tiendas en línea a la medida | ScaleGrid Tech",
    description: "Tiendas en línea con catálogo, carrito y pagos en línea para vender las 24 horas. Diseño a la medida, panel para tus productos y optimizada para Google.",
    h1: "Desarrollo de tiendas en línea para vender las 24 horas",
    lead: "Llevamos tu catálogo a internet con una tienda propia: tus productos, tu marca y tus clientes, con carrito y pagos en línea para que vendas aunque tu negocio esté cerrado.",
    audience: [
      { k: "perfil_01", title: "Comercios con tienda física", text: "Quieren sumar un canal de venta en línea sin depender solo de redes sociales o mercados de terceros." },
      { k: "perfil_02", title: "Marcas que venden por redes", text: "Reciben pedidos por mensaje y necesitan un catálogo ordenado con pago en línea para vender sin tanta conversación." },
      { k: "perfil_03", title: "Productores y fabricantes", text: "Buscan vender directo al cliente final con su propia marca y sus propias reglas." },
    ],
    includes: [
      "Catálogo de productos con fotos, variantes y precios",
      "Carrito de compras y pagos en línea",
      "Panel para administrar productos y pedidos",
      "Diseño 100% personalizado con tu marca",
      "Adaptada a celulares, donde ocurre la mayoría de las compras",
      "Optimizada para que tus productos aparezcan en Google",
      "Certificado SSL y formularios protegidos",
      "Analítica para medir visitas y ventas",
    ],
    faq: [
      // TODO: confirmar qué pasarelas de pago integran (y si aceptan tarjeta, transferencia o pago en tienda).
      ["¿Puedo cobrar en línea?", "Sí. Integramos pagos en línea en tu tienda y elegimos contigo la opción que mejor se adapte a tu negocio."],
      ["¿Puedo administrar mis productos yo mismo?", "Sí. Desde un panel sencillo das de alta productos, cambias precios y fotos, y consultas tus pedidos."],
      ["¿Cuánto cuesta una tienda en línea?", "Se cotiza según el tamaño de tu catálogo y las funciones que necesites. Cuéntanos tu proyecto y te enviamos una propuesta sin costo ni compromiso."],
      ["¿Mi tienda será mía o rento una plataforma?", "Es tuya: te entregamos el código, el dominio, los accesos y la documentación. Sin ataduras ni cajas negras."],
      ["¿Qué pasa con la tienda después del lanzamiento?", "Puedes contratar el plan de hosting y mantenimiento para que se mantenga en línea, segura, respaldada y actualizada."],
    ],
    formService: "Tienda en línea",
    cardText: "Catálogo, carrito y pagos en línea para vender las 24 horas.",
  },
  {
    slug: "sitios-para-negocios-locales",
    num: "SVC_04",
    name: "Sitios para negocios locales",
    title: "Sitios web para negocios locales | ScaleGrid Tech",
    description: "Sitios web para restaurantes, clínicas y despachos con servicios, horarios, ubicación y contacto por WhatsApp. Pensados para que te encuentren cerca.",
    h1: "Sitios web para negocios locales que quieren más clientes",
    lead: "Cuando alguien busca un restaurante, una clínica o un despacho cerca, decide en segundos. Tu sitio le muestra qué ofreces, dónde estás, a qué hora abres y cómo contactarte de inmediato.",
    audience: [
      { k: "perfil_01", title: "Restaurantes y cafeterías", text: "Menú, horarios, ubicación y un botón para reservar o pedir por WhatsApp." },
      { k: "perfil_02", title: "Clínicas y consultorios", text: "Servicios, especialistas y una forma sencilla de agendar o pedir informes." },
      { k: "perfil_03", title: "Despachos y servicios profesionales", text: "Áreas de práctica, experiencia y contacto directo para quien necesita ayuda pronto." },
      { k: "perfil_04", title: "Comercios de barrio", text: "Talleres, estéticas, gimnasios y tiendas que quieren aparecer cuando los buscan cerca." },
    ],
    includes: [
      "Servicios o menú, horarios y ubicación con mapa",
      "Botón de WhatsApp y contacto directo",
      "Diseño 100% personalizado con tu marca",
      "Adaptado a celulares, desde donde te buscan",
      "Optimizado para aparecer en búsquedas de Google",
      "Formulario de contacto protegido contra spam",
      "Publicado en tu propio dominio con certificado SSL",
    ],
    faq: [
      ["¿Me ayudará a aparecer cuando me busquen cerca?", "Lo dejamos optimizado para Google, con tu ubicación, horarios y servicios claros, que es la base para que te encuentren en búsquedas locales."],
      ["¿Mis clientes pueden escribirme por WhatsApp?", "Sí. Incluimos un botón de WhatsApp para que te contacten en un toque desde su celular."],
      ["¿Puedo cambiar mis horarios o mi menú?", "Sí. Puedes pedirnos los cambios o, si lo prefieres, incluimos un panel sencillo para que los hagas tú."],
      ["¿Cuánto cuesta un sitio para mi negocio?", "Se cotiza según las secciones y funciones que necesites. Cuéntanos de tu negocio y te enviamos una propuesta sin costo ni compromiso."],
    ],
    formService: "Sitio para negocio local",
    cardText: "Servicios, horarios, ubicación y contacto directo para que te encuentren cerca.",
  },
  {
    slug: "hosting-y-mantenimiento",
    num: "SVC_05",
    name: "Hosting y mantenimiento",
    title: "Hosting y mantenimiento web administrado | ScaleGrid Tech",
    description: "Hosting administrado, dominio, certificado SSL, respaldos, actualizaciones y monitoreo para que tu sitio esté siempre en línea y seguro. Plan mensual.",
    h1: "Hosting y mantenimiento web para que tu sitio nunca se detenga",
    lead: "Publicar el sitio es el inicio. Nos encargamos del servidor, el dominio, la seguridad, los respaldos y las actualizaciones para que tú te dediques a tu negocio.",
    audience: [
      { k: "perfil_01", title: "Clientes que estrenan sitio", text: "Quieren que su sitio nuevo se mantenga rápido, seguro y actualizado sin preocuparse por la parte técnica." },
      { k: "perfil_02", title: "Negocios sin equipo técnico", text: "No tienen a quién llamar cuando algo falla o cuando necesitan un cambio en el sitio." },
      { k: "perfil_03", title: "Sitios que dependen de sus ventas o contactos", text: "Cada hora fuera de línea es una venta o un cliente perdido, así que necesitan monitoreo y respaldo." },
    ],
    includes: [
      "Hosting administrado para tu sitio",
      "Dominio y certificado SSL",
      "Respaldos periódicos de tu sitio",
      "Actualizaciones de seguridad",
      "Monitoreo para que tu sitio no se caiga",
      "Horas de soporte para cambios y mejoras",
    ],
    faq: [
      // TODO: definir cuántas horas de soporte incluye el plan y la frecuencia de los respaldos.
      ["¿Qué incluye el plan de mantenimiento?", "Hosting administrado, dominio, certificado SSL, respaldos, actualizaciones, monitoreo y horas de soporte para cambios y mejoras."],
      ["¿Cómo se paga?", "Es un plan mensual. Te enviamos una propuesta según el tamaño de tu sitio y el soporte que necesites."],
      ["¿Qué pasa si mi sitio se cae?", "Lo monitoreamos para detectar fallas y, si ocurre un problema, contamos con respaldos para restablecerlo."],
      ["¿Pueden mantener un sitio que no hicieron ustedes?", "Escríbenos con los detalles de tu sitio y revisamos si podemos hacernos cargo de él."],
      ["¿Si dejo el plan, pierdo mi sitio?", "No. Tu sitio, tu dominio y tus accesos son tuyos; te los entregamos para que sigas con quien prefieras."],
    ],
    formService: "Hosting y mantenimiento",
    cardText: "Tu sitio siempre en línea, seguro, respaldado y actualizado.",
  },
];

export function getServicePage(slug) {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}
