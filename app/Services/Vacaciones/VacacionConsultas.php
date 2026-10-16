<?php

namespace App\Services\Vacaciones;

use App\Enums\EstadoVacacion;
use App\Models\User;
use App\Models\Vacacion;
use Illuminate\Http\Request;

/** Lo que muestran las pantallas de vacaciones: listados, detalle y datos del formulario. */
class VacacionConsultas
{
    public const POR_PAGINA = 15;

    /**
     * Listado de todas las vacaciones, con búsqueda por código o colaborador y filtro por estado.
     *
     * @return array<string, mixed>
     */
    public function listar(Request $request, User $usuario): array
    {
        $busqueda = trim($request->string('search')->toString());
        // El filtro llega como "creado,pendiente" o como array, según el componente de filtros
        $valor = $request->input('estado');
        $estados = array_values(array_filter(
            array_map('trim', is_array($valor) ? $valor : explode(',', (string) $valor)),
            fn (string $estado) => EstadoVacacion::tryFrom($estado) !== null,
        ));

        $vacaciones = Vacacion::query()
            ->with(['colaborador.persona', 'creador:id,name'])
            ->when($busqueda !== '', fn ($q) => $q->where(fn ($q) => $q
                ->whereLike('codigo', "%{$busqueda}%")
                ->orWhereHas('colaborador', fn ($u) => $u
                    ->whereLike('name', "%{$busqueda}%")
                    ->orWhereHas('persona', fn ($p) => $p
                        ->whereLike('nombres', "%{$busqueda}%")
                        ->orWhereLike('apellidos', "%{$busqueda}%")
                        ->orWhereLike('numero_documento', "%{$busqueda}%")))))
            ->when($estados !== [], fn ($q) => $q->whereIn('estado', $estados))
            ->orderByDesc('fecha_inicio')
            ->orderByDesc('id')
            ->paginate(self::POR_PAGINA)
            ->withQueryString()
            ->through(fn (Vacacion $vacacion) => $this->fila($vacacion));

        return [
            'vacaciones' => $vacaciones,
            'search' => $busqueda,
            'filters' => $estados === [] ? [] : ['estado' => $estados],
            'estados' => EstadoVacacion::opciones(),
            'porRevisar' => Vacacion::where('estado', EstadoVacacion::PorRevisar)->count(),
            'colaboradores' => $usuario->can('create', Vacacion::class) ? $this->colaboradores() : [],
        ];
    }

    /**
     * Las vacaciones del colaborador que entra.
     *
     * @return array<string, mixed>
     */
    public function mias(User $usuario): array
    {
        return [
            'vacaciones' => Vacacion::query()
                ->delColaborador($usuario->id)
                ->with(['colaborador.persona', 'creador:id,name'])
                ->orderByDesc('fecha_inicio')
                ->get()
                ->map(fn (Vacacion $vacacion) => $this->fila($vacacion)),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function detalle(Vacacion $vacacion, User $usuario): array
    {
        $vacacion->load(['colaborador.persona.cargo', 'colaborador.persona.empresa', 'creador:id,name', 'firmante:id,name']);
        $puedeEditar = $usuario->can('update', $vacacion);
        $estado = $vacacion->estado;

        return [
            'vacacion' => [
                ...$this->fila($vacacion),
                'cargo' => $vacacion->colaborador?->persona?->cargo?->nombre,
                'empresa' => $vacacion->colaborador?->persona?->empresa?->razon_social,
                'motivo' => $vacacion->motivo,
                'formato_nombre' => $vacacion->formato_nombre,
                'formato_subido_at' => $vacacion->formato_subido_at?->toIso8601String(),
                'tiene_formato_firmado' => $vacacion->tiene_formato_firmado,
                'firmante' => $vacacion->firmante?->name,
                'firmado_at' => $vacacion->firmado_at?->toIso8601String(),
                'descripcion_estado' => $estado->descripcion(),
            ],
            'acciones' => [
                'subir_formato' => $estado->aceptaFormato() && $usuario->can('subirFormato', $vacacion),
                'revisar' => $estado === EstadoVacacion::PorRevisar && $puedeEditar,
                'editar' => $estado->esAnulable() && $puedeEditar,
                'anular' => $estado->esAnulable() && $puedeEditar,
                'liquidar' => $estado === EstadoVacacion::Gozado && $puedeEditar,
                'negras' => $estado === EstadoVacacion::Pendiente && $puedeEditar,
            ],
            'esColaborador' => $vacacion->user_id === $usuario->id,
        ];
    }

    /**
     * Personal de TI activo para el formulario de registro: [{ id, nombre, documento }].
     *
     * @return list<array{id: int, nombre: string, documento: ?string}>
     */
    public function colaboradores(): array
    {
        return User::permission(Vacacion::PERMISO_COLABORADOR)
            ->where('estado', true)
            ->with('persona:id,nombres,apellidos,numero_documento')
            ->orderBy('name')
            ->get(['id', 'name', 'persona_id'])
            ->map(fn (User $user) => [
                'id' => $user->id,
                'nombre' => $user->persona?->nombre_completo ?: $user->name,
                'documento' => $user->persona?->numero_documento,
            ])
            ->values()
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function fila(Vacacion $vacacion): array
    {
        return [
            'id' => $vacacion->id,
            'codigo' => $vacacion->codigo,
            'estado' => $vacacion->estado->value,
            'estado_etiqueta' => $vacacion->estado->etiqueta(),
            'colaborador' => $vacacion->colaborador?->persona?->nombre_completo ?: $vacacion->colaborador?->name,
            'documento' => $vacacion->colaborador?->persona?->numero_documento,
            'fecha_inicio' => $vacacion->fecha_inicio->toDateString(),
            'fecha_fin' => $vacacion->fecha_fin->toDateString(),
            'dias' => $vacacion->dias,
            'observaciones' => $vacacion->observaciones,
            'tiene_formato' => $vacacion->tiene_formato,
            'creador' => $vacacion->creador?->name,
            'updated_at' => $vacacion->updated_at?->toIso8601String(),
        ];
    }
}
