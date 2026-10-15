<?php

/*
 * Archivos de los módulos, fuera del proyecto para que no crezca: una carpeta general
 * (ARCHIVOS_PATH) con dos subcarpetas.
 *   publico/  → evidencias, firmas, actas, compras: se sirven en /uploads (UploadController, con sesión)
 *   privado/  → adjuntos de tickets: solo por un controlador que valida permisos
 * Sin ARCHIVOS_PATH (p. ej. en Docker) se usan las carpetas de storage, que ya son un volumen.
 */
$archivos = rtrim(str_replace('\\', '/', (string) env('ARCHIVOS_PATH', '')), '/');

return [

    'default' => env('FILESYSTEM_DISK', 'local'),

    'disks' => [

        'local' => [
            'driver' => 'local',
            'root' => storage_path('app/private'),
            'serve' => true,
            'throw' => false,
            'report' => false,
        ],

        'public' => [
            'driver' => 'local',
            'root' => storage_path('app/public'),
            'url' => rtrim((string) env('APP_URL', 'http://localhost'), '/').'/storage',
            'visibility' => 'public',
            'throw' => false,
            'report' => false,
        ],

        // NUEVO DISCO PARA EVIDENCIAS
        'uploads' => [
            'driver' => 'local',
            'root' => env('UPLOADS_PATH', $archivos !== '' ? "{$archivos}/publico" : storage_path('app/uploads')),
            'url' => rtrim((string) env('APP_URL', 'http://localhost'), '/').'/uploads',
            'visibility' => 'public',
            'throw' => false,
            'report' => false,
        ],

        // Archivos privados (adjuntos de tickets): misma carpeta general que uploads, pero en privado/,
        // que NO se publica en /uploads. Solo se entregan por un controlador que valida permisos.
        'uploads_privados' => [
            'driver' => 'local',
            'root' => env('UPLOADS_PRIVADOS_PATH', $archivos !== '' ? "{$archivos}/privado" : storage_path('app/private')),
            'serve' => false,
            'throw' => false,
            'report' => false,
        ],

        's3' => [
            'driver' => 's3',
            'key' => env('AWS_ACCESS_KEY_ID'),
            'secret' => env('AWS_SECRET_ACCESS_KEY'),
            'region' => env('AWS_DEFAULT_REGION'),
            'bucket' => env('AWS_BUCKET'),
            'url' => env('AWS_URL'),
            'endpoint' => env('AWS_ENDPOINT'),
            'use_path_style_endpoint' => env('AWS_USE_PATH_STYLE_ENDPOINT', false),
            'throw' => false,
            'report' => false,
        ],

    ],

    'links' => [
        public_path('storage') => storage_path('app/public'),
        // El disco uploads NO se enlaza en public/: sus archivos (firmas, evidencias) se entregan
        // por UploadController, que exige sesión iniciada.
    ],

];
