<?php

namespace App\Services\Rrhh;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * API de RR.HH. por HTTP (RRHH_API_URL + RRHH_API_TOKEN).
 *
 *   GET {url}/personas/{dni}  →  200 { data: { numero_documento, tipo_documento, nombres, apellidos,
 *                                    correo, empresa: { abreviatura, razon_social }, sede, cargo,
 *                                    area, activo } }  ·  404 si no existe
 *
 * El formato es el de la API simulada (nexus-api-simulada); cuando llegue la documentación de la
 * API real, solo cambia el mapeo de este archivo.
 */
class DirectorioRrhhHttp implements DirectorioRrhh
{
    public function __construct(
        private readonly string $url,
        private readonly ?string $token,
    ) {}

    public function buscarPorDocumento(string $numeroDocumento): ?DatosPersonaRrhh
    {
        try {
            $respuesta = Http::withToken((string) $this->token)
                ->acceptJson()
                ->timeout(8)
                ->get("{$this->url}/personas/".rawurlencode($numeroDocumento));

            if ($respuesta->status() === 404) {
                return null;
            }

            $datos = $respuesta->throw()->json('data');
        } catch (\Throwable $e) {
            // Una falla de RR.HH. no bloquea el login ni la sincronización: se vincula en el próximo intento
            Log::warning('API de RR.HH.: no respondió', ['documento' => $numeroDocumento, 'error' => $e->getMessage()]);

            return null;
        }

        if (! is_array($datos) || empty($datos['numero_documento'])) {
            return null;
        }

        return new DatosPersonaRrhh(
            numeroDocumento: (string) $datos['numero_documento'],
            nombres: (string) ($datos['nombres'] ?? ''),
            apellidos: (string) ($datos['apellidos'] ?? ''),
            tipoDocumento: $datos['tipo_documento'] ?? null,
            correo: isset($datos['correo']) ? strtolower((string) $datos['correo']) : null,
            empresa: $datos['empresa']['abreviatura'] ?? $datos['empresa']['razon_social'] ?? null,
            sede: $datos['sede'] ?? null,
            cargo: $datos['cargo'] ?? null,
            departamento: $datos['area'] ?? null,
            activo: (bool) ($datos['activo'] ?? true),
        );
    }
}
