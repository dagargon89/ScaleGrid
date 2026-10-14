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

Una sola página con la información principal del sitio: hero, servicios,
stack, proceso, cifras, portafolio (con filtro corporativo / MVP), modelos de
trabajo, sobre mí, testimonios, FAQ y contacto. Bilingüe ES/EN.

Usa los mismos estilos, tipografías, imágenes y textos del frontend React
(`css/styles.css` es una copia de `src/index.css`; `js/i18n.js` de `src/i18n.js`).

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
