# Nexus ERP

Sistema interno de gestión de activos de TI y operaciones: inventario de equipos,
asignaciones al personal, actas firmadas en PDF, evidencias fotográficas, compras,
mantenimientos, solicitudes y control de accesos por roles y permisos.

## Tabla de contenidos

- [Stack](#stack)
- [Módulos](#módulos)
- [Requisitos del servidor](#requisitos-del-servidor)
- [Despliegue con Docker](#despliegue-con-docker)
- [Variables de entorno](#variables-de-entorno)
- [Operación del día a día](#operación-del-día-a-día)
- [Publicar detrás de un dominio (HTTPS)](#publicar-detrás-de-un-dominio-https)
- [Integración continua (GitLab)](#integración-continua-gitlab)
- [Actualizar a una nueva versión](#actualizar-a-una-nueva-versión)
- [Copias de seguridad](#copias-de-seguridad)
- [Solución de problemas](#solución-de-problemas)
- [Desarrollo local](#desarrollo-local)

---

## Stack

| Capa | Tecnología |
| --- | --- |
| Backend | PHP 8.4 · Laravel 13 · Fortify (auth + 2FA) · Spatie Permission |
| Frontend | React 19 · Inertia 3 · TypeScript · Tailwind 4 · shadcn/Radix |
| Build | Vite 8 · Wayfinder (rutas tipadas) |
| Documentos | dompdf (actas PDF) · PhpSpreadsheet (exportes Excel) |
| Tiempo real | Laravel Reverb + Laravel Echo (opcional) |
| Base de datos | **PostgreSQL 15+** (requerido, ver nota) |
| Colas y caché | Driver `database` (sin Redis obligatorio) |

> **La base de datos debe ser PostgreSQL.** El código usa el operador `ILIKE`
> en las búsquedas de unos 11 controladores, un índice único **parcial**
> (`CREATE UNIQUE INDEX ... WHERE`) en la migración de `asignaciones`, y
> `SET CONSTRAINTS ALL DEFERRED` en los seeders. Nada de eso existe en
> MySQL/MariaDB: las migraciones y las búsquedas fallarían. El `sqlite` que
> aparece en `.env.example` y en `phpunit.xml` viene del starter kit y solo
> alcanza para la suite de pruebas actual, que no toca esas consultas.

## Módulos

- **Seguridad**: usuarios, personas, roles y permisos, papelera y restauración,
  cambio de contraseña forzado en el primer ingreso.
- **Inventario**: tipos de activo, fabricantes, modelos, sistemas operativos,
  antivirus, equipos con historial de estados, asignaciones y devoluciones,
  evidencias, checklist de seguridad y firmas de usuarios.
- **Actas**: generación en PDF, aprobación/rechazo, regeneración y descarga.
- **Operaciones**: compras con documentos adjuntos, tipo de cambio, solicitudes,
  vacaciones y mantenimientos.
- **Dashboard**: indicadores del parque de equipos y detalle por equipo.

---

## Requisitos del servidor

- Linux con **Docker Engine 24+** y **Docker Compose v2** (`docker compose`).
- 2 vCPU y 4 GB de RAM como mínimo recomendado.
- Puertos libres: el de la app (por defecto `8080`) y, si activas Reverb, el `8081`.

> El frontend se compila dentro de la imagen, por lo que el servidor **no**
> necesita PHP, Composer ni Node instalados.

---

## Despliegue con Docker

### 1. Clonar el proyecto

```bash
git clone <url-del-repositorio> nexus
cd nexus
```

### 2. Crear el archivo `.env`

```bash
cp .env.docker.example .env
```

Edita como mínimo: `APP_URL`, `DB_PASSWORD`, el bloque de correo (`MAIL_*`) y
los datos de la empresa (`EMPRESA_*`).

### 3. Generar la clave de la aplicación

```bash
docker compose run --rm --no-deps app php artisan key:generate --show
```

Copia el valor `base64:...` que imprime en la variable `APP_KEY` del `.env`.

> **Importante:** si `APP_KEY` queda vacía, el contenedor genera una temporal en
> cada arranque y todas las sesiones y datos cifrados se invalidan al reiniciar.

### 4. Construir y levantar

```bash
docker compose build
docker compose up -d
```

El primer arranque espera a PostgreSQL, ejecuta las migraciones y cachea la
configuración automáticamente.

### 5. Cargar los datos iniciales (solo la primera vez)

Los permisos y los roles no dependen de nada externo:

```bash
docker compose exec app php artisan db:seed --class=PermisosSeeder --force
docker compose exec app php artisan db:seed --class=RolesSeeder --force
```

Eso crea 166 permisos y los 9 roles (Super Administrador, Administrador,
Gerente TI, Jefe TI, Coordinador/Analista/Asistente Infraestructura,
Coordinador Desarrollo y Empleado).

> **Atención:** `DataFinalSeeder` — el que carga empresas, sedes, cargos,
> personas, usuarios y catálogos de inventario — lee el archivo
> `storage/app/imports/DATA_FINAL.xlsx`, que **no está en el repositorio**. Sin
> él, `php artisan db:seed` avisa `No se encontró el archivo` y en consecuencia
> `UsuarioAdminSeeder` reporta `Usuario "admin@osf.pe" no encontrado`: la base
> queda sin usuarios y no podrás entrar. Copia el archivo antes de sembrar:
>
> ```bash
> # La carpeta la crea el contenedor al arrancar; si el destino no existe,
> # `docker compose cp` falla con "no such directory".
> docker compose exec app mkdir -p storage/app/imports
> docker compose cp DATA_FINAL.xlsx app:/var/www/html/storage/app/imports/
> docker compose exec app chown -R www-data:www-data storage/app/imports
> docker compose exec app php artisan db:seed --force
> ```
>
> Además `DataFinalSeeder` hace `truncate` de las tablas de inventario, usuarios
> y personas antes de importar: ejecútalo solo en una instalación nueva.

El usuario administrador queda asociado al correo **admin@osf.pe**. Cambia su
contraseña en el primer ingreso (el sistema lo exige mediante el flujo de cambio
forzado de contraseña).

Si prefieres no usar el Excel, crea un usuario a mano:

```bash
docker compose exec app php artisan tinker --execute '
$u = App\Models\User::create([
  "name" => "Administrador",
  "email" => "admin@tudominio.com",
  "password" => bcrypt("CAMBIA-ESTA-CLAVE"),
  "estado" => true,
  "must_change_password" => true,
  "email_verified_at" => now(),
]);
$u->assignRole("Super Administrador");
'
```

### 6. Verificar

```bash
curl -I http://localhost:8080/up     # debe responder 200
docker compose ps                    # servicios en estado healthy
docker compose logs -f app
```

---

## Variables de entorno

Las más relevantes; la lista completa está comentada en `.env.docker.example`:

| Variable | Descripción | Valor típico |
| --- | --- | --- |
| `APP_KEY` | Clave de cifrado. **Obligatoria y fija.** | `base64:...` |
| `APP_URL` | URL pública; define enlaces de archivos y correos. | `https://nexus.tudominio.com` |
| `APP_PORT` | Puerto del host donde se publica el contenedor. | `8080` |
| `APP_DEBUG` | Debe ser `false` en producción. | `false` |
| `DB_*` | Conexión a la base de datos; el driver debe ser `pgsql`. | `pgsql` / `postgres` |
| `UPLOADS_PATH` | Carpeta física de archivos subidos dentro del contenedor. | `/var/www/html/storage/app/uploads` |
| `RUN_MIGRATIONS` | Ejecutar migraciones al arrancar. | `true` |
| `RUN_SEEDERS` | Ejecutar seeders al arrancar. | `false` |
| `MAIL_*` | Servidor SMTP para notificaciones. | — |
| `EMPRESA_*` | Nombre, RUC, dirección y logos que salen en los PDFs. | — |
| `SESSION_SECURE_COOKIE` | `true` si sirves por HTTPS. | `true` |
| `TZ` | Zona horaria del contenedor. | `America/Lima` |

### Variables de build (`VITE_*`)

Se incrustan en el bundle de JavaScript, así que se aplican **al construir la
imagen**, no al arrancarla. Cambiarlas exige reconstruir:

- `VITE_APP_NAME` — nombre mostrado en el título de las páginas.
- `VITE_UPLOADS_URL` — prefijo de URL de los archivos subidos (por defecto `/uploads`).

---

## Operación del día a día

```bash
docker compose ps                  # estado de los servicios
docker compose logs -f app         # logs de nginx, php-fpm, colas y scheduler
docker compose restart app         # reiniciar la aplicación
docker compose down                # detener (los volúmenes se conservan)

docker compose exec app php artisan migrate --force
docker compose exec app php artisan queue:restart
docker compose exec app sh         # shell dentro del contenedor
```

### Qué corre dentro del contenedor `app`

Supervisor mantiene vivos cuatro procesos:

| Proceso | Función |
| --- | --- |
| `nginx` | Servidor web en el puerto 80 |
| `php-fpm` | Intérprete PHP |
| `queue` | `queue:work` — trabajos en segundo plano |
| `scheduler` | `schedule:work` — tareas programadas |

### Datos persistentes (volúmenes Docker)

| Volumen | Contenido |
| --- | --- |
| `nexus-postgres` | Base de datos |
| `nexus-uploads` | Evidencias, firmas y documentos de compra |
| `nexus-storage` | Resto de `storage/app`: privados, generados e `imports/` |
| `nexus-logs` | Logs de Laravel |

---

## Publicar detrás de un dominio (HTTPS)

El contenedor sirve HTTP plano y confía en las cabeceras `X-Forwarded-*`, así que
basta con ponerlo detrás de un proxy inverso con certificado.

Ejemplo con nginx en el host:

```nginx
server {
    listen 443 ssl http2;
    server_name nexus.tudominio.com;

    ssl_certificate     /etc/letsencrypt/live/nexus.tudominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nexus.tudominio.com/privkey.pem;

    client_max_body_size 64m;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Con HTTPS activo, en el `.env`: `APP_URL=https://nexus.tudominio.com` y
`SESSION_SECURE_COOKIE=true`. Después `docker compose restart app`.

### WebSockets (opcional)

Solo si activas broadcasting en tiempo real:

```bash
# en el .env: BROADCAST_CONNECTION=reverb + REVERB_APP_ID / KEY / SECRET
docker compose --profile reverb up -d
```

En el proxy del host añade un bloque `location /app` hacia `http://127.0.0.1:8081`
con `proxy_http_version 1.1` y las cabeceras `Upgrade` / `Connection "upgrade"`.

---

## Integración continua (GitLab)

`.gitlab-ci.yml` construye y publica la imagen en `equipotiosf/app-gestion-ti`.

| Evento | Qué hace |
| --- | --- |
| Merge request o rama secundaria | Solo compila la imagen para verificar que el build no se rompe; no publica |
| Push a la rama por defecto | Publica `:latest` y `:sha-<commit corto>` |
| Etiqueta `v1.2.3` | Publica `:1.2.3` y actualiza `:latest` |

Antes del primer pipeline hay que crear dos variables en
**Settings → CI/CD → Variables**, ambas protegidas y la segunda enmascarada:

| Variable | Contenido |
| --- | --- |
| `REGISTRY_USER` | Usuario del registry |
| `REGISTRY_PASSWORD` | Token de acceso del registry |

El pipeline usa Docker-in-Docker con buildx y guarda la caché de capas en
`$IMAGE:buildcache`, así que las construcciones siguientes reutilizan las etapas
de Composer y npm.

Para publicar en el registry propio de GitLab en lugar de Docker Hub, define
además `REGISTRY=$CI_REGISTRY` e `IMAGE_NAME=$CI_REGISTRY_IMAGE`.

### Desplegar la imagen publicada

En el servidor no se construye nada: se usa la imagen del registry. El archivo
`docker-compose.prod.yml` de este repositorio es la configuración lista para un
servidor con **Traefik**; cópialo como `docker-compose.yml` junto a su `.env` y:

```bash
docker compose pull
docker compose up -d
```

Puntos a tener en cuenta en ese archivo:

- La imagen sirve nginx en el **puerto 80**, así que la etiqueta de Traefik es
  `loadbalancer.server.port=80`. El contenedor también expone el 9000 (php-fpm,
  heredado de la imagen base), por eso conviene declarar el puerto de forma
  explícita en vez de dejar que Traefik lo adivine.
- El servicio `app` está en dos redes: `proxy` (la externa de Traefik) e
  `interna`. PostgreSQL vive solo en `interna`, sin puertos publicados, así que
  no es accesible desde fuera del servidor.
- Se añade `traefik.docker.network=proxy` para que Traefik sepa por cuál de las
  dos redes debe contactar al contenedor.
- En el `.env`: `APP_URL=https://tu-dominio` y `SESSION_SECURE_COOKIE=true`. La
  aplicación ya confía en las cabeceras `X-Forwarded-*`, de modo que genera
  enlaces `https` a partir de lo que envía Traefik.
- No hace falta `ports:`; Traefik alcanza el contenedor por la red `proxy`.

---

## Actualizar a una nueva versión

```bash
cd nexus
git pull
docker compose build
docker compose up -d
```

Las migraciones se aplican solas al arrancar y la caché de configuración, rutas y
vistas se regenera en cada inicio. Para revisar los cambios de esquema antes de
aplicarlos, pon `RUN_MIGRATIONS=false` y ejecuta:

```bash
docker compose exec app php artisan migrate --pretend
docker compose exec app php artisan migrate --force
```

---

## Copias de seguridad

```bash
# Base de datos
docker compose exec -T postgres pg_dump -U "$DB_USERNAME" -d "$DB_DATABASE" \
    | gzip > backup-nexus-$(date +%F).sql.gz

# Archivos subidos
docker run --rm -v nexus_nexus-uploads:/data -v "$PWD":/backup alpine \
    tar czf /backup/uploads-$(date +%F).tar.gz -C /data .
```

Restauración de la base de datos:

```bash
gunzip -c backup-nexus-2026-01-31.sql.gz \
    | docker compose exec -T postgres psql -U "$DB_USERNAME" -d "$DB_DATABASE"
```

Guarda también una copia del `.env`: sin el `APP_KEY` original no se pueden
recuperar los datos cifrados ni las sesiones.

---

## Solución de problemas

| Síntoma | Causa probable y solución |
| --- | --- |
| Pantalla en blanco o sin estilos | Los assets no se compilaron: `docker compose build --no-cache app`. |
| `419 Page Expired` al iniciar sesión | `APP_URL` no coincide con la URL real, o el proxy no envía `X-Forwarded-Proto`. |
| `SQLSTATE[08006]` o `could not connect` | PostgreSQL aún no está listo o `DB_HOST` no es `postgres`. Revisa `docker compose logs postgres`. |
| `syntax error at or near "ILIKE"` | Estás apuntando a MySQL o SQLite; la aplicación requiere PostgreSQL. |
| Las evidencias o imágenes no se ven | Revisa `UPLOADS_PATH` y que el volumen `nexus-uploads` esté montado. |
| Error al subir archivos grandes | Sube `client_max_body_size` en el proxy y `PHP_UPLOAD_MAX_FILESIZE` / `PHP_POST_MAX_SIZE` en el servicio `app`. |
| Cambios del `.env` sin efecto | La configuración se cachea al arrancar: `docker compose restart app`. |
| Las colas no procesan nada | `docker compose exec app php artisan queue:restart` y revisa la tabla `failed_jobs`. |

Logs detallados de Laravel:

```bash
docker compose exec app tail -f storage/logs/laravel.log
```

---

## Desarrollo local

Sin Docker, con PHP 8.3+ (incluida la extensión `pdo_pgsql`), PostgreSQL y
Node 22+ instalados. Ajusta el bloque `DB_*` del `.env` a `pgsql` antes de
migrar: el `.env.example` trae `sqlite` por defecto y las búsquedas con
`ILIKE` fallarían.

```bash
composer setup          # instala dependencias, crea .env, migra y compila
composer dev            # servidor + worker de colas + Vite en paralelo
```

Comandos de calidad:

```bash
composer lint           # Pint (formato PHP)
composer types:check    # PHPStan / Larastan
composer test           # Pest + lint + análisis estático
npm run lint            # ESLint
npm run format          # Prettier
npm run types:check     # TypeScript
```

## Estructura del proyecto

```
app/
├── Http/Controllers/   Controladores por módulo (Seguridad, Inventario, Actas, ...)
├── Models/             Modelos Eloquent
├── Services/           Lógica de negocio
└── Policies/           Autorización
resources/js/
├── pages/              Páginas Inertia (una por ruta)
├── components/         Componentes compartidos (shadcn/ui)
├── layouts/            Layouts de la aplicación
└── routes/, actions/   Rutas tipadas generadas por Wayfinder
docker/                 nginx, php-fpm, supervisor y entrypoint de la imagen
database/migrations/    Esquema de la base de datos
database/seeders/       Roles, permisos, catálogos y usuario administrador
```
