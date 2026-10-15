<?php

namespace App\Http\Requests\Inventario\Equipo;

use App\Models\Equipo;
use App\Rules\MacDisponible;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEquipoRequest extends FormRequest
{
    use ReglasAccesoRemoto, ReglasSoftwareEquipo;

    public function authorize(): bool
    {
        return true; // Los permisos se validan por middleware
    }

    public function rules(): array
    {
        return [
            'etiqueta' => 'required|string|max:255|unique:equipos,etiqueta',
            'estado' => ['required', 'string', Rule::in(Equipo::ESTADOS)],
            'tipo_activo_id' => 'required|exists:tipo_activos,id',
            'fabricante_id' => 'required|exists:fabricantes,id',
            'modelo_id' => 'required|exists:modelos,id',
            'empresa_id' => 'required|exists:empresas,id',
            'sede_id' => 'required|exists:sedes,id',
            'numero_serie' => 'required|unique:equipos,numero_serie|nullable|string|max:255',
            'color' => 'required|string|max:255',
            'ip' => 'nullable|ip|max:255',
            'mac_wifi' => ['required', 'string', 'max:255', new MacDisponible],
            'mac_ethernet' => ['nullable', 'string', 'max:255', 'different:mac_wifi', new MacDisponible],
            'nombre_pc' => 'nullable|string|max:255',
            'nombre_usuario_pc' => 'nullable|string|max:255',
            'dominio' => 'required|string|max:255',
            'os_licenciado' => 'boolean',
            'vpn' => 'nullable|string|in:Wireguard,Otro',
            'ultimo_mantenimiento' => 'nullable|date',
            'notas_condicion' => 'nullable|string',
            ...$this->reglasSoftware(),
            ...$this->reglasAccesoRemoto(),
        ];
    }

    public function messages(): array
    {
        return [...$this->mensajesSoftware(), ...$this->mensajesAccesoRemoto()];
    }
}
