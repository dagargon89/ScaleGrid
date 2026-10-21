# Landings por servicio + prerender (SSG) — Diseño

**Fecha:** 2026-10-20
**Rama:** `feat/landings-servicios` (no se fusiona a `main` hasta aprobación explícita)

## Objetivo

1. Que cada uno de los 5 servicios de mayor demanda tenga su propia landing con URL
   propia, para que el visitante entienda a fondo qué es cada servicio y para
   ampliar las búsquedas por las que el sitio puede posicionarse.
2. Que todas las páginas lleguen al navegador y a los rastreadores con el HTML ya
   generado (hoy `<div id="root">` llega vacío), con metadata, canonical, sitemap
   y datos estructurados correctos.

**Criterios de éxito**

- `npm run build` genera `dist/index.html` y `dist/<slug>/index.html` para las 5
  landings, cada uno con su contenido completo dentro de `#root`, su `<title>`,
  description, canonical, `og:*` y JSON-LD.
- `dist/sitemap.xml` lista las 6 URLs; `robots.txt` lo referencia.
- El sitio funciona igual que hoy en el navegador (animaciones, menú móvil,
  formulario) y sin errores de hidratación en consola.
- El build corre en Hostinger sin cambiar su configuración (preset Vite,
  `npm run build`, salida `dist`, Node 24) y sin navegador headless.

**Fuera de alcance:** redirección `www` → sin `www`, página 404 propia, blog,
landings para portafolios / micrositios / blogs, cambios de diseño visual de la home.

## Contexto actual

- React 19 + Vite 7, una sola página (`App.jsx`) con secciones navegables por
  anclas (`#servicios`, `#planes`, …). Sin router.
- Despliegue: Hostinger compila desde `main` en cada push (`npm run build` → `dist`).
- `scalegridtech.com` y `www.scalegridtech.com` responden ambos 200 sin redirección.
- `og:image` es relativa (`logo.png`); no hay canonical, sitemap ni JSON-LD.

## Rutas

| Ruta | Página |
|---|---|
| `/` | Home actual |
| `/sitios-web-corporativos/` | Sitios web corporativos e institucionales |
| `/landing-pages/` | Landing pages |
| `/tiendas-en-linea/` | Tiendas en línea |
| `/sitios-para-negocios-locales/` | Sitios para negocios locales |
| `/hosting-y-mantenimiento/` | Hosting y mantenimiento |

URLs canónicas: `https://scalegridtech.com` + ruta, con barra final (Hostinger
redirige carpetas a esa forma). Una ruta desconocida en el cliente muestra la home.

## Estructura de código

| Archivo | Responsabilidad |
|---|---|
| `src/content/services.js` | Datos de las 5 landings: slug, nombre, metadata, hero, perfiles, qué incluye, FAQ, servicio preseleccionado del formulario. Único lugar donde se edita el texto. |
| `src/routes.js` | Tabla de rutas: path → página + metadata (title, description, JSON-LD). La consumen el cliente, el prerender y el sitemap. |
| `src/pages/HomePage.jsx` | Secciones actuales de la home (movidas desde `App.jsx`). |
| `src/pages/ServicePage.jsx` | Plantilla única de landing; recibe un servicio de `services.js`. |
| `src/App.jsx` | Layout común (Header, MobileDrawer, Footer, WhatsAppButton) + elige la página por `path`. Recibe `path` como prop para que servidor y cliente rendericen lo mismo. |
| `src/entry-server.jsx` | Exporta `render(path)` → HTML con `renderToString`. |
| `src/main.jsx` | `hydrateRoot` en lugar de `createRoot`, pasando `window.location.pathname`. |
| `scripts/prerender.js` | Post-build: por cada ruta, inserta HTML y `<head>` en la plantilla y escribe `dist/<ruta>/index.html`; escribe `dist/sitemap.xml`. |

`package.json`: `build` pasa a `vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.js`.
`dist-ssr/` se agrega a `.gitignore`. Sin dependencias nuevas.

## Navegación

- Header, MobileDrawer y Footer: anclas pasan de `#x` a `/#x` para funcionar desde
  cualquier página.
- Home → sección Servicios: las tarjetas de los 5 servicios con landing enlazan a
  ella ("Ver más →"). Portafolios, micrositios y blogs quedan sin enlace.
- Footer: enlaces a las 5 landings.
- Navegación entre páginas con `<a href>` normales (recarga completa; cada página
  ya es HTML estático).

## Plantilla de landing (`ServicePage`)

Reutiliza estilos y componentes existentes (`SectionHead`, tarjetas, `.reveal`).

1. **Hero:** H1 con palabra clave, párrafo explicativo, botón "Cotizar este servicio" → `#contacto`.
2. **¿Para quién es?:** 3–4 perfiles de cliente con su necesidad.
3. **Qué incluye:** funciones y entregables del servicio.
4. **Cómo trabajamos:** componente `Process` de la home, sin cambios.
5. **Preguntas frecuentes:** 4–5 propias del servicio (mismo acordeón que la home).
6. **Otros servicios:** tarjetas a las otras 4 landings.
7. **Contacto:** formulario `Contact` con el servicio preseleccionado.

## Contenido

Borrador redactado a partir de lo que ya dice el sitio (servicios, planes, qué
incluye, FAQ). Reglas:

- No se inventan precios, plazos concretos, tecnologías/plataformas específicas,
  cifras de clientes ni testimonios.
- Donde un dato real mejoraría la página se deja `// TODO:` en `services.js`; al
  terminar se entrega la lista al usuario.
- Tono actual: claro, directo, sin tecnicismos en el texto; la estética "dev"
  (`SVC_01`, `// comentarios`) solo en detalles visuales.

## Metadata y datos estructurados

Por página (inyectado por `prerender.js` en el `<head>` de la plantilla):

- `<title>` ≤ 60 caracteres y `<meta name="description">` ≤ 155, únicos. El title
  de la home se acorta (hoy 76).
- `<link rel="canonical">` absoluto.
- `og:title`, `og:description`, `og:url`, `og:type`, `og:locale`,
  `og:image` absoluta (`https://scalegridtech.com/logo.png`).
- JSON-LD:
  - Home: `ProfessionalService` (nombre, URL, logo, correo, dirección "Ciudad Juárez, Chihuahua, MX", área de servicio México) + `FAQPage` con la FAQ de la home.
  - Landings: `Service` (nombre, descripción, proveedor) + `FAQPage` con su FAQ.

`public/robots.txt` agrega `Sitemap: https://scalegridtech.com/sitemap.xml`.

## Riesgos

- **GSAP en Node:** `Hero.jsx` registra plugins al importarse. Si falla en el build
  SSR, el registro se limita al navegador. Las animaciones ya viven en
  `useLayoutEffect`, que no corre en servidor.
- **Hidratación:** el HTML de servidor y cliente debe coincidir; `path` se pasa
  explícito y no se lee `window` durante el render. SplitText/ScrambleText alteran
  el DOM después de montar, no durante.
- **Build fallido:** si una ruta no renderiza, `prerender.js` termina con código
  ≠ 0, el build falla y Hostinger conserva la versión publicada.

## Verificación

1. `npm run build`: cada `dist/**/index.html` contiene el texto de su página dentro
   de `#root`, y title, description, canonical, `og:*` y JSON-LD correctos;
   `sitemap.xml` válido con 6 URLs.
2. JSON-LD: cada bloque es JSON válido y tiene los campos requeridos del tipo.
3. `npm run preview`: recorrer las 6 páginas — navegación (incluidas anclas `/#x`
   desde una landing), menú móvil, animaciones del hero, sin errores ni avisos de
   hidratación en consola, formulario con servicio preseleccionado. El envío real
   del formulario solo con autorización del usuario.
4. Nada se fusiona a `main` sin aprobación explícita del usuario.

## Pendientes fuera de alcance

- Redirección 301 `www` → sin `www` (`.htaccess` o hPanel).
- Alta en Google Search Console y envío del sitemap.
