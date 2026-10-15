<?php

namespace App\Services\Inventario\FirmasUsuarios;

use App\Models\FirmaUsuario;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class FirmaUsuarioService
{
    // =========================================================
    //  LECTURA
    // =========================================================

    public function listar(Request $request): array
    {
        $query = FirmaUsuario::with([
            'user:id,name,email',
            'creador:id,name',
        ]);

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nombre_mostrar', 'ILIKE', "%{$search}%")
                    ->orWhere('cargo', 'ILIKE', "%{$search}%")
                    ->orWhereHas('user', fn ($u) => $u
                        ->where('name', 'ILIKE', "%{$search}%")
                        ->orWhere('email', 'ILIKE', "%{$search}%"));
            });
        }

        if ($request->has('activo') && $request->input('activo') !== '') {
            $query->where('activo', $request->boolean('activo'));
        }

        return [
            'firmas' => $query
                ->orderByDesc('created_at')
                ->paginate(10)
                ->withQueryString(),
            'search' => $request->input('search', ''),
            'usuariosDisponibles' => $this->usuariosSinFirma(),
        ];
    }

    public function listarEliminadas(Request $request): array
    {
        $query = FirmaUsuario::onlyTrashed()
            ->with([
                'user:id,name,email',
                'eliminador:id,name',
            ]);

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nombre_mostrar', 'ILIKE', "%{$search}%")
                    ->orWhere('cargo', 'ILIKE', "%{$search}%");
            });
        }

        return [
            'firmas' => $query->orderByDesc('deleted_at')->paginate(10)->withQueryString(),
            'search' => $request->input('search', ''),
        ];
    }

    /**
     * Usuarios que NO tienen firma activa (para el selector del dialog).
     */
    public function usuariosSinFirma()
    {
        return User::query()
            ->whereDoesntHave('firmaUsuario', fn ($q) => $q->whereNull('deleted_at'))
            ->select('id', 'name', 'email')
            ->orderBy('name')
            ->get();
    }

    // =========================================================
    //  CREAR
    // =========================================================

    public function crear(array $datos, string $firmaBase64): FirmaUsuario
    {
        // Lock para evitar duplicados por doble submit
        $lock = \Cache::lock("firma-usuario:user:{$datos['user_id']}", 10);

        if (! $lock->get()) {
            throw ValidationException::withMessages([
                'general' => 'Ya hay un registro de firma en proceso para este usuario.',
            ]);
        }

        try {
            return DB::transaction(function () use ($datos, $firmaBase64) {
                $rutaImagen = $this->guardarImagen($firmaBase64, $datos['nombre_mostrar']);

                return FirmaUsuario::create([
                    'user_id' => $datos['user_id'],
                    'ruta_imagen' => $rutaImagen,
                    'nombre_mostrar' => $datos['nombre_mostrar'],
                    'cargo' => $datos['cargo'] ?? null,
                    'email_contacto' => $datos['email_contacto'] ?? null,
                    'notas' => $datos['notas'] ?? null,
                    'activo' => $datos['activo'] ?? true,
                    'creado_por' => auth()->id(),
                    'actualizado_por' => auth()->id(),
                ]);
            });
        } finally {
            $lock->release();
        }
    }

    // =========================================================
    //  ACTUALIZAR
    // =========================================================

    public function actualizar(FirmaUsuario $firma, array $datos, ?string $firmaBase64 = null): FirmaUsuario
    {
        return DB::transaction(function () use ($firma, $datos, $firmaBase64) {
            $payload = [
                'user_id' => $datos['user_id'],
                'nombre_mostrar' => $datos['nombre_mostrar'],
                'cargo' => $datos['cargo'] ?? null,
                'email_contacto' => $datos['email_contacto'] ?? null,
                'notas' => $datos['notas'] ?? null,
                'activo' => $datos['activo'] ?? true,
                'actualizado_por' => auth()->id(),
            ];

            // Si viene nueva firma → reemplazar archivo
            if ($firmaBase64) {
                $rutaVieja = $firma->ruta_imagen;
                $payload['ruta_imagen'] = $this->guardarImagen($firmaBase64, $datos['nombre_mostrar']);

                // Borrar imagen anterior (después de guardar la nueva)
                if ($rutaVieja) {
                    Storage::disk('uploads')->delete($rutaVieja);
                }
            }

            $firma->update($payload);

            return $firma->fresh(['user', 'creador', 'actualizador']);
        });
    }

    // =========================================================
    //  ESTADO
    // =========================================================

    public function cambiarEstado(FirmaUsuario $firma): FirmaUsuario
    {
        $firma->update([
            'activo' => ! $firma->activo,
            'actualizado_por' => auth()->id(),
        ]);

        return $firma->fresh();
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR (SOLO SOFT DELETE)
    // =========================================================

    public function eliminar(FirmaUsuario $firma, int $usuarioId): void
    {
        $firma->update(['eliminado_por' => $usuarioId]);
        $firma->delete();
    }

    public function restaurar(FirmaUsuario $firma): void
    {
        $firma->restore();
        $firma->update(['eliminado_por' => null]);
    }

    // =========================================================
    //  HELPERS
    // =========================================================

    /**
     * Guarda una firma base64 en disco y retorna la ruta relativa.
     */
    protected function guardarImagen(string $base64, string $nombre): string
    {
        $base64 = preg_replace('#^data:image/\w+;base64,#i', '', $base64);
        // Estricto: un base64 inválido da false (sin el modo estricto devolvía basura y se guardaba)
        $imagen = base64_decode((string) $base64, true);

        if ($imagen === false || $imagen === '' || getimagesizefromstring($imagen) === false) {
            throw ValidationException::withMessages([
                'firma_base64' => 'La firma no es una imagen válida.',
            ]);
        }

        $slug = Str::slug($nombre) ?: 'firma';
        $nombreArchivo = "firmas_usuarios/{$slug}_".now()->format('YmdHis').'.png';

        Storage::disk('uploads')->put($nombreArchivo, $imagen);

        return $nombreArchivo;
    }
}
