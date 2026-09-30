<?php

namespace App\Services\Software;

use App\Enums\TipoLicencia;
use App\Enums\TipoSoftware;
use App\Models\Equipo_Software;
use App\Models\Licencia;
use App\Models\Software;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class LicenciaService
{
    public function __construct(private AsignacionLicencias $asignacion) {}

    private const POR_PAGINA = 10;

    // =========================================================
    //  LECTURA
    // =========================================================

    public function listar(Request $request): array
    {
        $query = Licencia::query()
            ->with(['software:id,tipo,nombre,nombre_mostrar,version', 'creador:id,name', 'actualizador:id,name'])
            ->withCount('instalaciones')
            // Instalaciones del mismo software que esperan licencia (no alcanzan los puestos)
            ->addSelect(['sin_licencia_count' => Equipo_Software::query()
                ->selectRaw('count(*)')
                ->whereColumn('equipo_software.software_id', 'licencias.software_id')
                ->whereNull('equipo_software.licencia_id')
                ->whereNull('equipo_software.deleted_at'),
            ]);

        $filtros = $this->aplicarFiltros($query, $request);

        return [
            'licencias' => $query
                // Primero lo que requiere atención: las que vencen antes (las perpetuas al final)
                ->orderByRaw('fecha_vencimiento IS NULL')
                ->orderBy('fecha_vencimiento')
                ->orderBy('id')
                ->paginate(self::POR_PAGINA)
                ->withQueryString(),
            'countDeleted' => Licencia::onlyTrashed()->count(),
            'search' => $request->input('search', ''),
            'filters' => $filtros,
            // Resumen de licencias activas para las tarjetas superiores (independiente de los filtros)
            'resumen' => collect(Licencia::VIGENCIAS)->mapWithKeys(fn ($v) => [
                $v => Licencia::where('estado', true)->vigencia([$v])->count(),
            ]),
            ...$this->opcionesFormulario(),
        ];
    }

    public function listarEliminadas(Request $request): array
    {
        $query = Licencia::onlyTrashed()
            ->with(['software:id,tipo,nombre,nombre_mostrar,version', 'eliminador:id,name']);

        $this->aplicarFiltros($query, $request);

        return [
            'licencias' => $query->orderByDesc('deleted_at')->paginate(self::POR_PAGINA)->withQueryString(),
            'search' => $request->input('search', ''),
        ];
    }

    /** Datos para los selects del formulario y los filtros. */
    public function opcionesFormulario(): array
    {
        return [
            'softwareOpciones' => Software::query()
                ->where('estado', true)
                ->orderByDesc('requiere_licencia')
                ->orderBy('tipo')
                ->orderBy('nombre')
                ->get(['id', 'tipo', 'nombre', 'nombre_mostrar', 'version', 'requiere_licencia'])
                ->map(fn (Software $s) => [
                    'id' => $s->id,
                    'nombre' => $s->nombre_completo,
                    'tipo' => $s->tipo->etiqueta(),
                    'requiere_licencia' => $s->requiere_licencia,
                ]),
            'tiposLicencia' => TipoLicencia::opciones(),
            'diasPorVencer' => Licencia::DIAS_POR_VENCER,
        ];
    }

    private function aplicarFiltros(Builder $query, Request $request): array
    {
        $filtros = [];

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function (Builder $q) use ($search) {
                $q->where('proveedor', 'ILIKE', "%{$search}%")
                    ->orWhere('numero_documento', 'ILIKE', "%{$search}%")
                    ->orWhereHas('software', fn (Builder $s) => $s
                        ->where('nombre', 'ILIKE', "%{$search}%")
                        ->orWhere('nombre_mostrar', 'ILIKE', "%{$search}%"));
            });
        }

        $tipos = array_values(array_intersect($this->valores($request, 'tipo_licencia'), array_column(TipoLicencia::cases(), 'value')));
        if ($tipos) {
            $query->whereIn('tipo_licencia', $tipos);
            $filtros['tipo_licencia'] = $tipos;
        }

        $vigencias = array_values(array_intersect($this->valores($request, 'vigencia'), Licencia::VIGENCIAS));
        if ($vigencias) {
            $query->vigencia($vigencias);
            $filtros['vigencia'] = $vigencias;
        }

        $tiposSoftware = array_values(array_intersect($this->valores($request, 'tipo_software'), array_column(TipoSoftware::cases(), 'value')));
        if ($tiposSoftware) {
            $query->whereHas('software', fn (Builder $s) => $s->whereIn('tipo', $tiposSoftware));
            $filtros['tipo_software'] = $tiposSoftware;
        }

        return $filtros;
    }

    /** Filtro de selección múltiple: acepta "a,b" o array. */
    private function valores(Request $request, string $param): array
    {
        $valor = $request->input($param);
        if ($valor === null || $valor === '' || $valor === []) {
            return [];
        }
        $valores = is_array($valor) ? $valor : explode(',', (string) $valor);

        return array_values(array_filter(array_map('trim', $valores), fn ($v) => $v !== '' && $v !== '__toggle_all__'));
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function crear(array $datos): Licencia
    {
        $licencia = Licencia::create([
            ...$this->normalizar($datos),
            'creado_por' => auth()->id(),
            'actualizado_por' => auth()->id(),
        ]);

        $this->asignacion->asignarPendientes($licencia->software_id);

        return $licencia;
    }

    public function actualizar(Licencia $licencia, array $datos): Licencia
    {
        $datos = $this->normalizar($datos);

        // Clave vacía al editar = conservar la actual (el formulario nunca recibe la clave guardada)
        if (blank($datos['clave'] ?? null)) {
            unset($datos['clave']);
        }

        $softwareAnterior = $licencia->software_id;
        $licencia->update([...$datos, 'actualizado_por' => auth()->id()]);

        if ($licencia->software_id !== $softwareAnterior) {
            $this->asignacion->liberarTodas($licencia);
        }
        // Más puestos, otra fecha o reactivada: puede tomar instalaciones que esperaban licencia
        $this->asignacion->asignarPendientes($licencia->software_id);

        return $licencia;
    }

    public function cambiarEstado(Licencia $licencia): Licencia
    {
        $licencia->update(['estado' => ! $licencia->estado, 'actualizado_por' => auth()->id()]);

        if ($licencia->estado) {
            $this->asignacion->asignarPendientes($licencia->software_id);
        }

        return $licencia;
    }

    public function eliminar(Licencia $licencia): void
    {
        if ($licencia->estado) {
            throw ValidationException::withMessages(['general' => 'Desactiva la licencia antes de eliminarla.']);
        }

        $enUso = $licencia->instalaciones()->count();
        if ($enUso > 0) {
            throw ValidationException::withMessages([
                'general' => "No se puede eliminar: {$enUso} equipos usan esta licencia. Libéralos primero.",
            ]);
        }

        DB::transaction(function () use ($licencia) {
            $licencia->update(['eliminado_por' => auth()->id()]);
            $licencia->delete();
        });
    }

    public function restaurar(Licencia $licencia): Licencia
    {
        DB::transaction(function () use ($licencia) {
            $licencia->restore();
            $licencia->update(['eliminado_por' => null, 'actualizado_por' => auth()->id()]);
        });

        return $licencia;
    }

    public function eliminarDefinitivo(Licencia $licencia): void
    {
        // La FK equipo_software.licencia_id es nullOnDelete: no bloquea, pero dejaría equipos
        // sin licencia sin que nadie lo note. Se exige que no tenga instalaciones (ni en papelera).
        if (Equipo_Software::withTrashed()->where('licencia_id', $licencia->id)->exists()) {
            throw ValidationException::withMessages([
                'general' => 'No se puede eliminar definitivamente: tiene instalaciones registradas.',
            ]);
        }

        $licencia->forceDelete();
    }

    /** Devuelve la clave descifrada (se usa solo desde el endpoint con permiso ver-clave). */
    public function revelarClave(Licencia $licencia): ?string
    {
        return $licencia->clave;
    }

    private function normalizar(array $datos): array
    {
        // Sin costo no tiene sentido guardar moneda
        if (blank($datos['costo'] ?? null)) {
            $datos['costo'] = null;
            $datos['moneda'] = null;
        }

        return $datos;
    }
}
