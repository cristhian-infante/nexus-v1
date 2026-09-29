<?php

namespace App\Services\Rrhh;

/**
 * Datos de una persona tal como los registra RR.HH.
 *
 * Los catálogos (empresa, sede, cargo) llegan como texto o código de RR.HH.; el
 * emparejamiento con las tablas de Nexus lo hace quien crea la persona.
 * Los campos definitivos se ajustarán cuando llegue la documentación de la API.
 */
final readonly class DatosPersonaRrhh
{
    public function __construct(
        public string $numeroDocumento,
        public string $nombres,
        public string $apellidos,
        public ?string $tipoDocumento = null,
        public ?string $correo = null,
        public ?string $empresa = null,
        public ?string $sede = null,
        public ?string $cargo = null,
        public ?string $departamento = null,
        public bool $activo = true,
    ) {}
}
