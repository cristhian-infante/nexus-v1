<?php

namespace App\Services\Actas;

use App\Models\Asignacion;

class SnapshotService
{
    /**
     * Construye el snapshot de datos de una asignación.
     * 
     * Este JSON se guarda en el acta al momento de crearla y representa
     * una "foto" de los datos en ese instante. Si el equipo o la persona
     * cambian después, el acta conserva los datos originales.
     * 
     * @param Asignacion $asignacion
     * @return array
     */
    public function construir(Asignacion $asignacion): array
    {
        // Cargar relaciones necesarias
        $asignacion->load([
            'equipo.tipoActivo',
            'equipo.fabricante',
            'equipo.modelo',
            'equipo.sistemaOperativo',
            'equipo.antivirus',
            'equipo.empresa',
            'equipo.sede',
            'persona.empresa',
            'persona.sede',
            'persona.cargo',
        ]);

        $equipo = $asignacion->equipo;
        $persona = $asignacion->persona;

        return [
            'equipo' => [
                'id'                 => $equipo?->id,
                'etiqueta'           => $equipo?->etiqueta,
                'tipo'               => $equipo?->tipoActivo?->nombre,
                'fabricante'         => $equipo?->fabricante?->nombre,
                'modelo'             => $equipo?->modelo?->nombre,
                'numero_serie'       => $equipo?->numero_serie,
                'color'              => $equipo?->color,
                'cpu'                => $equipo?->modelo?->cpu,
                'ram_gb'             => $equipo?->modelo?->ram_gb,
                'disco_duro_gb'      => $equipo?->modelo?->disco_duro_gb,
                'tipo_disco_duro'    => $equipo?->modelo?->tipo_disco_duro,
                'ssd_gb'             => $equipo?->modelo?->ssd_gb,
                'gpu'                => $equipo?->modelo?->gpu,
                'sistema_operativo'  => $equipo?->sistemaOperativo?->nombre_mostrar,
                'antivirus'          => $equipo?->antivirus?->nombre,
                'nombre_pc'          => $equipo?->nombre_pc,
                'nombre_usuario_pc'  => $equipo?->nombre_usuario_pc,
                'ip'                 => $equipo?->ip,
                'mac_wifi'           => $equipo?->mac_wifi,
                'mac_ethernet'       => $equipo?->mac_ethernet,
                'dominio'            => $equipo?->dominio,
                'vpn'                => $equipo?->vpn,
                'tipo_acceso_remoto' => $equipo?->tipo_acceso_remoto,
                'codigo_acceso_remoto' => $equipo?->codigo_acceso_remoto,
                'notas_condicion'    => $equipo?->notas_condicion,
            ],

            'persona' => [
                'id'               => $persona?->id,
                'tipo_documento'   => $persona?->tipo_documento,
                'numero_documento' => $persona?->numero_documento,
                'nombres'          => $persona?->nombres,
                'apellidos'        => $persona?->apellidos,
                'correo'           => $persona?->correo,
                'cargo'            => $persona?->cargo?->nombre,
                'departamento'     => $persona?->departamento,
                'ciudad'           => $persona?->ciudad,
                'pais'             => $persona?->pais,
            ],

            'empresa' => [
                'id'           => $persona?->empresa?->id,
                'ruc'          => $persona?->empresa?->ruc,
                'razon_social' => $persona?->empresa?->razon_social,
                'abreviatura'  => $persona?->empresa?->abreviatura,
            ],

            'sede' => [
                'id'        => $persona?->sede?->id,
                'nombre'    => $persona?->sede?->nombre,
                'localidad' => $persona?->sede?->localidad,
                'pais'      => $persona?->sede?->pais,
            ],
            
            'valor_penalidad' => $asignacion->precio_reposicion,
            'moneda_penalidad' => $asignacion->moneda_reposicion ?? 'PEN',

            'asignacion' => [
                'id'                      => $asignacion->id,
                'fecha_asignacion'        => $asignacion->fecha_asignacion?->toDateTimeString(),
                'fecha_devolucion'        => $asignacion->fecha_devolucion?->toDateTimeString(),
                'fecha_devolucion_estimada' => $asignacion->fecha_devolucion_estimada?->toDateString(),
                'tipo_asignacion'         => $asignacion->tipo_asignacion,
                'motivo_asignacion'       => $asignacion->motivo_asignacion,
                'observaciones'           => $asignacion->observaciones,
                'precio_reposicion'         => $asignacion->precio_reposicion,
                'moneda_reposicion'         => $asignacion->moneda_reposicion ?? 'PEN',
            ],

            'meta' => [
                'generado_en' => now()->toDateTimeString(),
                'generado_por' => auth()->id(),
            ],
        ];
    }

    /**
     * Checklist de configuración por defecto para entregas.
     * 
     * @return array
     */
    public function checklistEntregaPorDefecto(): array
    {
        return [
            'usuario_admin' => false,
            'vpn'           => false,
            'office'        => false,
            'siga'          => false,
            'antivirus'     => false,
        ];
    }
}