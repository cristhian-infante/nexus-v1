<?php

namespace App\Http\Requests\Equipos;

use App\Models\Equipo;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEquipoRequest extends FormRequest
{
    /**
     * La autorización real ya la resuelve el middleware `permission:inventario.equipos.crear`
     * declarado en el controlador, así que aquí solo confirmamos que pasó por ahí.
     */
    public function authorize(): bool
    {
        return true;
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
            'mac_wifi' => 'required|unique:equipos,mac_wifi|string|max:255',
            'mac_ethernet' => 'nullable|unique:equipos,mac_ethernet|string|max:255',
            'nombre_pc' => 'nullable|string|max:255',
            'nombre_usuario_pc' => 'nullable|string|max:255',
            'dominio' => 'required|string|max:255',
            'os_licenciado' => 'boolean',
            'antivirus_id' => 'nullable|exists:antivirus,id',
            'vpn' => 'nullable|string|in:Wireguard,Otro',
            'tipo_acceso_remoto' => 'nullable|string|in:Anydesk,Rustdesk,Teamviewer,Otro',
            'codigo_acceso_remoto' => 'nullable|string|max:255',
            'sistema_operativo_id' => 'required|exists:sistemas_operativos,id',
            'ultimo_mantenimiento' => 'nullable|date',
            'notas_condicion' => 'nullable|string',

            // Evidencias adjuntas al crear el equipo (opcional).
            // El controlador original no validaba esto explícitamente; mantengo
            // solo una validación mínima de tipo para no romper el envío actual
            // del frontend (categoria/notas se leen igual que antes, sin regla).
            'evidencias' => 'nullable|array',
            'evidencias.*' => 'file',
        ];
    }

    /**
     * Solo los campos del modelo Equipo, listos para pasar al Service.
     * Deja fuera `evidencias`, que el Service maneja aparte.
     */
    public function equipoData(): array
    {
        return $this->safe()->except('evidencias');
    }
}
