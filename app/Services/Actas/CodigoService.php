<?php

namespace App\Services\Actas;

use App\Models\Acta;
use App\Models\Empresa;

class CodigoService
{
    /**
     * Genera el siguiente código correlativo para un acta.
     *
     * Formato: {ABREV_EMPRESA}{TIPO}{CORRELATIVO}
     * Ejemplo: OSFCMP0366, OSFDEV0001, PLXCMP0001
     *
     * @param  int|null  $empresaId  ID de la empresa (sin empresa: prefijo GEN)
     * @param  string  $tipoDocumento  'ENTREGA' o 'DEVOLUCION'
     */
    public function generar(?int $empresaId, string $tipoDocumento): string
    {
        // 1. Obtener la abreviatura de la empresa
        $empresa = Empresa::find($empresaId);
        $abreviatura = $empresa?->abreviatura ?? 'GEN';

        // 2. Determinar el prefijo según el tipo de documento
        $prefijoTipo = match ($tipoDocumento) {
            Acta::TIPO_ENTREGA => 'CMP',
            Acta::TIPO_VENTA => 'VEN',
            default => 'DEV',
        };

        // 3. Construir el prefijo completo
        $prefijo = strtoupper($abreviatura).$prefijoTipo;

        // 4. Obtener el último correlativo de esa empresa y tipo
        $ultimoCodigo = Acta::withTrashed()
            ->where('codigo_documento', 'like', $prefijo.'%')
            ->orderByDesc('codigo_documento')
            ->value('codigo_documento');

        // 5. Extraer el número correlativo y sumarle 1
        $siguienteNumero = 1;
        if ($ultimoCodigo) {
            // Extraer los últimos 4 dígitos (el correlativo)
            $numeroActual = (int) substr($ultimoCodigo, -4);
            $siguienteNumero = $numeroActual + 1;
        }

        // 6. Formatear con ceros a la izquierda (4 dígitos)
        $correlativo = str_pad($siguienteNumero, 4, '0', STR_PAD_LEFT);

        return $prefijo.$correlativo;
    }
}
