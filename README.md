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
│   ├── lib/sendContact.js  Envía el formulario de contacto por correo (Web3Forms)
│   ├── assets/          Tipografías y logo
│   ├── styles/          styles.css (paleta, tipografías y estilos)
│   ├── config.js        Correo, WhatsApp, agenda y access key de Web3Forms
│   ├── App.jsx
│   └── main.jsx
└── vite.config.js
```

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:5500.

- **Formulario:** cada solicitud llega por correo a `CONTACT_EMAIL` mediante
  [Web3Forms](https://web3forms.com). La access key va en `src/config.js`.
- **Opcionales** (en `src/config.js`): `WHATSAPP_NUMBER` muestra el botón
  flotante y `AGENDA_URL` (Calendly / Cal.com) muestra la sección de agenda.
- **Animaciones:** GSAP (SplitText + ScrambleText).

## Publicar (Hostinger)

En la configuración del despliegue:

| Campo | Valor |
|---|---|
| Directorio raíz | `./` |
| Comando de build | `npm run build` |
| Directorio de salida | `dist` |
| Versión de Node | 22 (mínimo 20.19) |

## Identidad visual

Paleta **Deep Slate** (`#12181F`) + **Emerald/Mint** (`#10B981`). Tipografías
IBM Plex Mono / IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal"
con el imagotipo del dragón modular.
