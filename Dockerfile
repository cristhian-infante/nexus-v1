# syntax=docker/dockerfile:1

###############################################################################
# Etapa base: PHP 8.4 CLI + extensiones requeridas por Nexus
#   - pdo_pgsql            -> PostgreSQL (la app lo requiere: ILIKE, indices
#                             unicos parciales, SET CONSTRAINTS)
#   - gd                   -> dompdf (PDF de actas) y phpspreadsheet
#   - zip                  -> phpspreadsheet (xlsx)
#   - intl, bcmath, exif   -> formatos/monedas/imagenes
#   - pcntl                -> workers de cola y Reverb
###############################################################################
FROM php:8.4-cli-alpine AS base

RUN apk add --no-cache \
        libpng libjpeg-turbo freetype libzip icu-libs oniguruma libxml2 libpq \
    && apk add --no-cache --virtual .build-deps \
        $PHPIZE_DEPS libpng-dev libjpeg-turbo-dev freetype-dev libzip-dev \
        icu-dev oniguruma-dev libxml2-dev libpq-dev linux-headers \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" \
        pdo_pgsql gd zip intl bcmath exif pcntl opcache \
    && apk del .build-deps

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

ENV APP_ENV=production DB_CONNECTION=sqlite

# Clave ficticia para los comandos de artisan que corren durante el build
# (package:discover, wayfinder:generate). Se pasa por comando, no como ENV,
# para no dejarla en ninguna capa de la imagen.
ENV BUILD_CIPHER=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=

WORKDIR /var/www/html

###############################################################################
# Etapa vendor: dependencias PHP de produccion
###############################################################################
FROM base AS vendor

ENV COMPOSER_ALLOW_SUPERUSER=1

COPY composer.json composer.lock ./
RUN composer install \
        --no-dev --no-scripts --no-autoloader \
        --prefer-dist --no-interaction --no-progress

COPY . .
RUN APP_KEY=$BUILD_CIPHER composer install \
        --no-dev --optimize-autoloader --classmap-authoritative \
        --no-interaction --no-progress

###############################################################################
# Etapa assets: build de Vite.
# Necesita PHP + vendor porque el plugin de Wayfinder ejecuta `php artisan`
# durante el build para generar las rutas tipadas.
###############################################################################
FROM base AS assets

RUN apk add --no-cache nodejs npm

# Variables VITE_*: se incrustan en el bundle, por eso son de build, no de runtime.
ARG VITE_APP_NAME=Nexus
ARG VITE_UPLOADS_URL=/uploads
ENV VITE_APP_NAME=${VITE_APP_NAME}     VITE_UPLOADS_URL=${VITE_UPLOADS_URL}
# Tiempo real (Reverb) visto desde el navegador: dominio publico y 443. Sin la llave, las
# pantallas no se conectan y se actualizan consultando cada 30 s.
ARG VITE_REVERB_APP_KEY=
ARG VITE_REVERB_HOST=
ARG VITE_REVERB_PORT=443
ARG VITE_REVERB_SCHEME=https
ENV VITE_REVERB_APP_KEY=${VITE_REVERB_APP_KEY}     VITE_REVERB_HOST=${VITE_REVERB_HOST}     VITE_REVERB_PORT=${VITE_REVERB_PORT}     VITE_REVERB_SCHEME=${VITE_REVERB_SCHEME}

COPY --from=vendor /var/www/html/vendor ./vendor
COPY . .

# storage/framework no viaja en el repositorio (esta en .gitignore) y artisan
# lo necesita para compilar las vistas durante `wayfinder:generate`.
RUN mkdir -p storage/framework/cache/data storage/framework/sessions              storage/framework/views bootstrap/cache

RUN npm ci --no-audit --no-fund \
    && APP_KEY=$BUILD_CIPHER npm run build \
    && rm -rf node_modules

###############################################################################
# Etapa final: nginx + php-fpm + supervisor en un solo contenedor
###############################################################################
FROM php:8.4-fpm-alpine AS app

RUN apk add --no-cache \
        nginx supervisor tzdata \
        libpng libjpeg-turbo freetype libzip icu-libs oniguruma libxml2 libpq \
    && apk add --no-cache --virtual .build-deps \
        $PHPIZE_DEPS libpng-dev libjpeg-turbo-dev freetype-dev libzip-dev \
        icu-dev oniguruma-dev libxml2-dev libpq-dev linux-headers \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" \
        pdo_pgsql gd zip intl bcmath exif pcntl opcache \
    && apk del .build-deps \
    && rm -rf /var/cache/apk/*

ENV TZ=America/Lima \
    APP_ENV=production \
    APP_DEBUG=false \
    OCTANE_SERVER= \
    PHP_MEMORY_LIMIT=512M \
    PHP_UPLOAD_MAX_FILESIZE=64M \
    PHP_POST_MAX_SIZE=64M

WORKDIR /var/www/html

# Configuracion de servicios
COPY docker/php.ini             /usr/local/etc/php/conf.d/zz-nexus.ini
COPY docker/php-fpm.conf        /usr/local/etc/php-fpm.d/zz-nexus.conf
COPY docker/nginx.conf          /etc/nginx/nginx.conf
COPY docker/supervisord.conf    /etc/supervisord.conf
COPY docker/entrypoint.sh       /usr/local/bin/entrypoint
RUN chmod +x /usr/local/bin/entrypoint

# Codigo de la aplicacion + dependencias + assets compilados
COPY --chown=www-data:www-data . .
COPY --from=vendor --chown=www-data:www-data /var/www/html/vendor ./vendor
COPY --from=assets --chown=www-data:www-data /var/www/html/public/build ./public/build

RUN rm -rf docker Dockerfile docker-compose.yml \
    && mkdir -p storage/framework/{cache/data,sessions,testing,views} \
                storage/logs storage/app/uploads bootstrap/cache \
                /var/log/supervisor /var/lib/nginx/tmp /run/nginx \
    && chown -R www-data:www-data storage bootstrap/cache /var/lib/nginx /run/nginx

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
    CMD php -r 'exit(@file_get_contents("http://127.0.0.1/up") !== false ? 0 : 1);'

ENTRYPOINT ["entrypoint"]
CMD ["supervisord", "-c", "/etc/supervisord.conf"]
