#!/bin/sh
set -e

cd /var/www/html

# Cuando el contenedor se usa para un comando puntual
# (p. ej. `docker compose run --rm app php artisan key:generate --show`)
# no se migra ni se cachea nada: solo se ejecuta el comando.
case "$1" in
    supervisord|/usr/bin/supervisord) ;;
    *)
        exec "$@"
        ;;
esac

echo >&2 "[nexus] Preparando contenedor..."

# Directorios escribibles (pueden venir vacios desde un volumen montado)
mkdir -p storage/framework/cache/data storage/framework/sessions \
         storage/framework/views storage/logs storage/app/uploads \
         storage/app/imports bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

# APP_KEY: si no viene por entorno, se genera una efimera y se avisa.
if [ -z "${APP_KEY}" ]; then
    echo >&2 "[nexus] ADVERTENCIA: APP_KEY vacia. Generando una temporal."
    echo >&2 "[nexus] Define APP_KEY en el .env del servidor o las sesiones se invalidaran en cada reinicio."
    APP_KEY="base64:$(head -c 32 /dev/urandom | base64)"
    export APP_KEY
fi

# Espera a la base de datos antes de migrar (si hay host configurado)
if [ -n "${DB_HOST}" ]; then
    echo >&2 "[nexus] Esperando a la base de datos en ${DB_HOST}:${DB_PORT:-5432}..."
    i=0
    until php -r '
        $h=getenv("DB_HOST"); $p=getenv("DB_PORT") ?: 5432;
        exit(@fsockopen($h,(int)$p,$e,$s,2) ? 0 : 1);
    '; do
        i=$((i + 1))
        if [ "$i" -ge 30 ]; then
            echo >&2 "[nexus] ERROR: la base de datos no responde tras 60s."
            exit 1
        fi
        sleep 2
    done
    echo >&2 "[nexus] Base de datos disponible."
fi

# Enlace publico a storage (ignora el error si ya existe)
php artisan storage:link --quiet 2>/dev/null || true

# Versiones anteriores enlazaban public/uploads al disco de archivos: nginx los servía sin sesión.
# Se quita solo el enlace (no la carpeta destino); ahora se entregan por /uploads con login.
if [ -L public/uploads ]; then
    rm -f public/uploads
fi

# Migraciones (desactivar con RUN_MIGRATIONS=false)
if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
    echo >&2 "[nexus] Ejecutando migraciones..."
    php artisan migrate --force --no-interaction
fi

# Seeders iniciales (roles, permisos, usuario admin). Solo bajo demanda.
if [ "${RUN_SEEDERS:-false}" = "true" ]; then
    echo >&2 "[nexus] Ejecutando seeders..."
    php artisan db:seed --force --no-interaction
fi

# Cache de configuracion, rutas, vistas y eventos
echo >&2 "[nexus] Optimizando cache de la aplicacion..."
php artisan optimize:clear --no-interaction >/dev/null 2>&1 || true
php artisan config:cache --no-interaction
php artisan route:cache --no-interaction
php artisan view:cache --no-interaction
php artisan event:cache --no-interaction || true

chown -R www-data:www-data bootstrap/cache storage

echo >&2 "[nexus] Listo. Iniciando servicios."
exec "$@"
