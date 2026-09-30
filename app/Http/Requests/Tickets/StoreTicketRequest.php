<?php

namespace App\Http\Requests\Tickets;

use App\Enums\ActualizacionSiga;
use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\TicketAdjunto;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTicketRequest extends FormRequest
{
    // El permiso se valida en TicketController (policy create)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'categoria_id' => ['required', 'integer', Rule::exists('ticket_categorias', 'id')->where('estado', true)],
            'titulo' => ['required', 'string', 'min:5', 'max:200'],
            'descripcion' => ['required', 'string', 'min:10', 'max:10000'],
            'modulo_siga_id' => ['nullable', 'integer', Rule::exists('modulos_siga', 'id')->where('estado', true)],
            'actualizacion_siga' => ['nullable', Rule::enum(ActualizacionSiga::class)],
            'aplicacion_interna_id' => ['nullable', 'integer', Rule::exists('aplicaciones_internas', 'id')->where('estado', true)],
            'sede_id' => ['nullable', 'integer', Rule::exists('sedes', 'id')],
            'equipo_id' => ['nullable', 'integer', $this->equipoDelUsuario()],
            'adjuntos' => ['nullable', 'array', 'max:'.TicketAdjunto::MAX_ARCHIVOS],
            'adjuntos.*' => ['file', 'max:'.TicketAdjunto::MAX_KB, 'extensions:'.implode(',', TicketAdjunto::EXTENSIONES)],
        ];
    }

    public function messages(): array
    {
        return [
            'categoria_id.required' => 'Elige de qué se trata tu problema.',
            'titulo.required' => 'Escribe un título corto para tu problema.',
            'titulo.min' => 'El título debe tener al menos 5 caracteres.',
            'descripcion.required' => 'Cuéntanos qué pasa.',
            'descripcion.min' => 'Describe el problema con un poco más de detalle.',
            'adjuntos.max' => 'Puedes adjuntar hasta '.TicketAdjunto::MAX_ARCHIVOS.' archivos.',
            'adjuntos.*.max' => 'Cada archivo puede pesar hasta '.(TicketAdjunto::MAX_KB / 1024).' MB.',
            'adjuntos.*.extensions' => 'Solo se aceptan imágenes, PDF, Word, Excel o texto.',
        ];
    }

    /**
     * Quien reporta solo vincula equipos que tiene asignados; TI puede vincular cualquiera.
     */
    private function equipoDelUsuario(): Closure
    {
        return function (string $atributo, mixed $valor, Closure $fallar): void {
            $user = $this->user();

            if ($user->can('soporte.tickets.ver-todos')) {
                if (! Equipo::whereKey($valor)->exists()) {
                    $fallar('El equipo seleccionado no existe.');
                }

                return;
            }

            $esSuyo = $user->persona_id
                && Asignacion::vigentes()->porPersona($user->persona_id)->porEquipo($valor)->exists();

            if (! $esSuyo) {
                $fallar('Solo puedes vincular un equipo que tengas asignado.');
            }
        };
    }
}
