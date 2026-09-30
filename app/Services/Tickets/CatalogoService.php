<?php

namespace App\Services\Tickets;

use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use App\Models\AplicacionInterna;
use App\Models\ModuloSiga;
use App\Models\PerfilTecnico;
use App\Models\Sede;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\TicketSla;
use App\Models\User;
use App\Models\Zona;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\ValidationException;

/**
 * Catálogos de la mesa de ayuda: categorías, módulos de SIGA y aplicaciones internas.
 *
 * Lo que ya tiene tickets no se elimina (se perdería con qué se clasificaron): se desactiva, y
 * así deja de ofrecerse en el formulario sin tocar los tickets existentes.
 */
class CatalogoService
{
    /**
     * @return array<string, mixed>
     */
    public function listar(): array
    {
        $slas = TicketSla::all()->keyBy(fn (TicketSla $sla) => $sla->prioridad->value);

        return [
            'categorias' => TicketCategoria::query()
                ->withCount('tickets')
                ->orderBy('grupo')
                ->orderBy('orden')
                ->orderBy('nombre')
                ->get()
                ->map(fn (TicketCategoria $c) => [
                    'id' => $c->id,
                    'nombre' => $c->nombre,
                    'descripcion' => $c->descripcion,
                    'grupo' => $c->grupo->value,
                    'grupo_etiqueta' => $c->grupo->etiqueta(),
                    'pregunta' => $c->pregunta?->value,
                    'pregunta_etiqueta' => $c->pregunta?->etiqueta(),
                    'prioridad_defecto' => $c->prioridad_defecto->value,
                    'prioridad_etiqueta' => $c->prioridad_defecto->etiqueta(),
                    'icono' => $c->icono,
                    'orden' => $c->orden,
                    'estado' => $c->estado,
                    'tickets_count' => $c->tickets_count,
                ]),
            'modulos' => ModuloSiga::query()
                ->withCount('tickets')
                ->orderBy('nombre')
                ->get(['id', 'nombre', 'estado']),
            'aplicaciones' => AplicacionInterna::query()
                ->with('responsable:id,name')
                ->withCount('tickets')
                ->orderBy('orden')
                ->orderBy('nombre')
                ->get()
                ->map(fn (AplicacionInterna $a) => [
                    'id' => $a->id,
                    'nombre' => $a->nombre,
                    'descripcion' => $a->descripcion,
                    'plataforma' => $a->plataforma,
                    'responsable_id' => $a->responsable_id,
                    'responsable' => $a->responsable?->name,
                    'orden' => $a->orden,
                    'estado' => $a->estado,
                    'tickets_count' => $a->tickets_count,
                ]),
            'zonas' => Zona::query()->withCount('sedes')->orderBy('nombre')->get(['id', 'nombre']),
            'sedes' => Sede::query()->orderBy('nombre')->get(['id', 'nombre', 'zona_id']),
            'tecnicos' => $this->tecnicos(),
            'slas' => collect(PrioridadTicket::cases())->map(function (PrioridadTicket $prioridad) use ($slas) {
                $sla = $slas->get($prioridad->value);

                return [
                    'prioridad' => $prioridad->value,
                    'etiqueta' => $prioridad->etiqueta(),
                    'horas_respuesta' => $sla?->horas_respuesta,
                    'horas_resolucion' => $sla?->horas_resolucion,
                ];
            })->values(),
            'opciones' => [
                'grupos' => GrupoTicket::opciones(),
                'preguntas' => PreguntaCategoria::opciones(),
                'prioridades' => PrioridadTicket::opciones(),
                'iconos' => TicketCategoria::ICONOS,
                'plataformas' => [
                    ['value' => 'web', 'label' => 'Web'],
                    ['value' => 'movil', 'label' => 'Móvil'],
                    ['value' => 'ambas', 'label' => 'Web y móvil'],
                ],
                'responsables' => User::permission('soporte.tickets.atender')
                    ->where('estado', true)
                    ->orderBy('name')
                    ->get(['id', 'name'])
                    ->map(fn (User $u) => ['value' => (string) $u->id, 'label' => $u->name]),
            ],
        ];
    }

    /**
     * @param  class-string<Model>  $modelo
     * @param  array<string, mixed>  $datos
     */
    public function crear(string $modelo, array $datos): Model
    {
        return $modelo::create($datos);
    }

    /**
     * @param  array<string, mixed>  $datos
     */
    public function actualizar(Model $registro, array $datos): Model
    {
        $registro->update($datos);

        return $registro;
    }

    public function cambiarEstado(Model $registro): Model
    {
        $registro->update(['estado' => ! $registro->estado]);

        return $registro;
    }

    /**
     * Cobertura de un técnico para la asignación automática.
     *
     * @param  array{disponible: bool, zonas: list<int>, categorias: list<int>}  $datos
     */
    public function guardarCobertura(User $tecnico, array $datos): PerfilTecnico
    {
        if (! $tecnico->can('soporte.tickets.atender')) {
            throw ValidationException::withMessages(['tecnico' => 'El usuario no atiende tickets.']);
        }

        $perfil = PerfilTecnico::updateOrCreate(['user_id' => $tecnico->id], ['disponible' => $datos['disponible']]);
        $perfil->zonas()->sync($datos['zonas']);
        $perfil->categorias()->sync($datos['categorias']);

        return $perfil;
    }

    /**
     * @param  list<array{prioridad: string, horas_respuesta: int, horas_resolucion: int}>  $slas
     */
    public function guardarSlas(array $slas): void
    {
        foreach ($slas as $sla) {
            TicketSla::updateOrCreate(['prioridad' => $sla['prioridad']], [
                'horas_respuesta' => $sla['horas_respuesta'],
                'horas_resolucion' => $sla['horas_resolucion'],
            ]);
        }
    }

    public function asignarZona(Sede $sede, ?int $zonaId): void
    {
        $sede->update(['zona_id' => $zonaId]);
    }

    /**
     * Técnicos con su cobertura y su carga actual (tickets en atención).
     *
     * @return list<array<string, mixed>>
     */
    private function tecnicos(): array
    {
        $tecnicos = User::permission('soporte.tickets.atender')
            ->where('estado', true)
            ->with(['perfilTecnico.zonas:id', 'perfilTecnico.categorias:id'])
            ->orderBy('name')
            ->get(['id', 'name', 'email']);

        $carga = Ticket::query()->activos()
            ->whereIn('asignado_id', $tecnicos->pluck('id'))
            ->selectRaw('asignado_id, count(*) as total')
            ->groupBy('asignado_id')
            ->pluck('total', 'asignado_id');

        return $tecnicos->map(fn (User $u) => [
            'id' => $u->id,
            'name' => $u->name,
            'email' => $u->email,
            'configurado' => $u->perfilTecnico !== null,
            'disponible' => $u->perfilTecnico?->disponible ?? true,
            'zonas' => $u->perfilTecnico?->zonas->pluck('id')->values() ?? [],
            'categorias' => $u->perfilTecnico?->categorias->pluck('id')->values() ?? [],
            'carga' => (int) ($carga[$u->id] ?? 0),
        ])->all();
    }

    public function eliminar(Model $registro): void
    {
        $usos = $registro->tickets()->count();

        if ($usos > 0) {
            throw ValidationException::withMessages([
                'eliminar' => "No se puede eliminar: tiene {$usos} ".($usos === 1 ? 'ticket' : 'tickets').'. Desactívalo para que deje de ofrecerse.',
            ]);
        }

        $registro->delete();
    }
}
