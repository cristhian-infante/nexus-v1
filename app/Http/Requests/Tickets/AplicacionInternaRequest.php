<?php

namespace App\Http\Requests\Tickets;

use App\Models\AplicacionInterna;
use App\Models\User;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AplicacionInternaRequest extends FormRequest
{
    // El permiso se valida por middleware en CatalogoController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:100', Rule::unique('aplicaciones_internas', 'nombre')->ignore($this->route('aplicacion'))],
            'descripcion' => ['nullable', 'string', 'max:200'],
            'plataforma' => ['required', Rule::in(AplicacionInterna::PLATAFORMAS)],
            'responsable_id' => ['nullable', 'integer', $this->esTecnico()],
            'orden' => ['required', 'integer', 'min:0', 'max:999'],
            'estado' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required' => 'Escribe el nombre de la aplicación.',
            'nombre.unique' => 'Ya existe una aplicación con ese nombre.',
        ];
    }

    /** El responsable recibe los tickets de la app: tiene que poder atenderlos. */
    private function esTecnico(): Closure
    {
        return function (string $atributo, mixed $valor, Closure $fallar): void {
            $tecnico = User::where('estado', true)->find($valor);

            if (! $tecnico || ! $tecnico->can('soporte.tickets.atender')) {
                $fallar('El responsable debe ser un técnico activo de TI.');
            }
        };
    }
}
