# ScaleGrid Tech

Sitio web del estudio **ScaleGrid Tech** — desarrollo web corporativo y MVPs.

## Estructura del repositorio

```
ScaleGrid/
├── landing/      Landing en React 19 + Vite (una sola página)  ← versión activa
├── _respaldo/
│   ├── scalegrid-web/   Frontend original — React 19 + Vite + React Router
│   └── scalegrid-api/   Backend original  — CodeIgniter 4 + MySQL (API REST)
└── Demo/         Prototipo HTML original (referencia de diseño)
```

## Landing (`landing/`)

Una sola página, solo en español, enfocada en desarrollo de sitios web:
hero, banda de servicios, servicios (sitios corporativos, landing pages,
tiendas en línea, negocios locales, portafolios, micrositios, blogs, hosting y
mantenimiento), proceso, compromisos, planes (a cotizar), lo que incluye, FAQ y
contacto. Cada sección es un componente en `src/components/` y sus textos
viven en ese mismo archivo.

Usa los mismos estilos, tipografías y logo del frontend React original
(`src/styles/styles.css` es una copia de `src/index.css`).

- **Formulario:** guarda cada solicitud en Firestore (colección `contactos`,
  ver `src/lib/firebase.js`). Firestore se descarga solo al enviar.
- **Opcionales** (en `src/config.js`): `WHATSAPP_NUMBER` muestra el botón
  flotante y `AGENDA_URL` (Calendly / Cal.com) muestra la sección de agenda.
- **Animaciones:** GSAP (SplitText + ScrambleText) instalado desde npm.

### Ver en local

```bash
cd landing && npm install && npm run dev
```

Abre http://localhost:5500.

### Publicar

```bash
cd landing && npm run build && cd .. && firebase deploy --only hosting
```

Firebase Hosting publica `landing/dist/` (ver `firebase.json`).

## Identidad visual

Paleta **Deep Slate** (`#12181F`) + **Emerald/Mint** (`#10B981`). Tipografías
IBM Plex Mono / IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal"
con el imagotipo del dragón modular.
