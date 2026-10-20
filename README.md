# ScaleGrid Tech

Landing del estudio **ScaleGrid Tech** — desarrollo de sitios web, landing
pages y tiendas en línea. Una sola página en español, hecha con React 19 + Vite:
hero, servicios, proceso, compromisos, planes (a cotizar), lo que incluye, FAQ
y contacto.

## Estructura

```
ScaleGrid/
├── index.html           Entrada de Vite (título y metadatos)
├── public/              Archivos servidos tal cual (logo, favicon, robots.txt)
├── src/
│   ├── components/      Una sección de la página por componente, con sus textos
│   ├── hooks/           useReveal: animaciones al hacer scroll y contadores
│   ├── lib/firebase.js  Guarda las solicitudes de contacto en Firestore
│   ├── assets/          Tipografías y logo
│   ├── styles/          styles.css (paleta, tipografías y estilos)
│   ├── config.js        Correo, WhatsApp, agenda y config de Firebase
│   ├── App.jsx
│   └── main.jsx
├── firebase.json        Hosting (publica dist/) y reglas de Firestore
└── firestore.rules
```

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:5500.

- **Formulario:** guarda cada solicitud en Firestore (colección `contactos`).
  Firestore se descarga solo al enviar el formulario.
- **Opcionales** (en `src/config.js`): `WHATSAPP_NUMBER` muestra el botón
  flotante y `AGENDA_URL` (Calendly / Cal.com) muestra la sección de agenda.
- **Animaciones:** GSAP (SplitText + ScrambleText).

## Publicar

```bash
npm run build
firebase deploy --only hosting
```

## Identidad visual

Paleta **Deep Slate** (`#12181F`) + **Emerald/Mint** (`#10B981`). Tipografías
IBM Plex Mono / IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal"
con el imagotipo del dragón modular.
