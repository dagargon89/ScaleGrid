// ── Contenido de las landings por servicio ───────────────────────────────────
// Único lugar donde se edita el texto de cada landing. Lo consumen la plantilla
// ServicePage, las rutas, el JSON-LD y el sitemap.

// Todos los servicios. `active: false` los desactiva: no tienen página, ni enlace,
// ni opción en el formulario, y su dirección responde con la 404. Para reactivar
// uno, quita `active: false` y registra su apertura en components/demos/index.js.
const ALL_SERVICE_PAGES = [
  {
    slug: "sitios-web-corporativos",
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
      // TODO: si ofrecen rediseño de sitios existentes, agregar una pregunta sobre eso.
      ["¿Cuánto cuesta un sitio corporativo?", "Se cotiza según el número de secciones, funciones e integraciones que necesites. Cuéntanos tu proyecto y te enviamos una propuesta sin costo ni compromiso."],
      ["¿Cuánto tarda en estar listo?", "Depende del alcance. Desde la primera reunión te damos un calendario con fechas de entrega y te mostramos avances por etapa."],
      ["¿De quién es el sitio al terminar?", "Tuyo al 100%: el código, el dominio, los accesos y la documentación. Sin ataduras ni cajas negras."],
    ],
    formService: "Sitio corporativo",
    cardText: "Presencia profesional, segura y fácil de actualizar para empresas e instituciones.",
  },
  {
    slug: "landing-pages",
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
      "Estructura pensada para tu objetivo",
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
    ],
    formService: "Landing page",
    cardText: "Una página enfocada en un solo objetivo, lista en poco tiempo.",
  },
  {
    slug: "tiendas-en-linea",
    active: false,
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
    // TODO: confirmar si el panel permite gestionar pedidos, variantes (tallas, colores) o inventario.
    includes: [
      "Catálogo de productos con fotos y precios",
      "Carrito de compras y pagos en línea",
      "Panel para administrar tus productos",
      "Diseño 100% personalizado con tu marca",
      "Adaptada a celulares, tablets y computadoras",
      "Optimizada para que tus productos aparezcan en Google",
      "Certificado SSL y formularios protegidos",
      "Analítica para medir visitas y ventas",
    ],
    faq: [
      // TODO: confirmar qué pasarelas de pago integran (y si aceptan tarjeta, transferencia o pago en tienda).
      ["¿Puedo cobrar en línea?", "Sí. Integramos pagos en línea en tu tienda y elegimos contigo la opción que mejor se adapte a tu negocio."],
      ["¿Puedo administrar mis productos yo mismo?", "Sí. Desde un panel sencillo das de alta productos y cambias precios y fotos sin saber programar."],
      ["¿Cuánto cuesta una tienda en línea?", "Se cotiza según el tamaño de tu catálogo y las funciones que necesites. Cuéntanos tu proyecto y te enviamos una propuesta sin costo ni compromiso."],
      ["¿De quién es la tienda al terminar?", "Tuya: te entregamos el código, el dominio, los accesos y la documentación. Sin ataduras ni cajas negras."],
      ["¿Qué pasa con la tienda después del lanzamiento?", "Puedes contratar el plan de hosting y mantenimiento para que se mantenga en línea, segura, respaldada y actualizada."],
    ],
    formService: "Tienda en línea",
    cardText: "Catálogo, carrito y pagos en línea para vender las 24 horas.",
  },
  {
    slug: "sitios-para-negocios-locales",
    active: false,
    name: "Sitios para negocios locales",
    title: "Sitios web para negocios locales | ScaleGrid Tech",
    description: "Sitios web para restaurantes, clínicas y despachos con servicios, horarios, ubicación y contacto por WhatsApp. Pensados para que te encuentren cerca.",
    h1: "Sitios web para negocios locales que quieren más clientes",
    lead: "Cuando alguien busca un restaurante, una clínica o un despacho cerca, decide en segundos. Tu sitio le muestra qué ofreces, dónde estás, a qué hora abres y cómo contactarte de inmediato.",
    audience: [
      { k: "perfil_01", title: "Restaurantes y cafeterías", text: "Menú, horarios, ubicación y un botón para reservar o pedir por WhatsApp." },
      { k: "perfil_02", title: "Clínicas y consultorios", text: "Servicios, especialistas y una forma directa de pedir informes o una cita." },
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
      ["¿Puedo cambiar mis horarios o mi menú?", "Sí. El plan de hosting y mantenimiento incluye horas de soporte para cambios como horarios, menú o precios."],
      ["¿Cuánto cuesta un sitio para mi negocio?", "Se cotiza según las secciones y funciones que necesites. Cuéntanos de tu negocio y te enviamos una propuesta sin costo ni compromiso."],
    ],
    formService: "Sitio para negocio local",
    cardText: "Servicios, horarios, ubicación y contacto directo para que te encuentren cerca.",
  },
  {
    slug: "portafolios-y-sitios-personales",
    name: "Portafolios y sitios personales",
    title: "Portafolios y sitios personales a la medida | ScaleGrid Tech",
    description: "Portafolios y sitios personales para profesionistas y creativos: tu trabajo y tu marca presentados de forma profesional, en tu propio dominio.",
    h1: "Portafolios y sitios personales que muestran tu mejor trabajo",
    lead: "Tu trabajo habla por ti cuando se ve bien. Diseñamos un sitio propio donde presentas tus proyectos, cuentas quién eres y facilitas que te contacten, sin depender solo de las redes sociales.",
    audience: [
      { k: "perfil_01", title: "Creativos y diseñadores", text: "Fotografía, ilustración, diseño o video: un lugar propio donde cada proyecto se ve como debe." },
      { k: "perfil_02", title: "Profesionistas independientes", text: "Arquitectos, consultores y especialistas que quieren mostrar su experiencia y recibir contactos." },
      { k: "perfil_03", title: "Quien busca nuevos clientes o empleo", text: "Una dirección que puedes compartir en tu currículum, tus redes y tus propuestas." },
      { k: "perfil_04", title: "Docentes y conferencistas", text: "Reúne tu trayectoria, tus temas y la forma de invitarte en una sola página." },
    ],
    // TODO: confirmar si el portafolio incluye panel para que el cliente agregue proyectos por su cuenta.
    includes: [
      "Galería de proyectos con imágenes y descripción",
      "Sección sobre ti y tu trayectoria",
      "Diseño 100% personalizado con tu estilo",
      "Formulario de contacto protegido contra spam",
      "Adaptado a celulares, tablets y computadoras",
      "Optimizado para aparecer en Google",
      "Publicado en tu propio dominio con certificado SSL",
    ],
    faq: [
      ["¿Necesito tener muchos proyectos para empezar?", "No. Unos cuantos proyectos bien presentados bastan; definimos contigo qué mostrar y cómo ordenarlo."],
      ["¿Puedo agregar proyectos nuevos después?", "Sí. El plan de hosting y mantenimiento incluye horas de soporte para cambios como agregar proyectos o actualizar tu información."],
      ["¿Cuánto cuesta un portafolio?", "Se cotiza según las secciones y funciones que necesites. Cuéntanos tu proyecto y te enviamos una propuesta sin costo ni compromiso."],
      ["¿De quién es el sitio al terminar?", "Tuyo al 100%: el código, el dominio, los accesos y la documentación. Sin ataduras ni cajas negras."],
    ],
    formService: "Portafolio o sitio personal",
    cardText: "Tu trabajo y tu marca personal presentados de forma profesional.",
  },
  {
    slug: "micrositios-y-eventos",
    name: "Micrositios y eventos",
    title: "Micrositios para eventos y congresos | ScaleGrid Tech",
    description: "Micrositios para congresos, cursos y webinars con registro, agenda y cuenta regresiva. Una página propia para tu evento, en tu dominio.",
    h1: "Micrositios para eventos, cursos y congresos con registro en línea",
    lead: "Un evento necesita un solo lugar donde esté todo: de qué trata, cuándo es, quién participa y cómo registrarse. Lo construimos en una página propia, clara y fácil de compartir.",
    audience: [
      { k: "perfil_01", title: "Congresos y conferencias", text: "Programa, ponentes y registro de asistentes en una página que se comparte con un enlace." },
      { k: "perfil_02", title: "Cursos y talleres", text: "Temario, fechas y un formulario para apartar lugar." },
      { k: "perfil_03", title: "Webinars y eventos en línea", text: "Una página de registro clara, con la fecha y la cuenta regresiva a la vista." },
      { k: "perfil_04", title: "Instituciones y organizadores", text: "Convocatorias, foros y jornadas que necesitan su propio espacio, separado del sitio principal." },
    ],
    // TODO: confirmar si ofrecen cobro de entradas o boletos en línea.
    includes: [
      "Formulario de registro de asistentes",
      "Agenda o programa del evento",
      "Cuenta regresiva a la fecha del evento",
      "Sección de ponentes o participantes",
      "Diseño 100% personalizado con la imagen del evento",
      "Adaptado a celulares, tablets y computadoras",
      "Publicado en tu propio dominio con certificado SSL",
      "Analítica para medir visitas y registros",
    ],
    faq: [
      ["¿A dónde llegan los registros?", "Definimos contigo a dónde llega cada registro para que tengas la lista de asistentes a la mano."],
      ["¿Puedo cobrar la entrada desde el sitio?", "Escríbenos con los detalles de tu evento y revisamos la mejor forma de hacerlo."],
      ["¿Qué pasa con el sitio cuando termina el evento?", "Es tuyo: puedes dejarlo en línea como memoria del evento o retomarlo para la siguiente edición."],
      ["¿Cuánto cuesta un micrositio?", "Se cotiza según las secciones y funciones que necesites. Cuéntanos de tu evento y te enviamos una propuesta sin costo ni compromiso."],
    ],
    formService: "Micrositio o evento",
    cardText: "Registro, agenda y cuenta regresiva para tu congreso, curso o webinar.",
  },
  {
    slug: "blogs-y-sitios-de-contenido",
    name: "Blogs y sitios de contenido",
    title: "Blogs y sitios de contenido a la medida | ScaleGrid Tech",
    description: "Blogs y sitios de contenido para publicar artículos de forma sencilla y atraer visitas desde Google, con diseño a la medida y en tu propio dominio.",
    h1: "Blogs y sitios de contenido para atraer visitas desde Google",
    lead: "Publicar contenido útil es una de las formas más constantes de que te encuentren. Creamos un sitio donde escribir y publicar es sencillo, y donde cada artículo queda optimizado para aparecer en Google.",
    audience: [
      { k: "perfil_01", title: "Negocios que atraen clientes con contenido", text: "Guías, consejos y respuestas a lo que tus clientes ya están buscando." },
      { k: "perfil_02", title: "Profesionistas que comparten lo que saben", text: "Artículos que muestran tu experiencia y te dan a conocer en tu tema." },
      { k: "perfil_03", title: "Medios y proyectos editoriales", text: "Un sitio ordenado por temas, cómodo de leer en cualquier pantalla." },
      { k: "perfil_04", title: "Organizaciones que publican noticias", text: "Comunicados, boletines y novedades que tu equipo publica sin depender de nadie." },
    ],
    // TODO: confirmar si ofrecen redacción de artículos o solo el sitio.
    includes: [
      "Panel sencillo para escribir y publicar artículos",
      "Categorías para ordenar tu contenido",
      "Diseño 100% personalizado, cómodo de leer",
      "Cada artículo optimizado para aparecer en Google",
      "Adaptado a celulares, tablets y computadoras",
      "Publicado en tu propio dominio con certificado SSL",
      "Analítica para saber qué artículos se leen más",
    ],
    faq: [
      ["¿Puedo publicar artículos yo mismo?", "Sí. Desde un panel sencillo escribes y publicas tus artículos sin saber programar."],
      ["¿Ustedes escriben los artículos?", "El servicio cubre el sitio; el contenido lo escribes tú o tu equipo. Si necesitas apoyo, cuéntanos y lo revisamos."],
      ["¿Cuánto tarda un artículo en aparecer en Google?", "No depende solo del sitio: Google decide cuándo y cómo muestra cada página. Lo dejamos optimizado, que es la base para que te encuentren."],
      ["¿Cuánto cuesta un blog?", "Se cotiza según las secciones y funciones que necesites. Cuéntanos tu proyecto y te enviamos una propuesta sin costo ni compromiso."],
      ["¿De quién es el contenido?", "Tuyo: el sitio, el dominio, los accesos y todo lo que publiques."],
    ],
    formService: "Blog o sitio de contenido",
    cardText: "Publica artículos de forma sencilla y atrae visitas desde Google.",
  },
  {
    slug: "hosting-y-mantenimiento",
    name: "Hosting y mantenimiento",
    title: "Hosting y mantenimiento web administrado | ScaleGrid Tech",
    description: "Hosting administrado, dominio, certificado SSL, respaldos, actualizaciones y monitoreo para que tu sitio esté siempre en línea y seguro. Plan mensual.",
    h1: "Hosting y mantenimiento web para que tu sitio siga en línea y al día",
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
      // TODO: confirmar si dan mantenimiento a sitios hechos por terceros.
      ["¿Pueden mantener un sitio que no hicieron ustedes?", "Escríbenos con los detalles de tu sitio y revisamos si podemos hacernos cargo de él."],
      ["¿Si dejo el plan, pierdo mi sitio?", "No. Tu sitio, tu dominio y tus accesos son tuyos; te los entregamos para que sigas con quien prefieras."],
    ],
    formService: "Hosting y mantenimiento",
    cardText: "Tu sitio siempre en línea, seguro, respaldado y actualizado.",
  },
];

// Solo los servicios activos, numerados en orden (SVC_01, SVC_02…) sin huecos.
export const SERVICE_PAGES = ALL_SERVICE_PAGES
  .filter((p) => p.active !== false)
  .map((p, i) => ({ ...p, num: `SVC_${String(i + 1).padStart(2, "0")}` }));

// Opciones del campo "servicio" del formulario de contacto (solo servicios activos).
const FORM_ORDER = [
  "Sitio corporativo", "Landing page", "Tienda en línea", "Sitio para negocio local",
  "Portafolio o sitio personal", "Micrositio o evento", "Blog o sitio de contenido",
  "Hosting y mantenimiento",
];
export const FORM_SERVICES = [
  ...FORM_ORDER.filter((s) => SERVICE_PAGES.some((p) => p.formService === s)),
  "Otro",
];

export function getServicePage(slug) {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}
