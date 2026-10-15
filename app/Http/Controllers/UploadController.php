<?php

namespace App\Http\Controllers;

use App\Models\Firma;
use App\Models\FirmaUsuario;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class UploadController extends Controller
{
    /** Tipos que el navegador puede mostrar en línea; el resto se descarga (evita HTML/SVG con scripts). */
    private const TIPOS_EN_LINEA = [
        'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/bmp', 'application/pdf',
    ];

    public function show(Request $request, string $path): BinaryFileResponse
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

        if (! $this->puedeVer($request->user(), $path)) {
            abort(403);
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

    /**
     * Las firmas no las ve cualquiera con sesión:
     * - firmas/ (las de las actas): quien puede abrir esa acta (ActaPolicy::view).
     * - firmas_usuarios/ (las de TI): quien administra las firmas, o el dueño de la firma.
     * El resto (evidencias de equipos) lo ve cualquier usuario con sesión.
     */
    private function puedeVer(User $user, string $path): bool
    {
        if (str_starts_with($path, 'firmas/')) {
            if ($user->can('inventario.actas.ver-todas')) {
                return true;
            }

            $acta = Firma::where('ruta_imagen_firma', $path)->first()?->acta;

            return $acta !== null && Gate::forUser($user)->allows('view', $acta);
        }

        if (str_starts_with($path, 'firmas_usuarios/')) {
            return $user->can('inventario.firmas-usuarios.ver')
                || FirmaUsuario::withTrashed()->where('ruta_imagen', $path)->where('user_id', $user->id)->exists();
        }

        return true;
    }
}
