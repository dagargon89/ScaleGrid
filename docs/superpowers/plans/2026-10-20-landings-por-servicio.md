# Landings por servicio + prerender — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 5 landings de servicio con URL propia y todas las páginas prerenderizadas a HTML estático con metadata, canonical, JSON-LD y sitemap.

**Architecture:** Contenido y rutas como módulos JS puros (sin JSX) para que los consuman el cliente, el prerender y las pruebas. `App` recibe `path` y elige `HomePage` o `ServicePage`. Tras `vite build`, un build SSR de `src/entry-server.jsx` y `scripts/prerender.js` escriben `dist/<ruta>/index.html` y `dist/sitemap.xml`; el cliente hidrata.

**Tech Stack:** React 19, Vite 7, Node 24 (`node:test`, `node:assert` — sin dependencias nuevas), GSAP.

**Spec:** `docs/superpowers/specs/2026-10-20-landings-por-servicio-design.md`

## Global Constraints

- Rama `feat/landings-servicios`. Nada se fusiona ni se sube a `main` sin aprobación explícita del usuario.
- Sin dependencias nuevas (ni runtime ni dev). Pruebas con `node --test`.
- Sin navegador headless en el build. `npm run build` debe correr tal cual en Hostinger (preset Vite, salida `dist`, Node 24).
- Origen canónico: `https://scalegridtech.com` (sin www). Rutas de landing con barra final.
- Slugs exactos: `sitios-web-corporativos`, `landing-pages`, `tiendas-en-linea`, `sitios-para-negocios-locales`, `hosting-y-mantenimiento`.
- `<title>` ≤ 60 caracteres, description ≤ 155, únicos por página.
- `og:image`: `https://scalegridtech.com/logo.png`.
- Contenido: nada de precios, plazos concretos, plataformas/tecnologías específicas, cifras de clientes ni testimonios que no estén ya en el sitio. Datos faltantes → comentario `// TODO:` en `services.js`.
- Tono del sitio actual; textos en español de México. Comentarios de código en español, escasos, como el código existente.
- Commits en español, estilo `feat(landing): …`, terminando con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Variantes de URL** (`/tiendas-en-linea`, `/tiendas-en-linea/`, `/TIENDAS-EN-LINEA/`, ruta desconocida): se espera la landing correcta en las dos primeras y la home en las desconocidas, nunca pantalla en blanco. → prueba `findRoute` en Task 2.
2. **Caracteres especiales en metadata y JSON-LD** (`á`, `ñ`, `&`, `"`, `<`, y `</script>` dentro de una respuesta de FAQ): se espera HTML válido y JSON parseable. → prueba de escape en Task 2.
3. **Año del footer** generado en build y visto en otro año: se espera sin error de hidratación. → `suppressHydrationWarning` en Task 3, verificado en consola en Task 5.
4. **Servidor de desarrollo** (`npm run dev`, `#root` vacío): se espera que siga funcionando con todas las rutas (createRoot cuando no hay HTML previo). → Task 4, paso de dev.
5. **Assets del build SSR** (logo importado en `Hero`/`Brand`/`Footer`): las URLs `/assets/…` en el HTML prerenderizado deben existir en `dist/assets`. → prueba de `dist` en Task 4.

---

### Task 1: Contenido de las landings como datos

**Files:**
- Create: `src/content/services.js`, `src/content/faq.js`, `test/content.test.js`
- Modify: `src/components/Contact.jsx` (quitar `SERVICES`, importar `FORM_SERVICES`), `src/components/Faq.jsx` (importar `HOME_FAQ`), `src/App.jsx` (importar `FORM_SERVICES`), `package.json` (script `test`)

**Interfaces:**
- Produces:
  - `src/content/services.js`:
    - `FORM_SERVICES: string[]` — la lista que hoy es `SERVICES` en `Contact.jsx`, mismo orden y textos.
    - `SERVICE_PAGES: ServicePage[]`, exactamente 5, en el orden de los slugs de Global Constraints.
    - `ServicePage = { slug, num, name, title, description, h1, lead, audience: {k, title, text}[], includes: string[], faq: [q, a][], formService, cardText }`
      - `num`: `"SVC_01"`…`"SVC_05"`; `name`: nombre corto ("Tiendas en línea"); `title`/`description`: metadata; `audience`: 3–4 perfiles (`k` = `"perfil_01"`…); `includes`: 6–8 entregables; `faq`: 4–5 pares; `formService`: valor de `FORM_SERVICES` a preseleccionar; `cardText`: 1 frase para tarjetas "otros servicios".
    - `getServicePage(slug: string): ServicePage | undefined`
  - `src/content/faq.js`: `HOME_FAQ: [q, a][]` — las 5 preguntas actuales de `Faq.jsx`, textos idénticos.

- [ ] **Step 1: Agregar script de pruebas.** En `package.json`: `"test": "node --test test/"`.

- [ ] **Step 2: Escribir `test/content.test.js` (falla).** Pruebas:
  - `SERVICE_PAGES` tiene 5 elementos y sus `slug` son exactamente los 5 de Global Constraints, en ese orden.
  - Para cada página: `title.length <= 60`, `description.length <= 155`, `audience.length` en 3–4, `includes.length` en 6–8, `faq.length` en 4–5, `FORM_SERVICES.includes(formService)`, todos los strings no vacíos.
  - `title` y `description` únicos entre las 5.
  - `getServicePage("tiendas-en-linea").name === "Tiendas en línea"`; `getServicePage("nope") === undefined`.
  - `HOME_FAQ.length === 5`.
  - Ningún texto contiene `$`, `MXN` ni dígitos seguidos de `días`/`semanas` (guardia contra precios y plazos inventados).

- [ ] **Step 3: Correr `npm test`.** Esperado: FAIL (módulos no existen).

- [ ] **Step 4: Crear `faq.js` y `services.js`; mover `SERVICES`/`QUESTIONS`.** Redactar el contenido de las 5 landings con las reglas de contenido; base: textos de `Services.jsx`, `Plans.jsx`, `Includes.jsx` y `Faq.jsx`. `formService`: `"Sitio corporativo"`, `"Landing page"`, `"Tienda en línea"`, `"Sitio para negocio local"`, `"Hosting y mantenimiento"`. Actualizar los imports en `Contact.jsx`, `Faq.jsx` y `App.jsx`.

- [ ] **Step 5: Correr `npm test` y `npm run build`.** Esperado: pruebas PASS; build OK (la home sin cambios).

- [ ] **Step 6: Commit** — `feat(landing): contenido de las landings por servicio`.

---

### Task 2: Rutas, metadata, JSON-LD y sitemap (módulos puros)

**Files:**
- Create: `src/routes.js`, `src/seo.js`, `test/routes.test.js`, `test/seo.test.js`

**Interfaces:**
- Consumes: `SERVICE_PAGES`, `HOME_FAQ` (Task 1).
- Produces:
  - `src/routes.js`:
    - `SITE_URL = "https://scalegridtech.com"`
    - `ROUTES: Route[]` — home primero, luego las 5 landings. `Route = { path, title, description, service?: string }` (`service` = slug; ausente en home). Home: `path: "/"`, title nuevo ≤ 60 (p. ej. `"ScaleGrid Tech | Desarrollo web, landing pages y tiendas"`), description actual del `index.html` si cabe en 155, si no recortada.
    - `findRoute(pathname: string): Route` — normaliza (minúsculas, asegura barra final) y cae en home si no existe.
  - `src/seo.js`:
    - `headTags(route: Route): string` — `<title>`, `meta description`, `link canonical`, `og:title`, `og:description`, `og:url`, `og:type` (`website`), `og:locale` (`es_MX`), `og:image`, y un `<script type="application/ld+json">` por objeto de `jsonLd(route)`.
    - `jsonLd(route: Route): object[]` — home: `[ProfessionalService, FAQPage(HOME_FAQ)]`; landing: `[Service, FAQPage(page.faq)]`. `ProfessionalService`: `name "ScaleGrid Tech"`, `url`, `logo`, `email` (de `config.js`), `areaServed "Ciudad de México y remoto"`. `Service`: `name`, `description`, `serviceType` = `name`, `provider` = `{ "@type": "ProfessionalService", name, url }`, `url`.
    - `sitemapXml(): string` — `<urlset>` con un `<loc>` absoluto por ruta.
  - Atributos escapados con `&amp; &quot; &lt; &gt;`; JSON-LD serializado con `JSON.stringify` y `<` reemplazado por `<`.

- [ ] **Step 1: Escribir `test/routes.test.js` (falla).**
  - `ROUTES.length === 6`; `ROUTES[0].path === "/"`; landings `"/<slug>/"`.
  - `findRoute("/tiendas-en-linea").service === "tiendas-en-linea"`; igual con `"/tiendas-en-linea/"` y `"/TIENDAS-EN-LINEA/"`.
  - `findRoute("/no-existe/").path === "/"`; `findRoute("").path === "/"`.
  - Home: `title.length <= 60`, `description.length <= 155`.

- [ ] **Step 2: Escribir `test/seo.test.js` (falla).**
  - `headTags` de `/landing-pages/` contiene `<link rel="canonical" href="https://scalegridtech.com/landing-pages/">` y `og:image` con `https://scalegridtech.com/logo.png`.
  - `headTags({ path: "/", title: 'A & "B" <C>', description: "x" })` contiene `A &amp; &quot;B&quot; &lt;C&gt;` y no contiene `<C>`.
  - Cada `<script type="application/ld+json">…</script>` extraído de `headTags` de las 6 rutas es `JSON.parse`-able y no contiene `</script` dentro del cuerpo.
  - `jsonLd` de home: tipos `["ProfessionalService", "FAQPage"]`, `FAQPage.mainEntity.length === 5`. Landing: `["Service", "FAQPage"]`, `mainEntity` con `acceptedAnswer.text` igual a la respuesta.
  - `sitemapXml()` contiene 6 `<loc>`, todos empezando con `https://scalegridtech.com/`.

- [ ] **Step 3: Correr `npm test`.** Esperado: FAIL.

- [ ] **Step 4: Implementar `routes.js` y `seo.js`** con las firmas de arriba.

- [ ] **Step 5: Correr `npm test`.** Esperado: PASS.

- [ ] **Step 6: Commit** — `feat(landing): rutas, metadata y datos estructurados`.

---

### Task 3: Páginas, plantilla de landing y navegación

**Files:**
- Create: `src/pages/HomePage.jsx`, `src/pages/ServicePage.jsx`
- Modify: `src/App.jsx`, `src/main.jsx` (pasar `path`), `src/components/Header.jsx`, `src/components/MobileDrawer.jsx`, `src/components/Footer.jsx`, `src/components/Services.jsx`, `src/components/Faq.jsx`, `src/components/Process.jsx`, `src/styles/styles.css`

**Interfaces:**
- Consumes: `findRoute`, `ROUTES` (Task 2); `SERVICE_PAGES`, `getServicePage`, `FORM_SERVICES`, `HOME_FAQ` (Task 1).
- Produces:
  - `App({ path: string })` — default export; layout común + página. Estado `service` inicializado con `getServicePage(route.service)?.formService ?? FORM_SERVICES[0]`.
  - `HomePage({ onSelectService })`, `ServicePage({ page, service, onServiceChange })`.
  - `Faq({ idx = "05", title = "Preguntas frecuentes", sub = …actual, questions = HOME_FAQ })`, `Process({ idx = "02" })`.

- [ ] **Step 1: Separar `HomePage`.** Mover las secciones de `<main>` actuales a `HomePage.jsx`; `App` recibe `path`, usa `findRoute` y renderiza `HomePage` o `ServicePage`. `useReveal()` permanece en `App`. `main.jsx` pasa `path={window.location.pathname}`.

- [ ] **Step 2: Parametrizar `Faq` y `Process`** con los props de arriba; la home sigue igual sin pasar props.

- [ ] **Step 3: Crear `ServicePage`** con las 7 secciones del spec, en orden: hero (`<h1>` = `page.h1`, `lead`, botón `#contacto` "Cotizar este servicio" que llama `onServiceChange(page.formService)`); "¿Para quién es?" (`CapGrid` con un ícono genérico); "Qué incluye" (lista de `includes`); `Process`; `Faq` con `page.faq`; "Otros servicios" (las otras 4, enlace `/<slug>/`, `cardText`); `Contact`. Índices de `SectionHead` consecutivos desde `"01"`. Estilos nuevos en un bloque `/* ── Landing de servicio ── */` al final de `styles.css`, solo con tokens existentes (`--mint`, `--edge`, `--card`, `--muted`…).

- [ ] **Step 4: Navegación.**
  - `Header`, `MobileDrawer`, `Footer`: anclas `#servicios|#proceso|#planes|#incluye|#faq` → `/#…`. `#contacto` y `#top` se quedan (existen en todas las páginas).
  - `Footer`: columna "servicios" con los 5 enlaces `/<slug>/` (etiquetas en estilo actual: `sitios_corporativos`, `landing_pages`, `tiendas_en_linea`, `negocios_locales`, `hosting_mantenimiento`). `<span>` del año con `suppressHydrationWarning`.
  - `Services`: enlace "Ver más →" a su landing en las 2 tarjetas grandes (`MAIN`: corporativos, landing pages) y en 3 de `CAPS` (tiendas, negocios locales, hosting). Agregar `href` opcional a los datos; las tarjetas `svc` y `CapGrid` pintan el enlace solo si existe.

- [ ] **Step 5: Verificar en dev.** `npm run dev` (preview `landing`): `/`, las 5 landings y `/no-existe/` renderizan; enlaces del header desde una landing llevan a la sección de la home; "Cotizar este servicio" preselecciona el servicio; sin errores en consola. `npm test` PASS.

- [ ] **Step 6: Commit** — `feat(landing): plantilla de landing por servicio y navegación`.

---

### Task 4: Prerender, sitemap y robots

**Files:**
- Create: `src/entry-server.jsx`, `scripts/prerender.js`, `test/dist.test.js`
- Modify: `index.html`, `src/main.jsx`, `package.json`, `.gitignore`, `public/robots.txt`, `src/components/Hero.jsx` (solo si el build SSR falla por GSAP)

**Interfaces:**
- Consumes: `App` (Task 3); `ROUTES` (Task 2); `headTags`, `sitemapXml` (Task 2).
- Produces:
  - `entry-server.jsx`: `export function render(path: string): string` — `renderToString(<StrictMode><App path={path} /></StrictMode>)`.
  - `index.html`: quitar `<title>`, `description` y `og:*` estáticos; dejar charset, viewport, `theme-color`, icon; agregar `<!--app-head-->` en `<head>` y `<div id="root"><!--app-html--></div>`.
  - `scripts/prerender.js`: lee `dist/index.html`, importa `dist-ssr/entry-server.js`; por cada ruta reemplaza los dos marcadores y escribe `dist/index.html` o `dist/<slug>/index.html`; escribe `dist/sitemap.xml`. Ante cualquier error: mensaje con la ruta y `process.exit(1)`.
  - `package.json`: `"build": "vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.js"`, `"test:dist": "node --test test/dist.test.js"`. El script `test` sigue corriendo solo pruebas puras (excluir `dist.test.js`, p. ej. `node --test test/content.test.js test/routes.test.js test/seo.test.js`).
  - `main.jsx`: `hydrateRoot` si `#root` tiene hijos; si no (dev), `createRoot(...).render`.

- [ ] **Step 1: Escribir `test/dist.test.js` (falla).** Para cada ruta de `ROUTES`, leyendo el archivo correspondiente de `dist`:
  - Existe; `#root` no está vacío y contiene el `<h1>` esperado (home: `Infraestructura digital que`; landing: `page.h1`).
  - Contiene `<title>{route.title}</title>`, el canonical absoluto y al menos un `application/ld+json`.
  - No quedan `<!--app-head-->` ni `<!--app-html-->`.
  - Cada `src="/assets/…"` / `href="/assets/…"` apunta a un archivo existente en `dist/assets`.
  - `dist/sitemap.xml` existe con 6 `<loc>`; `dist/robots.txt` contiene `Sitemap: https://scalegridtech.com/sitemap.xml`.

- [ ] **Step 2: Correr `npm run test:dist` sobre el build actual.** Esperado: FAIL.

- [ ] **Step 3: Implementar** `entry-server.jsx`, marcadores en `index.html`, `prerender.js`, scripts de `package.json`, `dist-ssr` en `.gitignore`, línea `Sitemap:` en `robots.txt`, hidratación condicional en `main.jsx`.

- [ ] **Step 4: Correr `npm run build`.** Esperado: termina sin error y lista las 6 páginas escritas. Si falla por GSAP/SplitText en Node, mover `gsap.registerPlugin(...)` de `Hero.jsx` dentro del `useLayoutEffect` y repetir.

- [ ] **Step 5: Correr `npm run test:dist` y `npm test`.** Esperado: PASS.

- [ ] **Step 6: Verificar dev** con `npm run dev`: las 6 rutas siguen funcionando (rama `createRoot`).

- [ ] **Step 7: Commit** — `feat(landing): prerender estático, sitemap y robots`.

---

### Task 5: Verificación en navegador y documentación

**Files:**
- Modify: `README.md`, `.claude/launch.json` (agregar configuración `preview`: `npm run preview -- --port 4173`, puerto 4173)

- [ ] **Step 1: Preview del build.** `npm run build`, luego preview `preview`. En cada una de las 6 páginas: contenido visible, animaciones del hero en home, menú móvil (`resize_window` mobile), enlaces `/#planes` desde una landing, "Otros servicios" navega, servicio preseleccionado en el formulario; consola sin errores ni avisos de hidratación. No enviar el formulario sin autorización del usuario.

- [ ] **Step 2: README.** Actualizar estructura (`src/content`, `src/pages`, `routes.js`, `seo.js`, `scripts/prerender.js`, `test/`), explicar que el build genera HTML por página, dónde se edita el texto de cada landing y los comandos `npm test` / `npm run test:dist`.

- [ ] **Step 3: Commit** — `docs: documentar landings por servicio y prerender`.

- [ ] **Step 4: Entregar al usuario** la lista de `// TODO:` de `services.js` y la de pendientes fuera de alcance (redirección www, Search Console). No fusionar a `main`.
