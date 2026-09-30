<?php

namespace App\Services\Software;

use App\Enums\TipoSoftware;
use App\Models\Equipo_Software;
use App\Models\Licencia;
use App\Models\Software;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SoftwareService
{
    private const POR_PAGINA = 10;

    // =========================================================
    //  LECTURA
    // =========================================================

    public function listar(TipoSoftware $tipo, Request $request): array
    {
        $query = Software::query()
            ->where('tipo', $tipo)
            ->with(['creador:id,name', 'actualizador:id,name'])
            ->withCount('licencias');

        $this->aplicarBusqueda($query, $request->input('search'));

        return [
            'items' => $query
                ->orderBy('nombre')
                ->orderBy('version')
                ->paginate(self::POR_PAGINA)
                ->withQueryString(),
            'countDeleted' => Software::onlyTrashed()->where('tipo', $tipo)->count(),
            'search' => $request->input('search', ''),
        ];
    }

    public function listarEliminados(TipoSoftware $tipo, Request $request): array
    {
        $query = Software::onlyTrashed()
            ->where('tipo', $tipo)
            ->with('eliminador:id,name');

        $this->aplicarBusqueda($query, $request->input('search'));

        return [
            'items' => $query
                ->orderByDesc('deleted_at')
                ->paginate(self::POR_PAGINA)
                ->withQueryString(),
            'search' => $request->input('search', ''),
        ];
    }

    private function aplicarBusqueda(Builder $query, ?string $search): void
    {
        if (blank($search)) {
            return;
        }

        $query->where(function (Builder $q) use ($search) {
            $q->where('nombre', 'ILIKE', "%{$search}%")
                ->orWhere('nombre_mostrar', 'ILIKE', "%{$search}%")
                ->orWhere('version', 'ILIKE', "%{$search}%")
                ->orWhere('fabricante', 'ILIKE', "%{$search}%")
                ->orWhere('stack_front', 'ILIKE', "%{$search}%")
                ->orWhere('stack_back', 'ILIKE', "%{$search}%")
                ->orWhere('stack_db', 'ILIKE', "%{$search}%");
        });
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function crear(TipoSoftware $tipo, array $datos): Software
    {
        return Software::create([
            ...$datos,
            'tipo' => $tipo,
            'creado_por' => auth()->id(),
            'actualizado_por' => auth()->id(),
        ]);
    }

    public function actualizar(Software $software, array $datos): Software
    {
        // El tipo no se modifica: para "moverlo" se elimina y se crea en el otro tipo
        unset($datos['tipo']);

        $software->update([
            ...$datos,
            'actualizado_por' => auth()->id(),
        ]);

        return $software;
    }

    public function cambiarEstado(Software $software): Software
    {
        $software->update([
            'estado' => ! $software->estado,
            'actualizado_por' => auth()->id(),
        ]);

        return $software;
    }

    /**
     * Envía a la papelera. Solo se permite si está inactivo y no está instalado en ningún equipo.
     */
    public function eliminar(Software $software): void
    {
        if ($software->estado) {
            throw ValidationException::withMessages([
                'general' => 'Desactiva el registro antes de eliminarlo.',
            ]);
        }

        if (Equipo_Software::where('software_id', $software->id)->exists()) {
            throw ValidationException::withMessages([
                'general' => 'No se puede eliminar: está instalado en uno o más equipos.',
            ]);
        }

        DB::transaction(function () use ($software) {
            $software->update(['eliminado_por' => auth()->id()]);
            $software->delete();
        });
    }

    public function restaurar(Software $software): Software
    {
        DB::transaction(function () use ($software) {
            $software->restore();
            $software->update([
                'eliminado_por' => null,
                'actualizado_por' => auth()->id(),
            ]);
        });

        return $software;
    }

    /**
     * Borrado físico. Las FK de licencias y equipo_software son RESTRICT,
     * así que validamos antes para devolver un mensaje claro en vez de un error SQL.
     */
    public function eliminarDefinitivo(Software $software): void
    {
        $tieneLicencias = Licencia::withTrashed()->where('software_id', $software->id)->exists();
        $tieneEquipos = Equipo_Software::withTrashed()->where('software_id', $software->id)->exists();

        if ($tieneLicencias || $tieneEquipos) {
            throw ValidationException::withMessages([
                'general' => 'No se puede eliminar definitivamente: tiene licencias o instalaciones registradas (aunque estén en la papelera).',
            ]);
        }

        $software->forceDelete();
    }
}
