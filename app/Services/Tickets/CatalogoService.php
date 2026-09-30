<?php

namespace App\Services\Tickets;

use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use App\Models\AplicacionInterna;
use App\Models\ModuloSiga;
use App\Models\TicketCategoria;
use App\Models\User;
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
