# ScaleGrid Tech — API (CodeIgniter 4 + MySQL)

Backend REST del sitio ScaleGrid Tech. Expone endpoints para el formulario de
contacto (leads), el blog y el portafolio. Construido con **CodeIgniter 4.7** y
**MySQL**.

## Requisitos

- PHP 8.1+
- Composer
- MySQL 5.7+ / 8.x — o Docker, para levantarlo con el compose incluido

## Base de datos en desarrollo (Docker)

Si no tienes MySQL instalado, `docker-compose.yml` levanta uno listo para usar:

```bash
docker compose up -d --wait     # MySQL 8.4 en localhost:3306
docker compose down             # detener (los datos persisten)
docker compose down -v          # detener y borrar los datos
```

Crea la base `scalegrid` con el usuario `scalegrid` / `scalegrid`. Los valores
correspondientes en `.env`:

```
database.default.hostname = 127.0.0.1
database.default.database = scalegrid
database.default.username = scalegrid
database.default.password = scalegrid
```

> Credenciales de desarrollo, deliberadamente triviales. **No uses este compose
> en producción.**

## Puesta en marcha

```bash
cd scalegrid-api

# 1) Instala el framework (CodeIgniter) y dependencias
composer install

# 2) Completa el esqueleto del framework y crea .env
bash scripts/setup.sh

# 3) Edita .env  → base de datos MySQL y orígenes CORS permitidos
#    database.default.*  y  app.allowedOrigins

# 4) Crea las tablas (incluye las de Shield: usuarios, tokens, grupos)
php spark migrate --all

# 5) (Opcional) Carga contenido de ejemplo (blog + portafolio)
php spark db:seed DatabaseSeeder

# 6) Crea el usuario administrador del panel (lee admin.* de .env)
php spark db:seed AdminUserSeeder

# 7) Levanta el servidor de desarrollo
php spark serve            # http://localhost:8080
```

> Autenticación con **CodeIgniter Shield** (access tokens). El panel de React
> hace login en `/api/auth/login` y usa el token `Bearer` en los endpoints
> `/api/admin/*`. El usuario inicial y su contraseña se definen en `.env`
> (`admin.email`, `admin.password`) — **cámbialos en producción**.

> `scripts/setup.sh` copia desde `vendor/codeigniter4/framework` los archivos de
> configuración por defecto que este repo **no** personaliza, sin sobrescribir
> los propios (`Routes.php`, `Filters.php`, `Cors.php`, `Paths.php`). Así el
> repositorio queda ligero y siempre alineado con la versión del framework.

## Configuración relevante (`.env`)

| Clave                     | Descripción                                              |
| ------------------------- | -------------------------------------------------------- |
| `app.baseURL`             | URL base de la API (p. ej. `http://localhost:8080/`)     |
| `app.allowedOrigins`      | Orígenes CORS permitidos, separados por coma (el frontend)|
| `database.default.*`      | Conexión MySQL                                           |

## Endpoints

| Método | Ruta                     | Descripción                          |
| ------ | ------------------------ | ------------------------------------ |
| GET    | `/`                      | Health check                         |
| POST   | `/api/contacts`          | Registra un lead del formulario      |
| GET    | `/api/articles`          | Lista de artículos publicados        |
| GET    | `/api/articles/{slug}`   | Artículo por slug                    |
| GET    | `/api/portfolio`         | Casos de portafolio publicados       |
| GET    | `/api/portfolio/{slug}`  | Caso por slug                        |

### Autenticación (panel)

| Método | Ruta               | Descripción                              |
| ------ | ------------------ | ---------------------------------------- |
| POST   | `/api/auth/login`  | Login; devuelve un access token (Bearer) |
| POST   | `/api/auth/logout` | Revoca los tokens (requiere token)       |
| GET    | `/api/auth/me`     | Usuario autenticado (requiere token)     |

### Admin (requiere header `Authorization: Bearer <token>`)

| Método            | Ruta                          | Descripción                       |
| ----------------- | ----------------------------- | --------------------------------- |
| GET/POST          | `/api/admin/articles`         | Listar (incl. borradores) / crear |
| GET/PUT/PATCH/DEL | `/api/admin/articles/{id}`    | Ver / editar / eliminar artículo  |
| GET/POST          | `/api/admin/portfolio`        | Listar / crear caso               |
| GET/PUT/PATCH/DEL | `/api/admin/portfolio/{id}`   | Ver / editar / eliminar caso      |
| GET               | `/api/admin/leads`            | Listar leads                      |
| PATCH/DEL         | `/api/admin/leads/{id}`       | Cambiar estado / eliminar lead    |

### Ejemplo — crear lead

```bash
curl -X POST http://localhost:8080/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@acme.com","message":"Hola","service":"Web Corporativa","budget":"$10k – $25k","lang":"es"}'
```

Respuesta `201`:

```json
{ "status": "ok", "message": "Solicitud recibida. Te contactaremos en menos de 24 h." }
```

Errores de validación → `400` con `{ "messages": { "email": "..." } }`.

## Estructura

```
app/
  Config/          Routes, Filters, Cors, Paths (el resto viene del framework)
  Controllers/Api/ Contacts, Articles, Portfolio (ResourceController)
  Models/          ContactModel, ArticleModel, PortfolioModel
  Database/
    Migrations/    contacts, articles, portfolio_cases
    Seeds/         ArticleSeeder, PortfolioSeeder, DatabaseSeeder
```

## Modelo de datos

- **contacts** — leads del formulario (`name`, `email`, `service`, `budget`, `message`, `lang`, `ip_address`, `status`).
- **articles** — blog bilingüe (`slug`, `category`, `title_es/en`, `excerpt_es/en`, `body_es/en`, `published_at`).
- **portfolio_cases** — casos bilingües con métricas y `stack`/`results` en columnas JSON.

El frontend (`../scalegrid-web`) normaliza estas filas y funciona igual con datos
locales de respaldo cuando la API no está disponible (`VITE_API_URL` vacío).

## Notas de seguridad

- CORS restringe los orígenes a `app.allowedOrigins`.
- Toda entrada del formulario pasa por reglas de validación del modelo.
- Los campos permitidos están acotados con `$allowedFields` (protección contra mass-assignment).
- Para producción: sirve tras HTTPS, considera rate-limiting en `/api/contacts`
  y un honeypot/captcha si aparece spam.
