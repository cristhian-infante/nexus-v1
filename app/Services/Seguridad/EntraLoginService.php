<?php

namespace App\Services\Seguridad;

use App\Models\Area;
use App\Models\Cargo;
use App\Models\Empresa;
use App\Models\Persona;
use App\Models\Sede;
use App\Models\User;
use App\Services\Rrhh\DatosPersonaRrhh;
use App\Services\Rrhh\DirectorioRrhh;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;

/**
 * Resuelve quién entra con Microsoft: usuario, persona vinculada y roles.
 *
 * Orden: Object ID de Entra → correo (usuarios que ya existían) → alta nueva.
 * La persona se vincula por DNI (campo fax del AD), primero con las personas de Nexus y,
 * si no existe, con la API de RR.HH.
 */
class EntraLoginService
{
    public function __construct(
        private readonly DirectorioRrhh $rrhh,
    ) {}

    /**
     * Jefe inmediato del AD (relación Manager). Graph no lo manda con el perfil: se pide aparte con el
     * token del propio usuario (permiso User.Read, que la app ya tiene). Sin jefe cargado en el AD,
     * Graph responde 404 y se deja vacío; ante otro error se conserva lo que había y solo se registra.
     */
    public function sincronizarJefe(User $user, ?string $token): void
    {
        if (! $token) {
            return;
        }

        try {
            $respuesta = Http::withToken($token)->timeout(8)
                ->get('https://graph.microsoft.com/v1.0/me/manager', ['$select' => 'displayName,mail,userPrincipalName']);

            if ($respuesta->status() === 404) {
                $user->forceFill(['jefe_ad_nombre' => null, 'jefe_ad_correo' => null])->save();

                return;
            }

            $respuesta->throw();
            $this->guardarJefe($user, $respuesta->json());
        } catch (\Throwable $e) {
            Log::warning('Login Microsoft: no se pudo leer el jefe del AD', ['user_id' => $user->id, 'error' => $e->getMessage()]);
        }
    }

    /**
     * Guarda el jefe del AD tal como lo devuelve Graph (displayName, mail); null = sin jefe.
     *
     * @param  array<string, mixed>|null  $jefe
     */
    public function guardarJefe(User $user, ?array $jefe): void
    {
        $nombre = trim((string) preg_replace('/\s*\([A-Z0-9]+-[A-Z0-9]+\)\s*$/u', '', (string) ($jefe['displayName'] ?? '')));
        $correo = strtolower((string) ($jefe['mail'] ?? $jefe['userPrincipalName'] ?? ''));

        $user->forceFill([
            'jefe_ad_nombre' => $nombre !== '' ? mb_substr($nombre, 0, 150) : null,
            'jefe_ad_correo' => $correo !== '' ? mb_substr($correo, 0, 150) : null,
        ])->save();
    }

    /**
     * @param  bool  $esIngreso  false en la sincronización: no cuenta como inicio de sesión
     *
     * @throws CuentaEntraRechazada
     */
    public function resolverUsuario(CuentaEntra $cuenta, bool $esIngreso = true): User
    {
        if (! $cuenta->habilitada) {
            throw new CuentaEntraRechazada('Tu cuenta de Microsoft está deshabilitada. Contacta a TI.');
        }

        return DB::transaction(function () use ($cuenta, $esIngreso) {
            $user = $this->buscarOCrearUsuario($cuenta);

            if ($user->persona_id === null) {
                $this->vincularPersona($user, $cuenta);
            }

            $this->aplicarRoles($user, $cuenta);

            $user->forceFill(['area_ad' => $cuenta->departamento]);
            if ($esIngreso) {
                $user->forceFill(['entra_ultimo_login_at' => now()]);
            }
            $user->save();
            Area::desdeDepartamento($cuenta->departamento);

            return $user;
        });
    }

    private function buscarOCrearUsuario(CuentaEntra $cuenta): User
    {
        $porObjectId = User::withTrashed()->where('entra_object_id', $cuenta->objectId)->first();
        $user = $porObjectId ?? User::withTrashed()->whereRaw('LOWER(email) = ?', [$cuenta->correo])->first();

        if ($user?->trashed()) {
            throw new CuentaEntraRechazada('Tu usuario fue eliminado de Nexus. Contacta a TI.');
        }

        if ($user && ! $user->estado) {
            throw new CuentaEntraRechazada('Tu cuenta está inactiva. Contacta al administrador.');
        }

        // Mismo correo, pero vinculado a otra cuenta de Microsoft: no se reasigna solo
        if ($user && $user->entra_object_id !== null && $user->entra_object_id !== $cuenta->objectId) {
            Log::warning('Login Microsoft: correo vinculado a otra cuenta de Entra', ['user_id' => $user->id]);

            throw new CuentaEntraRechazada('Tu correo ya está vinculado a otra cuenta de Microsoft. Contacta a TI.');
        }

        if ($user) {
            $user->forceFill(['entra_object_id' => $cuenta->objectId]);

            // Solo Microsoft: la contraseña local (p. ej. la genérica del Excel) deja de servir
            $user->forceFill(['password' => null, 'must_change_password' => false]);

            $user->save();

            return $user;
        }

        $user = new User([
            'name' => $cuenta->nombreCompleto(),
            'email' => $cuenta->correo,
            'password' => null,
            'estado' => true,
            'must_change_password' => false,
        ]);
        // Microsoft ya verificó el correo; sin esto el middleware "verified" lo bloquearía
        $user->forceFill(['entra_object_id' => $cuenta->objectId, 'email_verified_at' => now()])->save();

        Log::info('Login Microsoft: usuario creado', ['user_id' => $user->id]);

        return $user;
    }

    /**
     * Vincula la persona por DNI. Las cuentas genéricas y las que no tienen DNI válido
     * entran sin persona: pueden usar Nexus (por ejemplo abrir tickets), pero no ven equipos.
     */
    private function vincularPersona(User $user, CuentaEntra $cuenta): void
    {
        if ($cuenta->esGenerica() || $cuenta->documento === null) {
            return;
        }

        $persona = Persona::where('numero_documento', $cuenta->documento)->first();

        if ($persona === null) {
            $datos = $this->rrhh->buscarPorDocumento($cuenta->documento);
            $persona = $datos ? $this->crearPersona($datos, $cuenta) : null;
        }

        if ($persona === null) {
            return;
        }

        // Una cuenta genérica sin marcar puede tener el DNI de su responsable en el fax:
        // si el nombre de la cuenta no coincide con el de la persona, no se vincula.
        if (! $this->nombreCoincide($cuenta, $persona)) {
            Log::warning('Login Microsoft: el nombre de la cuenta no coincide con la persona del DNI', [
                'user_id' => $user->id,
                'persona_id' => $persona->id,
            ]);

            return;
        }

        $user->forceFill(['persona_id' => $persona->id])->save();
    }

    /**
     * Crea la persona con los datos oficiales de RR.HH. Empresa y sede se emparejan con los
     * catálogos de Nexus (si no existen, quedan vacías); el cargo se crea si es nuevo.
     */
    private function crearPersona(DatosPersonaRrhh $datos, CuentaEntra $cuenta): Persona
    {
        $correoLibre = ! Persona::where('correo', $datos->correo ?? $cuenta->correo)->exists();

        return Persona::create([
            'tipo_documento' => $datos->tipoDocumento,
            'numero_documento' => $datos->numeroDocumento,
            'nombres' => $datos->nombres,
            'apellidos' => $datos->apellidos,
            'correo' => $correoLibre ? ($datos->correo ?? $cuenta->correo) : null,
            'empresa_id' => $datos->empresa
                ? Empresa::where('abreviatura', $datos->empresa)->orWhereLike('razon_social', $datos->empresa)->value('id')
                : null,
            'sede_id' => $datos->sede ? Sede::whereLike('nombre', $datos->sede)->value('id') : null,
            'cargo_id' => $datos->cargo ? Cargo::firstOrCreate(['nombre' => $datos->cargo])->id : null,
            'departamento' => $datos->departamento,
            'estado' => $datos->activo,
        ]);
    }

    /**
     * Coincide si comparten al menos un apellido (sin tildes ni mayúsculas).
     * Tolera segundo apellido faltante o nombres escritos distinto entre el AD y RR.HH.
     */
    private function nombreCoincide(CuentaEntra $cuenta, Persona $persona): bool
    {
        $palabras = fn (?string $texto): array => array_filter(
            explode(' ', Str::of((string) $texto)->ascii()->lower()->replaceMatches('/[^a-z ]/', ' ')->squish()->value()),
            fn (string $palabra): bool => strlen($palabra) >= 3,
        );

        $deLaCuenta = $palabras($cuenta->apellidos ?? $cuenta->nombreMostrar);
        $deLaPersona = $palabras($persona->apellidos.' '.$persona->nombres);

        return array_intersect($deLaCuenta, $deLaPersona) !== [];
    }

    /**
     * Con ENTRA_SINCRONIZAR_ROLES los grupos de Entra mandan: se reemplazan los roles en cada
     * ingreso. Sin ella, solo se asigna el rol por defecto a quien no tiene ninguno.
     */
    private function aplicarRoles(User $user, CuentaEntra $cuenta): void
    {
        if (config('entra.sincronizar_roles')) {
            $user->syncRoles($this->rolesDesdeEntra($cuenta));

            return;
        }

        $porDefecto = config('entra.rol_por_defecto');
        if ($user->roles()->doesntExist() && Role::where('name', $porDefecto)->exists()) {
            $user->assignRole($porDefecto);
        }
    }

    /**
     * @return list<string>
     */
    private function rolesDesdeEntra(CuentaEntra $cuenta): array
    {
        $mapa = config('entra.grupos_roles');
        $roles = [];

        foreach (array_merge($cuenta->grupos, $cuenta->roles) as $grupo) {
            if (isset($mapa[$grupo])) {
                $roles[] = $mapa[$grupo];
            }
        }

        $existentes = Role::whereIn('name', array_unique($roles))->pluck('name')->all();
        if ($existentes !== []) {
            return $existentes;
        }

        // Sin grupo mapeado: rol por defecto, solo si existe (syncRoles falla con roles inexistentes)
        return Role::where('name', config('entra.rol_por_defecto'))->pluck('name')->all();
    }
}
