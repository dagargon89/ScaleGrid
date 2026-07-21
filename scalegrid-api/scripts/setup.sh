#!/usr/bin/env bash
#
# Completa el esqueleto de CodeIgniter 4 tras `composer install`.
# Copia desde el framework (vendor/) todos los archivos de configuración por
# defecto que este proyecto NO personaliza, sin sobrescribir los propios
# (Routes.php, Filters.php, Cors.php, Paths.php).
#
# Uso:  bash scripts/setup.sh
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

FW="vendor/codeigniter4/framework"

if [ ! -d "$FW" ]; then
  echo "✗ No se encontró $FW. Ejecuta primero: composer install"
  exit 1
fi

echo "→ Copiando configs por defecto que faltan (sin sobrescribir las propias)…"
for f in "$FW"/app/Config/*.php; do
  base="$(basename "$f")"
  if [ ! -f "app/Config/$base" ]; then
    cp "$f" "app/Config/$base"
    echo "   + app/Config/$base"
  fi
done

# Subdirectorios de Config (p. ej. Boot/ con development.php, production.php).
for dir in "$FW"/app/Config/*/; do
  [ -d "$dir" ] || continue
  name="$(basename "$dir")"
  if [ ! -d "app/Config/$name" ]; then
    cp -r "$dir" "app/Config/$name"
    echo "   + app/Config/$name/ (dir)"
  fi
done

# Registro de rutas de vistas/errores por defecto (si no existen).
[ -d app/Views ] || cp -r "$FW/app/Views" app/Views 2>/dev/null || true

# .env a partir del ejemplo si aún no existe.
if [ ! -f .env ] && [ -f env ]; then
  cp env .env
  echo "   + .env (copiado de env)"
fi

echo "✓ Setup completo."
echo
echo "Siguientes pasos:"
echo "  1) Edita .env (base de datos MySQL y app.allowedOrigins)."
echo "  2) php spark migrate"
echo "  3) php spark db:seed DatabaseSeeder"
echo "  4) php spark serve   # http://localhost:8080"
