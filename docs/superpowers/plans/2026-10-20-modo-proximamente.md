# Modo "próximamente" — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un interruptor `COMING_SOON` que publica solo una página "próximamente" dinámica con formulario de contacto, y que con `false` deja el sitio completo intacto.

**Architecture:** `routes.js` arma las rutas con `getRoutes(comingSoon)`; con el modo activo hay una sola ruta `/` marcada `comingSoon`, que `App` dibuja con `ComingSoonPage` sin el header/footer del sitio. El prerender existente escribe solo esa página y agrega 302 de las landings al `.htaccess`.

**Tech Stack:** React 19, Vite 7, GSAP (ya instalado), `node:test`.

**Spec:** `docs/superpowers/specs/2026-10-20-modo-proximamente-design.md`

## Global Constraints

- Rama `feat/proximamente`. Nada se fusiona ni se sube a `main` sin aprobación explícita del usuario.
- Sin dependencias nuevas. `npm run build` debe seguir corriendo en Hostinger sin cambios.
- Con `COMING_SOON = false` el sitio completo no cambia (6 páginas, sitemap de 6 URLs, `.htaccess` solo con la regla de `www`).
- Title próximamente: `ScaleGrid Tech | Desarrollo web en Ciudad Juárez`. Description: `Nuestro nuevo sitio está en construcción. Desarrollamos landing pages, sitios corporativos y tiendas en línea. Cuéntanos tu proyecto.`
- H1: `Estamos construyendo nuestro nuevo sitio.` Párrafo y líneas de la terminal: exactamente los del spec.
- Respuesta 200 indexable; landings → `/` con `R=302`.
- `prefers-reduced-motion: reduce` → sin animaciones (ni GSAP, ni terminal, ni flotación).
- Commits en español (`feat(proximamente): …`), terminando con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Enlace viejo a una landing en modo próximamente** (`/landing-pages/`, `/landing-pages`): se espera llegar a la home con 302, no un 404. → prueba de `.htaccess` en Task 3.
2. **Apagar el interruptor** (`COMING_SOON = false`): se espera el sitio completo idéntico al actual. → build + `test:dist` en modo `false` en Task 3.
3. **Cualquier ruta en dev con el modo activo** (`/tiendas-en-linea/`, `/x`): se espera la página próximamente, nunca la landing ni pantalla en blanco. → prueba de `findRoute` en Task 1.
4. **Hidratación** de la terminal animada y del año del pie: sin avisos en consola. → animación solo en `useEffect`; consola revisada en Task 4.
5. **Movimiento reducido**: terminal completa y estática, H1 sin animar. → verificación con emulación en Task 4.

---

### Task 1: Rutas, SEO y redirecciones del modo próximamente

**Files:**
- Modify: `src/config.js`, `src/routes.js`, `src/seo.js`, `test/routes.test.js`, `test/seo.test.js`

**Interfaces:**
- Produces:
  - `config.js`: `export const COMING_SOON = false;` (Task 3 lo pasa a `true`), con comentario `// true = publica solo la página "próximamente" (ver README).`
  - `routes.js`: `COMING_SOON_ROUTE = { path: "/", title, description, comingSoon: true }`; `SITE_ROUTES` (las 6 actuales); `getRoutes(comingSoon: boolean): Route[]`; `ROUTES = getRoutes(COMING_SOON)`; `findRoute(pathname: string, routes = ROUTES): Route` — en modo próximamente toda ruta devuelve `COMING_SOON_ROUTE`.
  - `seo.js`: `jsonLd(route)` → `[ProfessionalService]` si `route.comingSoon`; `sitemapXml(routes = ROUTES): string`; `comingSoonRedirects(): string` — bloque `<IfModule mod_rewrite.c>` con `RewriteEngine On` y `RewriteRule ^(<slugs separados por |>)/?$ / [R=302,L]`, slugs tomados de `SERVICE_PAGES`.

- [ ] **Step 1: Actualizar pruebas existentes** que asumen el sitio completo para usar `getRoutes(false)` / `findRoute(p, getRoutes(false))` en lugar de `ROUTES` (`test/routes.test.js`, `test/seo.test.js`).

- [ ] **Step 2: Escribir pruebas nuevas (fallan).**
  - `routes.test.js`: `getRoutes(true)` tiene 1 ruta, `path "/"`, `comingSoon === true`, title y description exactos de Global Constraints, `title.length <= 60`, `description.length <= 155`; `getRoutes(false).length === 6`; `findRoute("/tiendas-en-linea/", getRoutes(true)).comingSoon === true` y lo mismo con `"/x"`.
  - `seo.test.js`: `jsonLd(getRoutes(true)[0])` tipos `["ProfessionalService"]`; `sitemapXml(getRoutes(true))` 1 `<loc>`, `sitemapXml(getRoutes(false))` 6; `comingSoonRedirects()` contiene los 5 slugs, `R=302`, `<IfModule mod_rewrite.c>`; `headTags(getRoutes(true)[0])` contiene canonical `https://scalegridtech.com/`.

- [ ] **Step 3: Correr `npm test`.** Esperado: FAIL (`getRoutes` no existe).

- [ ] **Step 4: Implementar** con las firmas de arriba.

- [ ] **Step 5: Correr `npm test`, `npm run build`, `npm run test:dist`.** Esperado: todo PASS (modo `false`, sitio sin cambios).

- [ ] **Step 6: Commit** — `feat(proximamente): rutas, SEO y redirecciones del modo próximamente`.

---

### Task 2: Página próximamente y terminal animada

**Files:**
- Create: `src/pages/ComingSoonPage.jsx`, `src/components/BuildTerminal.jsx`
- Modify: `src/App.jsx`, `src/styles/styles.css`

**Interfaces:**
- Consumes: `findRoute`, `route.comingSoon` (Task 1); `SERVICE_PAGES` (nombres para las fichas); `Brand`, `Contact`, `CONTACT_EMAIL`.
- Produces: `ComingSoonPage({ service, onServiceChange })`; `BuildTerminal()` sin props.

- [ ] **Step 1: `App`.** Si `findRoute(path).comingSoon`, renderiza `<ComingSoonPage …/>` + `<WhatsAppButton />` y nada más (sin `Header`, `MobileDrawer`, `Footer`). `useReveal()` sigue corriendo.

- [ ] **Step 2: `BuildTerminal`.** Render del servidor: ventana con barra de tres puntos y las 5 líneas del spec completas (`78%`). En `useEffect`: si `matchMedia("(prefers-reduced-motion: reduce)").matches`, no hace nada; si no, reescribe las líneas carácter a carácter (~35 ms), luego anima la barra hasta un tope aleatorio entre 80 y 90 % actualizando el porcentaje, pausa ~2.5 s y repite. Limpia timers al desmontar. La barra son 18 celdas `█`/`░`.

- [ ] **Step 3: `ComingSoonPage`.** Estructura y textos exactos del spec: barra superior (`Brand` + botón `contactanos()` → `#contacto`); sección `.soon-hero` con `.grid` y `.glow`, columna izquierda (etiqueta, H1, párrafo, fichas `.soon-chips` con `SERVICE_PAGES.map(p => p.name)`, botón "Cotiza tu proyecto →"), columna derecha (dragón con flotación detrás de `BuildTerminal`); `Contact`; pie `© {año} ScaleGrid Tech · Ciudad Juárez, Chihuahua` + enlace `mailto:` (span del año con `suppressHydrationWarning`). Entrada del H1 con SplitText como en `Hero.jsx`, omitida con movimiento reducido.

- [ ] **Step 4: CSS** en un bloque `/* ── Próximamente ── */` al final de `styles.css`, solo con tokens existentes. Dos columnas → una bajo 980 px. `@media (prefers-reduced-motion: reduce)` desactiva la flotación del dragón y el cursor parpadeante.

- [ ] **Step 5: Verificar en dev** con `COMING_SOON = true` solo de forma temporal (no se commitea en esta tarea): `/` y `/tiendas-en-linea/` muestran la página próximamente; la terminal anima; sin errores de consola. Regresar `COMING_SOON = false`. `npm test` PASS; `npm run build` OK.

- [ ] **Step 6: Commit** — `feat(proximamente): página próximamente con terminal animada`.

---

### Task 3: Prerender, `.htaccess`, activación y README

**Files:**
- Modify: `scripts/prerender.js`, `test/dist.test.js`, `src/config.js`, `README.md`

**Interfaces:**
- Consumes: `COMING_SOON`, `ROUTES`, `comingSoonRedirects`, `sitemapXml` (Task 1).

- [ ] **Step 1: Hacer `test/dist.test.js` dependiente del modo (falla).** Importar `COMING_SOON`. Las pruebas actuales corren solo si `!COMING_SOON` (envolver en `if`/`describe` con `skip`). Pruebas nuevas si `COMING_SOON`:
  - `dist/index.html` existe, `data-route="/"`, `<title>ScaleGrid Tech | Desarrollo web en Ciudad Juárez</title>`, H1 `Estamos construyendo nuestro nuevo sitio.`, `npm run build scalegridtech.com`, `id="f_email"`, sin `href="/#servicios"`, sin `Confidencial`.
  - No existe ninguna carpeta `dist/<slug>` de `SERVICE_PAGES`.
  - `sitemap.xml` con 1 `<loc>`.
  - `.htaccess` contiene la regla de `www` y `[R=302,L]` con los 5 slugs.
  - Assets referenciados existen.

- [ ] **Step 2: Poner `COMING_SOON = true`, correr `npm run build && npm run test:dist`.** Esperado: FAIL en `.htaccess` (aún sin 302).

- [ ] **Step 3: `prerender.js`:** si `COMING_SOON`, agregar `"\n" + comingSoonRedirects()` al final de `dist/.htaccess` y registrar `prerender: .htaccess (próximamente)`.

- [ ] **Step 4: Correr `npm run build && npm run test:dist` y `npm test`.** Esperado: PASS.

- [ ] **Step 5: Modo `false`.** Poner `COMING_SOON = false` temporalmente, `npm run build && npm run test:dist` → PASS (sitio completo intacto, `.htaccess` sin 302). Regresar a `true`.

- [ ] **Step 6: README.** Sección "Modo próximamente": qué hace el interruptor, cómo publicarlo/quitarlo (cambiar `COMING_SOON` y push), y cómo ver el sitio completo en local (`false` solo en local + `npm run dev`, sin commitear).

- [ ] **Step 7: Commit** — `feat(proximamente): activar el modo próximamente`.

---

### Task 4: Verificación en navegador

- [ ] **Step 1:** `npm run build` (modo `true`) y preview `preview`. Revisar: H1 animado, terminal escribiendo y barra que no llega a 100 %, dragón flotando, botones bajan al formulario, select del formulario funcional, móvil (375 px) sin desborde, consola sin errores ni avisos de hidratación. No enviar el formulario sin autorización.
- [ ] **Step 2: Movimiento reducido.** El navegador del panel no emula `prefers-reduced-motion`; verificarlo así: en dev, con `javascript_tool`, sobrescribir `window.matchMedia` para que `(prefers-reduced-motion: reduce)` devuelva `matches: true` antes de cargar el módulo (`navigate` + script de inicio no disponible → recargar con un parámetro `?rm=1` que **no** existe en producción no es aceptable). Si no se puede emular, revisar el código: la salida temprana en `BuildTerminal`/H1 y la regla CSS existen, y reportarlo como verificado solo por lectura.
- [ ] **Step 3:** Reportar al usuario; no fusionar ni hacer push.
