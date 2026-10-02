<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    public function show(string $path)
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

        return response()->file($disk->path($path), [
            'Content-Type' => $disk->mimeType($path) ?: 'application/octet-stream',
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }
}
