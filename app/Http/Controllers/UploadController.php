<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class UploadController extends Controller
{
    /** Tipos que el navegador puede mostrar en línea; el resto se descarga (evita HTML/SVG con scripts). */
    private const TIPOS_EN_LINEA = [
        'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/bmp', 'application/pdf',
    ];

    public function show(string $path): BinaryFileResponse
    {
        // La raiz se resuelve desde el disco 'uploads' (config/filesystems.php),
        // que es ARCHIVOS_PATH/publico (o UPLOADS_PATH). privado/ queda fuera de su alcance.
        $disk = Storage::disk('uploads');

        // Evita salir de la carpeta de uploads con rutas tipo ../
        if (str_contains($path, '..')) {
            abort(404, 'Archivo no encontrado');
        }

        if (! $disk->exists($path)) {
            abort(404, 'Archivo no encontrado');
        }

        $tipo = $disk->mimeType($path) ?: 'application/octet-stream';
        $enLinea = in_array($tipo, self::TIPOS_EN_LINEA, true);

        $respuesta = response()->file($disk->path($path), [
            'Content-Type' => $enLinea ? $tipo : 'application/octet-stream',
            'Cache-Control' => 'private, max-age=86400',
            'X-Content-Type-Options' => 'nosniff',
        ]);

        if (! $enLinea) {
            $respuesta->setContentDisposition('attachment', basename($path));
        }

        return $respuesta;
    }
}
