<?php

namespace App\Http\Requests\Inventario\Equipo;

use App\Models\Equipo;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEquipoRequest extends FormRequest
{
    use ReglasSoftwareEquipo;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $etiqueta = $this->route('equipo') ?? $this->route('id') ?? $this->input('etiqueta');

        return [
            'etiqueta'              => 'required|string|max:255|unique:equipos,etiqueta,' . $etiqueta ,
            'estado'                => ['required', 'string', Rule::in(Equipo::ESTADOS)],
            'tipo_activo_id'        => 'nullable|exists:tipo_activos,id',
            'fabricante_id'         => 'nullable|exists:fabricantes,id',
            'modelo_id'             => 'nullable|exists:modelos,id',
            'empresa_id'            => 'nullable|exists:empresas,id',
            'sede_id'               => 'nullable|exists:sedes,id',
            'numero_serie'          => 'nullable|string|max:255',
            'color'                 => 'nullable|string|max:255',
            'ip'                    => 'nullable|ip|max:255',
            'mac_wifi'              => 'nullable|string|max:255',
            'mac_ethernet'          => 'nullable|string|max:255',
            'nombre_pc'             => 'nullable|string|max:255',
            'nombre_usuario_pc'     => 'nullable|string|max:255',
            'dominio'               => 'nullable|string|max:255',
            'os_licenciado'         => 'boolean',
            'vpn'                   => 'nullable|string|in:Wireguard,Otro',
            'tipo_acceso_remoto'    => 'nullable|string|in:Anydesk,Rustdesk,Teamviewer,Otro',
            'codigo_acceso_remoto'  => 'nullable|string|max:255',
            'ultimo_mantenimiento'  => 'nullable|date',
            'notas_condicion'       => 'nullable|string',
            ...$this->reglasSoftware(),
        ];
    }

    public function messages(): array
    {
        return $this->mensajesSoftware();
    }
}