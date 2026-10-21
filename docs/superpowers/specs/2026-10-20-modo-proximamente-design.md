# Modo "próximamente" para scalegridtech.com — Diseño

**Fecha:** 2026-10-20
**Rama:** `feat/proximamente` (no se fusiona ni se sube a `main` sin aprobación explícita)

## Objetivo

Mientras el contenido del sitio no esté listo (textos reales, `TODO` de las
landings, precios, portafolio), publicar en scalegridtech.com una sola página
"próximamente" dinámica y agradable que permita **contactar al estudio de
inmediato**. Se entra y se sale del modo con un solo interruptor; con el
interruptor apagado, el sitio vuelve exactamente al estado actual.

Duración esperada: semanas.

**Criterios de éxito**

- `COMING_SOON = true` en `src/config.js` → `npm run build` publica solo
  `dist/index.html` (página próximamente, prerenderizada), `sitemap.xml` con `/`
  y un `.htaccess` con 302 de las landings a `/`. No se generan landings.
- `COMING_SOON = false` → el build es idéntico en comportamiento al actual
  (6 páginas, sitemap de 6 URLs, `.htaccess` solo con la regla de `www`).
- El formulario de contacto de la página próximamente envía a `contacto@` por
  Web3Forms, igual que hoy.
- La página es indexable (200), con title, description, canonical y JSON-LD
  `ProfessionalService`.
- Con `prefers-reduced-motion: reduce` no hay animaciones.
- Sin dependencias nuevas; el build sigue funcionando en Hostinger sin cambios
  de configuración.

**Fuera de alcance:** cuenta regresiva o fecha de lanzamiento, captura de
correos para aviso, analítica, cambios a las landings o a la home.

## Decisiones

- **200 y no 503:** el modo dura semanas; un 503 prolongado hace que Google
  retire las páginas. El dominio es nuevo, así que perder la indexación de las
  landings durante este periodo cuesta poco.
- **302 (temporal) de las landings a `/`:** enlaces compartidos no terminan en
  404 y Google entiende que es temporal.
- **Sin header ni footer del sitio en modo próximamente:** sus enlaces apuntan a
  secciones y landings que no existen en este modo.
- **Ver el sitio completo en privado:** poner `COMING_SOON = false` solo en local
  y usar `npm run dev` / `npm run preview` (documentado en el README).

## Estructura de código

| Archivo | Cambio |
|---|---|
| `src/config.js` | `export const COMING_SOON = true;` con comentario. |
| `src/routes.js` | `COMING_SOON_ROUTE` (path `/`, title, description, `comingSoon: true`); `getRoutes(comingSoon)` → `[COMING_SOON_ROUTE]` o las 6 rutas actuales; `ROUTES = getRoutes(COMING_SOON)`. `findRoute` sigue igual sobre `ROUTES`. |
| `src/seo.js` | `jsonLd` para la ruta próximamente → solo `ProfessionalService`. `sitemapXml(routes = ROUTES)`. Nueva `comingSoonRedirects(): string` con el bloque de reglas 302 de las 5 landings. |
| `src/App.jsx` | Si la ruta es `comingSoon`, renderiza solo `ComingSoonPage` + `WhatsAppButton` (sin Header, MobileDrawer ni Footer). |
| `src/pages/ComingSoonPage.jsx` | Página nueva (ver abajo). Reutiliza `Brand`, `Contact` y estilos existentes. |
| `src/components/BuildTerminal.jsx` | Terminal animada; el texto completo va en el HTML del servidor. |
| `src/styles/styles.css` | Bloque `/* ── Próximamente ── */` con tokens existentes + `@media (prefers-reduced-motion: reduce)`. |
| `scripts/prerender.js` | Si `COMING_SOON`, agrega `comingSoonRedirects()` al final de `dist/.htaccess`. |
| `test/*` | Pruebas de ambos modos (ver Verificación). |
| `README.md` | Cómo activar/desactivar el modo y cómo ver el sitio completo en local. |

## Página `ComingSoonPage`

1. **Barra superior:** `Brand` y botón `contactanos()` → `#contacto`.
2. **Bloque principal** (fondo de rejilla + brillo, como el hero), dos columnas que
   en móvil se apilan:
   - Izquierda: etiqueta `// nuevo_sitio · en_construcción`; H1 **"Estamos
     construyendo nuestro nuevo sitio."** con entrada por palabras (GSAP
     SplitText, igual que el hero); párrafo *"Mientras lo terminamos, seguimos
     trabajando: diseñamos y desarrollamos landing pages, sitios corporativos y
     tiendas en línea. Cuéntanos tu proyecto y te respondemos en menos de 24 h
     hábiles."*; fichas con los 5 servicios (nombres de `SERVICE_PAGES`); botón
     "Cotiza tu proyecto →" → `#contacto`.
   - Derecha: el dragón flotando detrás de una ventana de terminal
     (`BuildTerminal`).
3. **`Contact`:** el formulario actual sin cambios.
4. **Pie mínimo:** `© {año} ScaleGrid Tech · Ciudad Juárez, Chihuahua` y el correo.

### `BuildTerminal`

Líneas (el texto completo se renderiza en el servidor):

```
> npm run build scalegridtech.com
✓ diseño ........... listo
✓ landing_pages .... listo
◌ contenido ........ en progreso
[██████████████░░░░] 78%
```

En el navegador: escribe las líneas una a una, la barra avanza hasta un tope
entre 80 % y 90 % (nunca 100 %), pausa y repite. Con
`prefers-reduced-motion: reduce` se muestra estática y completa. La animación
corre en `useEffect` (no altera el render del servidor; sin desajustes de
hidratación) y se limpia al desmontar.

## Metadata

- Title: `ScaleGrid Tech | Desarrollo web en Ciudad Juárez` (≤ 60).
- Description: `Nuestro nuevo sitio está en construcción. Desarrollamos landing pages, sitios corporativos y tiendas en línea. Cuéntanos tu proyecto.` (≤ 155).
- Canonical `https://scalegridtech.com/`, `og:*` como el resto del sitio.
- JSON-LD: `ProfessionalService` (el mismo de la home, con dirección en Ciudad Juárez).

## `.htaccess` en modo próximamente

Se agrega después de la regla de `www`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^(sitios-web-corporativos|landing-pages|tiendas-en-linea|sitios-para-negocios-locales|hosting-y-mantenimiento)/?$ / [R=302,L]
</IfModule>
```

La lista sale de `SERVICE_PAGES`.

## Verificación

1. Unitarias (`npm test`, independientes del valor del interruptor):
   - `getRoutes(true)` → una ruta `/` con `comingSoon: true`, title ≤ 60 y
     description ≤ 155; `getRoutes(false)` → las 6 rutas actuales.
   - `jsonLd` de la ruta próximamente → `["ProfessionalService"]`.
   - `sitemapXml(getRoutes(true))` → 1 `<loc>`; con `false` → 6.
   - `comingSoonRedirects()` contiene los 5 slugs y `R=302`.
2. `npm run test:dist` revisa el modo con el que se hizo el build:
   - Próximamente: solo `dist/index.html` (no existen carpetas de landings), con
     su title, H1, el texto de la terminal, el formulario (`id="f_email"`), sin
     `href="/#servicios"`; sitemap con 1 URL; `.htaccess` con la regla de `www` y
     las 302.
   - Sitio completo: las pruebas actuales.
3. Navegador (`npm run preview`): animaciones (H1, terminal, dragón), móvil sin
   desbordes, reduced-motion estático, consola sin errores ni avisos de
   hidratación, `/landing-pages/` → home (en producción vía 302). El envío real del
   formulario solo con autorización.
4. Se construye y prueba también con `COMING_SOON = false` para confirmar que el
   sitio completo no cambió.
