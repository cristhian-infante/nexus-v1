<?php

namespace App\Services\Rrhh;

/**
 * Implementación mientras no esté conectada la API de RR.HH.: nunca encuentra a nadie.
 *
 * Con ella el login funciona igual: se vincula a personas que ya existen en Nexus por DNI,
 * y las demás cuentas entran sin persona hasta que la API esté disponible.
 */
class DirectorioRrhhNoConfigurado implements DirectorioRrhh
{
    public function buscarPorDocumento(string $numeroDocumento): ?DatosPersonaRrhh
    {
        return null;
    }
}
