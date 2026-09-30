<?php

namespace App\Http\Requests\Tickets;

use App\Models\TicketAdjunto;
use Illuminate\Foundation\Http\FormRequest;

class StoreTicketComentarioRequest extends FormRequest
{
    // El permiso se valida en TicketController (policy comentar)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'cuerpo' => ['nullable', 'string', 'max:10000'],
            'es_interno' => ['nullable', 'boolean'],
            'adjuntos' => ['nullable', 'array', 'max:'.TicketAdjunto::MAX_ARCHIVOS],
            'adjuntos.*' => ['file', 'max:'.TicketAdjunto::MAX_KB, 'extensions:'.implode(',', TicketAdjunto::EXTENSIONES)],
        ];
    }

    public function messages(): array
    {
        return [
            'adjuntos.max' => 'Puedes adjuntar hasta '.TicketAdjunto::MAX_ARCHIVOS.' archivos.',
            'adjuntos.*.max' => 'Cada archivo puede pesar hasta '.(TicketAdjunto::MAX_KB / 1024).' MB.',
            'adjuntos.*.extensions' => 'Solo se aceptan imágenes, PDF, Word, Excel o texto.',
        ];
    }
}
