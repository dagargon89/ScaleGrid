# ScaleGrid Tech — Frontend (React + Vite)

Sitio web multipágina del estudio ScaleGrid Tech. Construido con React 19,
Vite y React Router. Consume la API del backend en CodeIgniter 4 (`../scalegrid-api`)
para el formulario de contacto y el blog, con fallback a datos locales cuando
la API no está configurada.

## Requisitos

- Node.js 18+ (recomendado 20+)

## Puesta en marcha

```bash
npm install
cp .env.example .env      # ajusta VITE_API_URL
npm run dev               # http://localhost:5173
```

## Variables de entorno

| Variable                | Descripción                                                        |
| ----------------------- | ------------------------------------------------------------------ |
| `VITE_API_URL`          | URL base del backend CI4 (p. ej. `http://localhost:8080`). Vacío = modo demo con datos locales. |
| `VITE_WHATSAPP_NUMBER`  | Número de WhatsApp (con lada, sin `+`) para el botón flotante. Vacío = oculto. |
| `VITE_AGENDA_URL`       | Link de Calendly/Cal.com para el embed en Contacto. Vacío = oculto. |
| `VITE_GA_ID`            | ID de Google Analytics (GA4), p. ej. `G-XXXX`. Vacío = sin analytics. |

## Scripts

- `npm run dev` — servidor de desarrollo con HMR
- `npm run build` — build de producción en `dist/`
- `npm run preview` — sirve el build localmente
- `npm run lint` — ESLint

## Arquitectura

```
src/
  main.jsx                 BrowserRouter + LanguageProvider
  App.jsx                  Definición de rutas
  i18n.js                  Diccionarios ES / EN (fuente única de textos)
  context/LanguageContext  Estado de idioma + helper T()
  hooks/useReveal.js       Reveal-on-scroll + contadores animados
  lib/api.js               Cliente REST del backend CI4
  components/              Header, MobileDrawer, Footer, Layout
  pages/                   Home, Servicios, Portafolio, CasoEstudio,
                           SobreMi, Blog, BlogPost, Contacto, Legal, NotFound
  data/                    Datos semilla (casos, artículos) + normalizador
```

### Rutas

| Ruta                 | Página                        |
| -------------------- | ----------------------------- |
| `/`                  | Home (landing)                |
| `/servicios`         | Detalle de servicios          |
| `/portafolio`        | Grid de casos con filtros     |
| `/portafolio/:slug`  | Caso de estudio individual    |
| `/sobre-mi`          | Marca personal / equipo       |
| `/blog`              | Listado de artículos          |
| `/blog/:slug`        | Artículo                      |
| `/contacto`          | Formulario funcional          |
| `/aviso-privacidad`  | Aviso de Privacidad (LFPDPPP) |
| `/terminos`          | Términos y Condiciones        |
| `/admin/login`       | Acceso al panel               |
| `/admin`             | Panel: dashboard, artículos, portafolio, leads |
| `*`                  | 404                           |

### Panel de administración

En `/admin` (requiere `VITE_API_URL` y el backend con Shield). Login contra
`/api/auth/login`; el token `Bearer` se guarda en `localStorage` y se envía en
las llamadas a `/api/admin/*`. Desde el panel se gestionan artículos del blog,
casos del portafolio y los leads del formulario.

### Integraciones

- **WhatsApp**: botón flotante (`VITE_WHATSAPP_NUMBER`).
- **Agenda**: embed de Calendly/Cal.com en Contacto (`VITE_AGENDA_URL`).
- **Analytics/SEO**: GA4 (`VITE_GA_ID`), meta/OG por página, `robots.txt` y `sitemap.xml` en `public/`.

## Despliegue

El build es estático (`dist/`). Para que las rutas de React Router funcionen
en Apache, `public/.htaccess` se copia al build con el fallback a `index.html`.
En Nginx usa `try_files $uri /index.html;`.

## Paleta y estilo

Deep Slate (`#12181F`) + Emerald/Mint (`#10B981`). Tipografías IBM Plex Mono /
IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal".
