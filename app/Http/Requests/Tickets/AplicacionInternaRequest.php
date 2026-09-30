<?php

namespace App\Http\Requests\Tickets;

use App\Models\AplicacionInterna;
use App\Rules\TecnicoActivo;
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
            // El responsable recibe los tickets de la app: tiene que poder atenderlos
            'responsable_id' => ['nullable', 'integer', new TecnicoActivo('El responsable debe ser un técnico activo de TI.')],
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
}
