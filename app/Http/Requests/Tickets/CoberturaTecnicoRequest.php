<?php

namespace App\Http\Requests\Tickets;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CoberturaTecnicoRequest extends FormRequest
{
    // El permiso se valida por middleware en CatalogoController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'disponible' => ['required', 'boolean'],
            // Vacío = cubre todas las zonas
            'zonas' => ['present', 'array'],
            'zonas.*' => ['integer', Rule::exists('zonas', 'id')],
            'categorias' => ['present', 'array'],
            'categorias.*' => ['integer', Rule::exists('ticket_categorias', 'id')],
        ];
    }
}
