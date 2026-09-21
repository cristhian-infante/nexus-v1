<?php

namespace App\Services\Seguridad;

use App\Models\Persona;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class UsuarioService
{
    // =========================================================
    //  CREAR
    // =========================================================

    /**
     * Crea un usuario + persona + asigna roles.
     */
    public function crear(array $datos, int $usuarioId): User
    {
        return DB::transaction(function () use ($datos, $usuarioId) {
            // 1. Crear/actualizar la Persona con el email del usuario
            $persona = Persona::updateOrCreate(
                ['correo' => $datos['email']],
                [
                    'tipo_documento'   => $datos['tipo_documento'] ?? null,
                    'numero_documento' => $datos['numero_documento'] ?? null,
                    'nombres'          => $datos['nombres'],
                    'apellidos'        => $datos['apellidos'] ?? null,
                    'correo'           => $datos['email'],
                    'empresa_id'       => $datos['empresa_id'] ?? null,
                    'sede_id'          => $datos['sede_id'] ?? null,
                    'cargo_id'         => $datos['cargo_id'] ?? null,
                    'departamento'     => $datos['departamento'] ?? null,
                    'ciudad'           => $datos['ciudad'] ?? null,
                    'pais'             => $datos['pais'] ?? null,
                    'estado'           => true,
                    'creado_por'       => $usuarioId,
                ]
            );

            // 2. Crear el usuario
            $user = User::create([
                'name'                 => $datos['name'],
                'email'                => $datos['email'],
                'password'             => Hash::make($datos['password']),
                'persona_id'           => $persona->id,
                'estado'               => $datos['estado'] ?? true,
                'must_change_password' => $datos['must_change_password'] ?? false,
                'must_change_password' => false,
                'password_changed_at'  => now(),
                'creado_por'           => $usuarioId,
            ]);

            // 3. Asignar roles con Spatie
            if (!empty($datos['roles'])) {
                $roles = Role::whereIn('id', $datos['roles'])->get();
                $user->syncRoles($roles);
            }

            return $user;
        });
    }

    // =========================================================
    //  ACTUALIZAR
    // =========================================================

    /**
     * Actualiza un usuario + persona + roles.
     */
    public function actualizar(User $user, array $datos, int $usuarioId): void
    {
        DB::transaction(function () use ($user, $datos, $usuarioId) {
            // 1. Actualizar/crear la Persona vinculada
            $persona = Persona::updateOrCreate(
                ['correo' => $user->email],
                [
                    'tipo_documento'   => $datos['tipo_documento'] ?? null,
                    'numero_documento' => $datos['numero_documento'] ?? null,
                    'nombres'          => $datos['nombres'],
                    'apellidos'        => $datos['apellidos'] ?? null,
                    'correo'           => $datos['email'],
                    'empresa_id'       => $datos['empresa_id'] ?? null,
                    'sede_id'          => $datos['sede_id'] ?? null,
                    'cargo_id'         => $datos['cargo_id'] ?? null,
                    'departamento'     => $datos['departamento'] ?? null,
                    'ciudad'           => $datos['ciudad'] ?? null,
                    'pais'             => $datos['pais'] ?? null,
                    'actualizado_por'  => $usuarioId,
                ]
            );

            // 2. Actualizar el usuario
            $userData = [
                'name'            => $datos['name'],
                'email'           => $datos['email'],
                'persona_id'      => $persona->id,
                'estado'          => $datos['estado'] ?? true,
                'must_change_password' => $datos['must_change_password'] ?? false,
                'actualizado_por' => $usuarioId,
            ];

            // Solo actualizar password si se envió uno nuevo
            if (!empty($datos['password'])) {
                $userData['password'] = Hash::make($datos['password']);
                $userData['password_changed_at'] = now();
            }

            $user->update($userData);

            // 3. Sincronizar roles con Spatie
            $roles = Role::whereIn('id', $datos['roles'] ?? [])->get();
            $user->syncRoles($roles);
        });
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR
    // =========================================================

    public function eliminar(User $user, int $usuarioId): void
    {
        $user->update(['eliminado_por' => $usuarioId]);
        $user->delete();
    }

    public function restaurar(User $user): void
    {
        $user->restore();
        $user->update(['eliminado_por' => null]);
    }

    public function eliminarDefinitivo(User $user): void
    {
        // Eliminar la persona vinculada también
        if ($user->persona) {
            $user->persona->delete();
        }

        $user->forceDelete();
    }

    // =========================================================
    //  DATOS PARA FORMULARIO
    // =========================================================

    public function datosParaFormulario(): array
    {
        return [
            'roles'    => $this->rolesDisponibles(),
            'empresas' => $this->empresas(),
            'sedes'    => $this->sedes(),
            'cargos'   => $this->cargos(),
        ];
    }

    /**
     * Roles: {id, name, label}
     * Se usa en el modal con checkboxes + badges
     */
    private function rolesDisponibles()
    {
        return Role::orderBy('name')
            ->get()
            ->map(fn ($r) => [
                'id'    => $r->id,
                'name'  => $r->name,
                'label' => $r->display_name ?? $r->name,
            ]);
    }

    /**
     * Empresas: {id, nombre}
     * Se usa en el SearchableSelect (espera option.nombre)
     */
    private function empresas()
    {
        return \App\Models\Empresa::select('id', 'razon_social as nombre')
            ->orderBy('razon_social')
            ->get();
    }

    /**
     * Sedes: {id, nombre}
     */
    private function sedes()
    {
        return \App\Models\Sede::select('id', 'nombre')
            ->orderBy('nombre')
            ->get();
    }

    /**
     * Cargos: {id, nombre}
     */
    private function cargos()
    {
        return \App\Models\Cargo::select('id', 'nombre')
            ->orderBy('nombre')
            ->get();
    }
}