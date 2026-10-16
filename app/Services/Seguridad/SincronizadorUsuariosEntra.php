<?php

namespace App\Services\Seguridad;

use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use RuntimeException;

/**
 * Trae las cuentas de Microsoft Entra (Graph) a Nexus, con las mismas reglas que el login:
 *
 * - Cuenta nueva → se crea el usuario (sin contraseña), se vincula su persona por DNI
 *   (o se crea con los datos de RR.HH.) y se le dan sus roles.
 * - Cuenta que ya existe → se actualizan nombre, correo, área, jefe y roles.
 * - Cuenta deshabilitada en Microsoft o que ya no está → el usuario se desactiva (no se borra:
 *   conserva sus actas, asignaciones y tickets).
 * - Invitados externos y cuentas sin correo → no se sincronizan.
 * - Usuarios desactivados o eliminados a mano en Nexus → se respetan.
 *
 * En modo simulación se hace todo dentro de una transacción que se deshace: muestra lo que
 * pasaría sin guardar nada.
 */
class SincronizadorUsuariosEntra
{
    /** Si se fueran a desactivar más de esta fracción de los usuarios de Microsoft, se detiene */
    public const TOPE_DESACTIVACION = 0.2;

    public const CLAVE_ULTIMA = 'entra.sincronizacion.ultima';

    /** @var list<array{accion: string, nombre: string, correo: string, detalle: string}> */
    private array $cambios = [];

    private int $sinCambios = 0;

    public function __construct(
        private readonly DirectorioGraph $graph,
        private readonly EntraLoginService $login,
    ) {}

    /**
     * @return array{simulado: bool, fecha: string, totales: array<string, int>, cambios: list<array{accion: string, nombre: string, correo: string, detalle: string}>}
     */
    public function sincronizar(bool $simular = false, bool $forzar = false): array
    {
        if (! $this->graph->configurado()) {
            throw new RuntimeException('Falta configurar la app de Microsoft (MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET y MICROSOFT_TENANT_ID).');
        }

        $this->cambios = [];
        $this->sinCambios = 0;

        // Antes de crear a nadie: base para el tope de desactivaciones
        $activosDeMicrosoft = User::whereNotNull('entra_object_id')->where('estado', true)->count();

        DB::beginTransaction();

        try {
            $vistos = [];

            foreach ($this->graph->cuentas() as $datos) {
                $vistos[] = (string) $datos['id'];
                $this->procesar($datos);
            }

            $this->desactivarAusentes($vistos, $activosDeMicrosoft, $forzar);
        } catch (\Throwable $e) {
            DB::rollBack();

            throw $e;
        }

        $simular ? DB::rollBack() : DB::commit();

        $resultado = [
            'simulado' => $simular,
            'fecha' => now()->toIso8601String(),
            'totales' => $this->totales(),
            'cambios' => $this->cambios,
        ];

        if (! $simular) {
            Cache::forever(self::CLAVE_ULTIMA, ['fecha' => $resultado['fecha'], 'totales' => $resultado['totales']]);
        }

        return $resultado;
    }

    /**
     * @param  array<string, mixed>  $datos
     */
    private function procesar(array $datos): void
    {
        $nombre = (string) ($datos['displayName'] ?? '');
        $correo = strtolower((string) (($datos['mail'] ?? null) ?: ($datos['userPrincipalName'] ?? '')));

        if (($datos['userType'] ?? 'Member') === 'Guest' || ! ($datos['mail'] ?? null)) {
            $this->anotar('omitido', $nombre, $correo, ($datos['userType'] ?? '') === 'Guest' ? 'Invitado externo' : 'Sin buzón de correo');

            return;
        }

        $existente = User::withTrashed()
            ->where('entra_object_id', $datos['id'])
            ->orWhereRaw('LOWER(email) = ?', [$correo])
            ->first();

        if (($datos['accountEnabled'] ?? true) === false) {
            if ($existente && ! $existente->trashed() && $existente->estado) {
                $existente->forceFill(['estado' => false])->save();
                $this->anotar('desactivado', $existente->name, $existente->email, 'Cuenta deshabilitada en Microsoft');
            } else {
                $this->sinCambios++;
            }

            return;
        }

        if ($existente?->trashed() || ($existente && ! $existente->estado)) {
            $this->anotar('omitido', $existente->name, $existente->email, $existente->trashed() ? 'Eliminado en Nexus' : 'Desactivado en Nexus');

            return;
        }

        $grupos = config('entra.sincronizar_roles') ? $this->graph->grupos((string) $datos['id']) : [];
        $cuenta = CuentaEntra::desdeGraph($datos, $grupos);
        $antes = $existente ? $this->foto($existente) : null;

        try {
            $user = $this->login->resolverUsuario($cuenta, esIngreso: false);
        } catch (CuentaEntraRechazada $e) {
            $this->anotar('omitido', $cuenta->nombreCompleto(), $cuenta->correo, $e->getMessage());

            return;
        }

        $user->forceFill(['name' => $cuenta->nombreCompleto()]);
        if (! User::where('email', $cuenta->correo)->whereKeyNot($user->id)->exists()) {
            $user->forceFill(['email' => $cuenta->correo]);
        }
        $user->save();
        $this->login->guardarJefe($user, $datos['manager'] ?? null);

        $despues = $this->foto($user->refresh());

        if ($antes === null) {
            $this->anotar('creado', $user->name, $user->email, $this->describirAlta($user, $cuenta));
        } elseif ($antes['persona_id'] === null && $despues['persona_id'] !== null) {
            $this->anotar('vinculado', $user->name, $user->email, 'Vinculado a su persona por DNI');
        } elseif ($diferencias = $this->diferencias($antes, $despues)) {
            $this->anotar('actualizado', $user->name, $user->email, $diferencias);
        } else {
            $this->sinCambios++;
        }
    }

    /**
     * Usuarios que vinieron de Microsoft y ya no están en el directorio: se desactivan.
     *
     * @param  list<string>  $vistos
     * @param  int  $activosDeMicrosoft  usuarios activos con cuenta de Microsoft antes de sincronizar
     */
    private function desactivarAusentes(array $vistos, int $activosDeMicrosoft, bool $forzar): void
    {
        $ausentes = User::query()
            ->where('estado', true)
            ->whereNotNull('entra_object_id')
            ->whereNotIn('entra_object_id', $vistos)
            ->get();

        if (! $forzar && $activosDeMicrosoft > 0 && $ausentes->count() > $activosDeMicrosoft * self::TOPE_DESACTIVACION) {
            throw new RuntimeException("Se desactivarían {$ausentes->count()} de {$activosDeMicrosoft} usuarios que ya no aparecen en Microsoft. Revisa la configuración; si es correcto, usa la opción para forzar.");
        }

        foreach ($ausentes as $user) {
            $user->forceFill(['estado' => false])->save();
            $this->anotar('desactivado', $user->name, $user->email, 'Ya no está en Microsoft');
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function foto(User $user): array
    {
        return [
            'persona_id' => $user->persona_id,
            'Nombre' => $user->name,
            'Correo' => $user->email,
            'Área' => $user->area_ad,
            'Jefe' => $user->jefe_ad_nombre,
            'Roles' => $user->getRoleNames()->sort()->implode(', '),
        ];
    }

    /**
     * @param  array<string, mixed>  $antes
     * @param  array<string, mixed>  $despues
     */
    private function diferencias(array $antes, array $despues): string
    {
        return collect($despues)
            ->except('persona_id')
            ->filter(fn ($valor, string $campo) => $antes[$campo] !== $valor)
            ->map(fn ($valor, string $campo) => "{$campo}: ".($antes[$campo] ?: '—').' → '.($valor ?: '—'))
            ->implode(' · ');
    }

    private function describirAlta(User $user, CuentaEntra $cuenta): string
    {
        $persona = match (true) {
            $user->persona_id !== null => 'con persona',
            $cuenta->esGenerica() => 'cuenta genérica, sin persona',
            $cuenta->documento === null => 'sin DNI en el AD, sin persona',
            default => 'sin persona (RR.HH. no tiene su DNI)',
        };

        return ucfirst($persona).' · rol '.($user->getRoleNames()->implode(', ') ?: 'ninguno');
    }

    private function anotar(string $accion, string $nombre, string $correo, string $detalle): void
    {
        $this->cambios[] = ['accion' => $accion, 'nombre' => $nombre, 'correo' => $correo, 'detalle' => $detalle];
    }

    /**
     * @return array<string, int>
     */
    private function totales(): array
    {
        $porAccion = collect($this->cambios)->countBy('accion');

        return [
            'creados' => $porAccion['creado'] ?? 0,
            'vinculados' => $porAccion['vinculado'] ?? 0,
            'actualizados' => $porAccion['actualizado'] ?? 0,
            'desactivados' => $porAccion['desactivado'] ?? 0,
            'omitidos' => $porAccion['omitido'] ?? 0,
            'sin_cambios' => $this->sinCambios,
        ];
    }
}
