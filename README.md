# ScaleGrid Tech

Sitio web del estudio **ScaleGrid Tech** — desarrollo web corporativo y MVPs.

## Estructura del repositorio

```
ScaleGrid/
├── landing/      Landing estática (HTML + CSS + JS), sin backend  ← versión activa
├── _respaldo/
│   ├── scalegrid-web/   Frontend original — React 19 + Vite + React Router
│   └── scalegrid-api/   Backend original  — CodeIgniter 4 + MySQL (API REST)
└── Demo/         Prototipo HTML original (referencia de diseño)
```

## Landing (`landing/`)

Una sola página, solo en español, enfocada en desarrollo de sitios web:
hero, banda de servicios, servicios (sitios corporativos, landing pages,
tiendas en línea, negocios locales, portafolios, micrositios, blogs, hosting y
mantenimiento), proceso, compromisos, planes (a cotizar), sobre mí, FAQ y
contacto. Los textos están directamente en `index.html`.

Usa los mismos estilos, tipografías y logo del frontend React
(`css/styles.css` es una copia de `src/index.css`).

- **Sin backend:** el formulario de contacto abre el cliente de correo del
  visitante (`mailto:`) con el mensaje ya armado.
- **Opcionales** (en `js/main.js`): `WHATSAPP_NUMBER` muestra el botón flotante
  y `AGENDA_URL` (Calendly / Cal.com) muestra la sección de agenda.
- **Animaciones:** GSAP se carga desde CDN; si no carga, el sitio se muestra
  igual sin las animaciones del hero.

### Ver en local

```bash
python -m http.server 5500 --directory landing
```

Abre http://localhost:5500. Para publicar, sube el contenido de `landing/` a
cualquier hosting estático (Netlify, Vercel, GitHub Pages, Apache, etc.).

## Identidad visual

Paleta **Deep Slate** (`#12181F`) + **Emerald/Mint** (`#10B981`). Tipografías
IBM Plex Mono / IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal"
con el imagotipo del dragón modular.
