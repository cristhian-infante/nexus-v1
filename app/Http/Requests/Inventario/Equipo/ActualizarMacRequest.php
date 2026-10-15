<?php

namespace App\Http\Requests\Inventario\Equipo;

use App\Rules\MacDisponible;
use Illuminate\Foundation\Http\FormRequest;

/** Corrección de las MAC de un equipo desde la revisión de MAC. */
class ActualizarMacRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Los permisos se validan por middleware
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $equipoId = $this->route('equipo')?->id;

        return [
            'mac_wifi' => ['nullable', 'string', 'max:255', new MacDisponible($equipoId)],
            'mac_ethernet' => ['nullable', 'string', 'max:255', 'different:mac_wifi', new MacDisponible($equipoId)],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'mac_ethernet.different' => 'La MAC Ethernet no puede ser igual a la MAC WiFi.',
        ];
    }
}
