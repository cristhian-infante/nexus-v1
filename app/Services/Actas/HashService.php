<?php

namespace App\Services\Actas;

use App\Models\Acta;

class HashService
{
    /**
     * Genera el hash SHA-256 de un acta.
     * 
     * El hash se construye con los datos más importantes del acta:
     * código, snapshot, checklist, observaciones, firmas y evidencias.
     * Si alguien modifica la BD directamente, el hash no coincidirá.
     * 
     * @param Acta $acta
     * @return string  Hash de 64 caracteres
     */
    public function generar(Acta $acta): string
    {
        // Cargar relaciones necesarias
        $acta->load(['firmas', 'evidencias']);

        // Construir el payload con los datos clave
        $payload = [
            'codigo_documento'    => $acta->codigo_documento,
            'tipo_documento'      => $acta->tipo_documento,
            'version'             => $acta->version,
            'asignacion_id'       => $acta->asignacion_id,
            'snapshot_datos'      => $acta->snapshot_datos,
            'checklist_config'    => $acta->checklist_configuracion,
            'observaciones_admin' => $acta->observaciones_admin,
            'observaciones_user'  => $acta->observaciones_usuario,
            'estado_fisico'       => $acta->estado_fisico_equipo,
            'accesorios'          => $acta->accesorios_devueltos,
            'aprobado_por'        => $acta->aprobado_por,
            'fecha_aprobacion'    => $acta->fecha_aprobacion?->toDateTimeString(),
            'firmas'              => $acta->firmas->map(fn($f) => [
                'firmante_persona_id' => $f->firmante_persona_id,
                'tipo_firma'          => $f->tipo_firma,
                'firmado_en'          => $f->firmado_en?->toDateTimeString(),
                'hash_snapshot'       => $f->hash_snapshot,
            ])->toArray(),
            'evidencias'          => $acta->evidencias->map(fn($e) => [
                'id'           => $e->id,
                'categoria'    => $e->categoria,
                'hash_sha256'  => $e->hash_sha256,
                'ruta_archivo' => $e->ruta_archivo,
            ])->toArray(),
        ];

        // Convertir a JSON y generar el hash
        $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

        return hash('sha256', $json);
    }

    /**
     * Verifica que el hash actual coincida con el hash guardado.
     * 
     * @param Acta $acta
     * @return bool
     */
    public function verificar(Acta $acta): bool
    {
        if (!$acta->hash_documento) {
            return false;
        }

        return $this->generar($acta) === $acta->hash_documento;
    }
}