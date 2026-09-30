<?php

namespace App\Services\Rrhh;

/**
 * Consulta a la API interna de RR.HH. (fuente oficial de los datos de las personas).
 *
 * El login con Microsoft depende solo de este contrato: la implementación real se conecta
 * en AppServiceProvider cuando se tenga la documentación de la API.
 */
interface DirectorioRrhh
{
    /**
     * Busca a una persona por su DNI o carnet de extranjería.
     *
     * Devuelve null si no existe o si la API no responde: el login no debe bloquearse por
     * una falla de RR.HH. (la persona se vinculará en un siguiente ingreso).
     */
    public function buscarPorDocumento(string $numeroDocumento): ?DatosPersonaRrhh;
}
