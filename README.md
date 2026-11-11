# ScaleGrid Tech

Sitio del estudio **ScaleGrid Tech** — desarrollo de sitios web, landing
pages y sitios corporativos. En español, hecho con React 19 + Vite: una home
(hero, servicios, proceso, compromisos, planes, lo que incluye, FAQ y contacto)
y una landing por servicio:

| Ruta | Servicio |
|---|---|
| `/sitios-web-corporativos/` | Sitios web corporativos e institucionales |
| `/landing-pages/` | Landing pages |
| `/portafolios-y-sitios-personales/` | Portafolios y sitios personales |
| `/micrositios-y-eventos/` | Micrositios y eventos |
| `/blogs-y-sitios-de-contenido/` | Blogs y sitios de contenido |
| `/hosting-y-mantenimiento/` | Hosting y mantenimiento |

Tiendas en línea y sitios para negocios locales están **desactivados** (`active: false`
en `src/content/services.js`): sin página, sin enlaces y sin opción en el formulario.
Su dirección responde con la 404. Para reactivarlos, quita `active: false` y vuelve a
registrar su apertura en `src/components/demos/index.js`.

`npm run build` genera el HTML de cada página ya armado (prerender), con su
título, description, canonical, Open Graph y datos estructurados (JSON-LD),
además de `sitemap.xml`.

## Estructura

```
ScaleGrid/
├── index.html           Plantilla HTML (el prerender inserta el <head> y el contenido)
├── public/              Archivos servidos tal cual (logo, favicon, robots.txt)
├── scripts/prerender.js Post-build: escribe dist/<ruta>/index.html y sitemap.xml
├── src/
│   ├── content/         Textos editables: services.js (landings) y faq.js (FAQ de la home)
│   ├── pages/           HomePage y ServicePage (plantilla única de landing)
│   ├── components/      Una sección de la página por componente
│   ├── hooks/           useReveal: animaciones al hacer scroll y contadores
│   ├── lib/sendContact.js  Envía el formulario de contacto por correo (Web3Forms)
│   ├── assets/          Tipografías y logo
│   ├── styles/          styles.css (paleta, tipografías y estilos)
│   ├── config.js        Correo, WhatsApp, agenda y access key de Web3Forms
│   ├── routes.js        Rutas y metadata de cada página
│   ├── seo.js           <head>, JSON-LD y sitemap
│   ├── App.jsx          Layout común; elige la página según la ruta
│   ├── entry-server.jsx Render en Node para el prerender
│   └── main.jsx         Hidrata el HTML prerenderizado (o renderiza en dev)
├── test/                Pruebas con node:test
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
- **Texto de las landings:** se edita en `src/content/services.js` (título,
  description, secciones y preguntas de cada servicio). Para agregar una landing,
  se agrega un objeto ahí; la ruta, el sitemap y el JSON-LD salen de esos datos.
- **En dev** la pestaña no muestra título: el `<head>` de cada página se genera
  solo en el build. Para ver el sitio tal como se publica:

  ```bash
  npm run build
  npm run preview
  ```

## Pruebas

```bash
npm test            # contenido, rutas, metadata y JSON-LD
npm run build
npm run test:dist   # revisa el HTML generado en dist/
```

## Modo próximamente

Mientras el contenido no esté listo, `COMING_SOON = true` en `src/config.js`
publica solo una página "próximamente" en `/` (con formulario de contacto). El
build no genera las landings, el sitemap queda con `/` y el `.htaccess` redirige
las landings a `/` con un 302 temporal.

- **Volver al sitio completo:** `COMING_SOON = false`, commit y push a `main`.
- **Ver el sitio completo en local mientras tanto:** cambia `COMING_SOON` a
  `false` solo en tu máquina, corre `npm run dev` y no lo commitees.
- `npm run test:dist` revisa el modo con el que se hizo el build.

## Modo mantenimiento

`MAINTENANCE = true` en `src/config.js` publica solo una página "en mantenimiento"
en `/`, sin formulario y marcada como `noindex`. Funciona igual que el modo
próximamente (una sola página, las landings redirigen a `/` con 302) y tiene
prioridad sobre `COMING_SOON`. Para volver, regresa `MAINTENANCE` a `false`,
commit y push a `main`.

## Página 404

Con el sitio completo, el build escribe `dist/404.html` y agrega
`ErrorDocument 404 /404.html` al `.htaccess`, así que Apache la sirve con el
código 404 para cualquier ruta que no exista. No aparece en el sitemap.

## Publicar (Hostinger)

En la configuración del despliegue:

| Campo | Valor |
|---|---|
| Directorio raíz | `./` |
| Comando de build | `npm run build` |
| Directorio de salida | `dist` |
| Versión de Node | 24 (mínimo 20.19) |

## Identidad visual

Paleta **Deep Slate** (`#12181F`) + **Emerald/Mint** (`#10B981`). Tipografías
IBM Plex Mono / IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal"
con el imagotipo del dragón modular.
