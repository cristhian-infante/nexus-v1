<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolesSeeder extends Seeder
{
    public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // ============================================================
        // PERMISOS DE SETTINGS (para reusar)
        // ============================================================
        $settingsPerfil = 'settings.profile.editar';
        $settingsPassword = 'settings.password.editar';
        $settings2FA = 'settings.twofactor.gestionar';
        $settingsApariencia = 'settings.apariencia.editar';
        $settingsEliminar = 'settings.cuenta.eliminar';

        // Paquete completo de settings (perfil + password + 2FA + apariencia + eliminar)
        $settingsFull = [$settingsPerfil, $settingsPassword, $settings2FA, $settingsApariencia, $settingsEliminar];

        // Paquete básico de settings (solo password + 2FA)
        $settingsBasic = [$settingsPassword, $settings2FA];

        // Paquete intermedio (perfil + password + 2FA)
        $settingsMid = [$settingsPerfil, $settingsPassword, $settings2FA];

        // ============================================================
        // 1. SUPER ADMINISTRADOR - Acceso total
        // ============================================================
        $superAdminRole = Role::firstOrCreate(['name' => 'Super Administrador', 'guard_name' => 'web']);
        $superAdminRole->syncPermissions(Permission::all());

        // ============================================================
        // 2. ADMINISTRADOR - Todo excepto roles, permisos y configuración crítica
        // ============================================================
        $adminRole = Role::firstOrCreate(['name' => 'Administrador', 'guard_name' => 'web']);
        $adminRole->syncPermissions(
            Permission::whereNotIn('name', [
                // Roles y permisos
                'seguridad.roles.ver',
                'seguridad.roles.ver-detalle',
                'seguridad.roles.crear',
                'seguridad.roles.editar',
                'seguridad.roles.eliminar',
                'seguridad.roles.asignar-permisos',
                'seguridad.permisos.ver',
                'seguridad.permisos.asignar',
                // Configuración crítica
                'configuracion.ver',
                'configuracion.editar',
                'configuracion.backup',
                'configuracion.restore',
            ])->get()
        );

        // ============================================================
        // 3. GERENTE TI
        // ============================================================
        $gerenteTIRole = Role::firstOrCreate(['name' => 'Gerente TI', 'guard_name' => 'web']);
        $gerenteTIRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                // Usuarios
                'seguridad.usuarios.ver',
                'seguridad.usuarios.ver-detalle',
                'seguridad.usuarios.crear',
                'seguridad.usuarios.editar',
                'seguridad.usuarios.cambiar-estado',
                // Organización
                'organizacion.empresas.ver',
                'organizacion.empresas.ver-detalle',
                'organizacion.sedes.ver',
                'organizacion.sedes.ver-detalle',
                'organizacion.personas.ver',
                'organizacion.personas.ver-detalle',
                'organizacion.personas.crear',
                'organizacion.personas.editar',
                // Inventario - Catálogos
                'inventario.tipo-activos.ver',
                'inventario.tipo-activos.ver-detalle',
                'inventario.fabricantes.ver',
                'inventario.fabricantes.ver-detalle',
                'inventario.modelos.ver',
                'inventario.modelos.ver-detalle',
                'inventario.sistemas-operativos.ver',
                'inventario.sistemas-operativos.ver-detalle',
                'inventario.aplicaciones.ver',
                'inventario.aplicaciones.ver-detalle',
                'inventario.licencias.ver',
                // Inventario - Equipos
                'inventario.equipos.ver',
                'dashboard.ver-inventario-global',
                'operaciones.vacaciones.colaborador',
                'inventario.equipos.ver-detalle',
                'inventario.equipos.crear',
                'inventario.equipos.editar',
                'inventario.equipos.eliminar',
                'inventario.equipos.asignar',
                'inventario.equipos.vender',
                'inventario.equipos.devolver',
                'inventario.equipos.mantenimiento',
                'inventario.equipos.dar-baja',
                // Inventario - Asignaciones
                'inventario.asignaciones.ver',
                'inventario.asignaciones.ver-detalle',
                'inventario.asignaciones.asignar',
                'inventario.asignaciones.devolver',
                'inventario.asignaciones.historial',
                // Inventario - Actas
                'inventario.actas.ver',
                'inventario.actas.ver-detalle',
                'inventario.actas.crear',
                'inventario.actas.regenerar',
                'inventario.actas.ver-todas',
                'inventario.actas.descargar-pdf',
                'inventario.actas.ver-papelera',
                'inventario.actas.restaurar',
                // Reportes
                'reportes.ver',
                'reportes.ver-detalle',
                'reportes.exportar-pdf',
                'reportes.exportar-excel',
                'reportes.inventario-general',
                'reportes.inventario-por-empresa',
                'reportes.inventario-por-sede',
                'reportes.asignaciones-actuales',
                'reportes.historial-asignaciones',
            ], $settingsMid))->get()
        );

        // ============================================================
        // 4. JEFE TI
        // ============================================================
        $jefeTIRole = Role::firstOrCreate(['name' => 'Jefe TI', 'guard_name' => 'web']);
        $jefeTIRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                // Usuarios (solo ver)
                'seguridad.usuarios.ver',
                'seguridad.usuarios.ver-detalle',
                // Organización (solo ver)
                'organizacion.empresas.ver',
                'organizacion.sedes.ver',
                'organizacion.personas.ver',
                'organizacion.personas.ver-detalle',
                // Inventario - Catálogos (solo ver)
                'inventario.tipo-activos.ver',
                'inventario.fabricantes.ver',
                'inventario.modelos.ver',
                'inventario.sistemas-operativos.ver',
                'inventario.aplicaciones.ver',
                'inventario.licencias.ver',
                // Inventario - Equipos
                'inventario.equipos.ver',
                'dashboard.ver-inventario-global',
                'operaciones.vacaciones.colaborador',
                'inventario.equipos.ver-detalle',
                'inventario.equipos.crear',
                'inventario.equipos.editar',
                'inventario.equipos.asignar',
                'inventario.equipos.vender',
                'inventario.equipos.devolver',
                'inventario.equipos.mantenimiento',
                // Inventario - Asignaciones
                'inventario.asignaciones.ver',
                'inventario.asignaciones.ver-detalle',
                'inventario.asignaciones.asignar',
                'inventario.asignaciones.devolver',
                'inventario.asignaciones.historial',
                // Inventario - Actas
                'inventario.actas.ver',
                'inventario.actas.ver-detalle',
                'inventario.actas.crear',
                'inventario.actas.regenerar',
                'inventario.actas.ver-todas',
                'inventario.actas.descargar-pdf',
                // Reportes
                'reportes.ver',
                'reportes.exportar-pdf',
                'reportes.exportar-excel',
                // Operaciones - Compras
                'operaciones.compras.ver',
                'operaciones.compras.ver-detalles',
                'operaciones.compras.crear',
                'operaciones.compras.editar',
                'operaciones.compras.eliminar',
                'operaciones.compras.ver-papelera',
                'operaciones.compras.eliminar-definitivo',
                'operaciones.compras.restaurar',
            ], $settingsMid))->get()
        );

        // ============================================================
        // 5. COORDINADOR INFRAESTRUCTURA
        // ============================================================
        $coordinadorInfraRole = Role::firstOrCreate(['name' => 'Coordinador Infraestructura', 'guard_name' => 'web']);
        $coordinadorInfraRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                'organizacion.empresas.ver',
                'organizacion.sedes.ver',
                'organizacion.personas.ver',
                'inventario.tipo-activos.ver',
                'inventario.fabricantes.ver',
                'inventario.modelos.ver',
                'inventario.equipos.ver',
                'dashboard.ver-inventario-global',
                'operaciones.vacaciones.colaborador',
                'inventario.equipos.ver-detalle',
                'inventario.equipos.crear',
                'inventario.equipos.editar',
                'inventario.equipos.asignar',
                'inventario.equipos.vender',
                'inventario.equipos.devolver',
                'inventario.equipos.mantenimiento',
                'inventario.asignaciones.ver',
                'inventario.asignaciones.ver-detalle',
                'inventario.asignaciones.asignar',
                'inventario.asignaciones.devolver',
                'inventario.actas.ver',
                'inventario.actas.ver-detalle',
                'inventario.actas.descargar-pdf',
                'inventario.actas.ver-todas',
                'reportes.ver',
                'reportes.exportar-pdf',
            ], $settingsMid))->get()
        );

        // ============================================================
        // 6. ANALISTA INFRAESTRUCTURA
        // ============================================================
        $analistaInfraRole = Role::firstOrCreate(['name' => 'Analista Infraestructura', 'guard_name' => 'web']);
        $analistaInfraRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                'organizacion.empresas.ver',
                'organizacion.sedes.ver',
                'organizacion.personas.ver',
                'inventario.tipo-activos.ver',
                'inventario.fabricantes.ver',
                'inventario.modelos.ver',
                'inventario.equipos.ver',
                'dashboard.ver-inventario-global',
                'operaciones.vacaciones.colaborador',
                'inventario.equipos.ver-detalle',
                'inventario.equipos.crear',
                'inventario.equipos.editar',
                'inventario.equipos.asignar',
                'inventario.equipos.vender',
                'inventario.equipos.devolver',
                'inventario.asignaciones.ver',
                'inventario.asignaciones.ver-detalle',
                'inventario.asignaciones.asignar',
                'inventario.asignaciones.devolver',
                'inventario.actas.ver',
                'inventario.actas.ver-detalle',
                'inventario.actas.ver-todas',
                'inventario.actas.descargar-pdf',
            ], $settingsMid))->get()
        );

        // ============================================================
        // 7. ASISTENTE INFRAESTRUCTURA
        // ============================================================
        $asistenteInfraRole = Role::firstOrCreate(['name' => 'Asistente Infraestructura', 'guard_name' => 'web']);
        $asistenteInfraRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                'organizacion.empresas.ver',
                'organizacion.sedes.ver',
                'organizacion.personas.ver',
                'inventario.equipos.ver',
                'dashboard.ver-inventario-global',
                'operaciones.vacaciones.colaborador',
                'inventario.equipos.ver-detalle',
                'inventario.asignaciones.ver',
                'inventario.asignaciones.ver-detalle',
                'inventario.actas.ver',
                'inventario.actas.ver-detalle',
            ], $settingsBasic))->get()   // Asistente: solo password y 2FA
        );

        // ============================================================
        // 8. COORDINADOR DESARROLLO
        // ============================================================
        $coordinadorDevRole = Role::firstOrCreate(['name' => 'Coordinador Desarrollo', 'guard_name' => 'web']);
        $coordinadorDevRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                'organizacion.empresas.ver',
                'organizacion.sedes.ver',
                'organizacion.personas.ver',
                'inventario.equipos.ver',
                'operaciones.vacaciones.colaborador',
                'inventario.equipos.ver-detalle',
                'inventario.asignaciones.ver',
                'inventario.asignaciones.ver-detalle',
                'inventario.actas.ver',
                'inventario.actas.ver-detalle',
                'inventario.actas.descargar-pdf',
                'reportes.ver',
                'reportes.exportar-pdf',
                'reportes.exportar-excel',
            ], $settingsMid))->get()
        );

        // ============================================================
        // 9. EMPLEADO - Solo lectura mínima
        // ============================================================
        $empleadoRole = Role::firstOrCreate(['name' => 'Empleado', 'guard_name' => 'web']);
        $empleadoRole->syncPermissions(
            Permission::whereIn('name', array_merge([
                'inventario.actas.ver',
                'inventario.actas.descargar-pdf',
            ], $settingsBasic))->get()  // Empleado: solo password y 2FA
        );

        $this->command->info('✅ Roles creados correctamente:');
        $this->command->info('   - Super Administrador');
        $this->command->info('   - Administrador');
        $this->command->info('   - Gerente TI');
        $this->command->info('   - Jefe TI');
        $this->command->info('   - Coordinador Infraestructura');
        $this->command->info('   - Analista Infraestructura');
        $this->command->info('   - Asistente Infraestructura');
        $this->command->info('   - Coordinador Desarrollo');
        $this->command->info('   - Empleado');
    }
}
