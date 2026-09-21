<?php

namespace App\Http\Requests\Equipos;

use App\Models\Equipo;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEquipoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // La ruta usa el parámetro {id}, igual que el controlador original,
        // así que la regla `unique` de etiqueta lo ignora por ese id.
        $id = $this->route('id');

        return [
            'etiqueta' => ['required', 'string', 'max:255', Rule::unique('equipos', 'etiqueta')->ignore($id)],
            'estado' => ['required', 'string', Rule::in(Equipo::ESTADOS)],
            'tipo_activo_id' => 'nullable|exists:tipo_activos,id',
            'fabricante_id' => 'nullable|exists:fabricantes,id',
            'modelo_id' => 'nullable|exists:modelos,id',
            'empresa_id' => 'nullable|exists:empresas,id',
            'sede_id' => 'nullable|exists:sedes,id',
            'numero_serie' => 'nullable|string|max:255',
            'color' => 'nullable|string|max:255',
            'ip' => 'nullable|ip|max:255',
            'mac_wifi' => 'nullable|string|max:255',
            'mac_ethernet' => 'nullable|string|max:255',
            'nombre_pc' => 'nullable|string|max:255',
            'nombre_usuario_pc' => 'nullable|string|max:255',
            'dominio' => 'nullable|string|max:255',
            'os_licenciado' => 'boolean',
            'antivirus_id' => 'nullable|exists:antivirus,id',
            'vpn' => 'nullable|string|in:Wireguard,Otro',
            'tipo_acceso_remoto' => 'nullable|string|in:Anydesk,Rustdesk,Teamviewer,Otro',
            'codigo_acceso_remoto' => 'nullable|string|max:255',
            'sistema_operativo_id' => 'nullable|exists:sistemas_operativos,id',
            'ultimo_mantenimiento' => 'nullable|date',
            'notas_condicion' => 'nullable|string',

            // Estos dos llegan como JSON strings desde el frontend (como en el
            // controlador original), por eso no son 'array' aquí; el Service
            // los decodifica igual que antes.
            'evidencias_eliminar' => 'nullable',
            'evidencias_notas' => 'nullable',
        ];
    }

    /**
     * Solo los campos del modelo Equipo, listos para pasar al Service.
     */
    public function equipoData(): array
    {
        return $this->safe()->except(['evidencias_eliminar', 'evidencias_notas']);
    }
}
