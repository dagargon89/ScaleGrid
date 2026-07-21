# ScaleGrid Tech

Sitio web del estudio **ScaleGrid Tech** — desarrollo web corporativo y MVPs.
De landing de una sola página a **sitio completo multipágina** con backend propio.

## Estructura del repositorio

```
ScaleGrid/
├── scalegrid-web/   Frontend — React 19 + Vite + React Router
├── scalegrid-api/   Backend  — CodeIgniter 4 + MySQL (API REST)
└── Demo/            Prototipo HTML original (referencia de diseño)
```

## Arquitectura

- **Frontend** (`scalegrid-web`): SPA multipágina. Home, Servicios, Portafolio +
  casos de estudio, Sobre mí, Blog + artículos, Contacto y páginas legales.
  Bilingüe ES/EN. Consume la API con fallback a datos locales.
- **Backend** (`scalegrid-api`): API REST para leads del formulario, blog y
  portafolio. MySQL como base de datos.

```
[ Navegador ] ──> React (scalegrid-web) ──HTTP/JSON──> CI4 (scalegrid-api) ──> MySQL
```

## Puesta en marcha rápida

```bash
# Backend
cd scalegrid-api && composer install && bash scripts/setup.sh
#   edita .env, luego:
php spark migrate && php spark db:seed DatabaseSeeder && php spark serve   # :8080

# Frontend (en otra terminal)
cd scalegrid-web && npm install
cp .env.example .env    # VITE_API_URL=http://localhost:8080
npm run dev             # :5173
```

Cada subproyecto tiene su propio README con detalle:
[`scalegrid-web/README.md`](scalegrid-web/README.md) ·
[`scalegrid-api/README.md`](scalegrid-api/README.md).

## Identidad visual

Paleta **Deep Slate** (`#12181F`) + **Emerald/Mint** (`#10B981`). Tipografías
IBM Plex Mono / IBM Plex Sans / Space Grotesk. Estética "dev-studio / terminal"
con el imagotipo del dragón modular.
