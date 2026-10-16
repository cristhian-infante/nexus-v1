<?php

namespace App\Services\Seguridad;

use Illuminate\Support\Str;
use Laravel\Socialite\Contracts\User as SocialiteUser;

/**
 * Cuenta de Microsoft Entra ID normalizada a partir de lo que devuelve Socialite.
 *
 * Centraliza cómo se interpretan los datos del AD (DNI en el campo fax, nombre sin el
 * sufijo "(OSF-PAI)", cuentas genéricas) para que el resto del login no dependa de ellos.
 */
final readonly class CuentaEntra
{
    /**
     * @param  list<string>  $grupos  Object ID o nombre de los grupos del token
     * @param  list<string>  $roles  Roles de aplicación o grupos emitidos como roles
     */
    public function __construct(
        public string $objectId,
        public string $correo,
        public string $nombreMostrar,
        public ?string $nombres,
        public ?string $apellidos,
        public ?string $documento,
        public ?string $tipoEmpleado,
        public ?string $departamento,
        public bool $habilitada,
        public array $grupos,
        public array $roles,
    ) {}

    public static function desdeSocialite(SocialiteUser $cuenta): self
    {
        $datos = method_exists($cuenta, 'getRaw') ? $cuenta->getRaw() : [];

        // mail es el correo real; userPrincipalName es el respaldo (el provider usa UPN como email)
        $correo = strtolower(trim((string) ($datos['mail'] ?? null ?: $cuenta->getEmail())));

        return new self(
            objectId: (string) $cuenta->getId(),
            correo: $correo,
            nombreMostrar: self::limpiarNombre((string) ($datos['displayName'] ?? $cuenta->getName() ?? $correo)),
            nombres: self::texto($datos['givenName'] ?? null),
            apellidos: self::texto($datos['surname'] ?? null),
            documento: self::documentoValido($datos['faxNumber'] ?? null),
            tipoEmpleado: self::texto($datos['employeeType'] ?? null),
            // Área del AD ("Departamento"): sugiere el área al pedir una solicitud
            departamento: self::texto($datos['department'] ?? null),
            // Si Graph no envía el campo se asume habilitada (Microsoft ya rechaza cuentas bloqueadas)
            habilitada: ($datos['accountEnabled'] ?? true) !== false,
            grupos: array_values(array_map('strval', (array) ($datos['groups'] ?? []))),
            roles: array_values(array_map('strval', (array) ($datos['roles'] ?? []))),
        );
    }

    /**
     * Cuenta tal como la lista Graph en /users (sincronización), con las mismas reglas que el login.
     *
     * @param  array<string, mixed>  $datos
     * @param  list<string>  $grupos  Object ID y nombre de sus grupos (vacío si no se consultan)
     */
    public static function desdeGraph(array $datos, array $grupos = []): self
    {
        $correo = strtolower(trim((string) (($datos['mail'] ?? null) ?: ($datos['userPrincipalName'] ?? ''))));

        return new self(
            objectId: (string) $datos['id'],
            correo: $correo,
            nombreMostrar: self::limpiarNombre((string) (($datos['displayName'] ?? null) ?: $correo)),
            nombres: self::texto($datos['givenName'] ?? null),
            apellidos: self::texto($datos['surname'] ?? null),
            documento: self::documentoValido($datos['faxNumber'] ?? null),
            tipoEmpleado: self::texto($datos['employeeType'] ?? null),
            departamento: self::texto($datos['department'] ?? null),
            habilitada: ($datos['accountEnabled'] ?? true) !== false,
            grupos: array_values(array_map('strval', $grupos)),
            roles: [],
        );
    }

    /**
     * Nombre para Nexus: "Nombre Apellidos" si están separados; si no, el nombre para mostrar
     * sin el sufijo de empresa y sede, por ejemplo "Cristhian Infante (OSF-PAI)".
     */
    public function nombreCompleto(): string
    {
        $completo = trim(($this->nombres ?? '').' '.($this->apellidos ?? ''));

        return $completo !== '' ? $completo : $this->nombreMostrar;
    }

    /**
     * Cuenta genérica (garita, buzón, área): marcada en el AD con "Tipo de empleado" o
     * listada en ENTRA_CUENTAS_EXCLUIDAS. Nunca se vincula a una persona.
     */
    public function esGenerica(): bool
    {
        $tipo = $this->tipoEmpleado !== null ? mb_strtolower($this->tipoEmpleado) : null;

        return ($tipo !== null && in_array($tipo, config('entra.tipos_cuenta_generica'), true))
            || in_array($this->correo, config('entra.cuentas_excluidas'), true);
    }

    /**
     * El DNI se guarda en el campo fax del AD. Solo se acepta si parece DNI o carnet de
     * extranjería (8 a 12 dígitos); cualquier otro valor se ignora.
     */
    private static function documentoValido(mixed $valor): ?string
    {
        $documento = preg_replace('/\s+/', '', (string) $valor);

        return preg_match('/^\d{8,12}$/', $documento) === 1 ? $documento : null;
    }

    private static function limpiarNombre(string $nombre): string
    {
        return trim((string) preg_replace('/\s*\([A-Z0-9]+-[A-Z0-9]+\)\s*$/u', '', $nombre));
    }

    private static function texto(mixed $valor): ?string
    {
        $texto = trim((string) $valor);

        return $texto === '' ? null : Str::squish($texto);
    }
}
