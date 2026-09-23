<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermisosSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // ============================================
            // 1. SEGURIDAD - Usuarios
            // ============================================
            'seguridad.usuarios.ver',
            'seguridad.usuarios.ver-detalle',
            'seguridad.usuarios.crear',
            'seguridad.usuarios.editar',
            'seguridad.usuarios.eliminar',
            'seguridad.usuarios.ver-papelera',
            'seguridad.usuarios.restaurar',
            'seguridad.usuarios.eliminar-definitivo',
            'seguridad.usuarios.cambiar-estado',
            'seguridad.usuarios.cambiar-password',

            // ============================================
            // 2. SEGURIDAD - Roles
            // ============================================
            'seguridad.roles.ver',
            'seguridad.roles.ver-detalle',
            'seguridad.roles.crear',
            'seguridad.roles.editar',
            'seguridad.roles.eliminar',
            'seguridad.roles.asignar-permisos',

            // ============================================
            // 3. SEGURIDAD - Permisos (SOLO SUPER ADMIN)
            // ============================================
            'seguridad.permisos.ver',
            'seguridad.permisos.asignar',

            // ============================================
            // 4. ORGANIZACIÓN - Empresas
            // ============================================
            'organizacion.empresas.ver',
            'organizacion.empresas.ver-detalle',
            'organizacion.empresas.crear',
            'organizacion.empresas.editar',
            'organizacion.empresas.eliminar',
            'organizacion.empresas.ver-papelera',
            'organizacion.empresas.restaurar',
            'organizacion.empresas.eliminar-definitivo',
            'organizacion.empresas.cambiar-estado',

            // ============================================
            // 5. ORGANIZACIÓN - Sedes
            // ============================================
            'organizacion.sedes.ver',
            'organizacion.sedes.ver-detalle',
            'organizacion.sedes.crear',
            'organizacion.sedes.editar',
            'organizacion.sedes.eliminar',
            'organizacion.sedes.ver-papelera',
            'organizacion.sedes.restaurar',
            'organizacion.sedes.eliminar-definitivo',
            'organizacion.sedes.cambiar-estado',

            // ============================================
            // 6. ORGANIZACIÓN - Personas (Trabajadores)
            // ============================================
            'organizacion.personas.ver',
            'organizacion.personas.ver-detalle',
            'organizacion.personas.crear',
            'organizacion.personas.editar',
            'organizacion.personas.eliminar',
            'organizacion.personas.ver-papelera',
            'organizacion.personas.restaurar',
            'organizacion.personas.eliminar-definitivo',
            'organizacion.personas.cambiar-estado',
            'organizacion.personas.asignar-usuario',

            // ============================================
            // 7. INVENTARIO - Tipo Activos (Catálogo)
            // ============================================
            'inventario.tipo-activos.ver',
            'inventario.tipo-activos.ver-detalle',
            'inventario.tipo-activos.crear',
            'inventario.tipo-activos.editar',
            'inventario.tipo-activos.eliminar',
            'inventario.tipo-activos.ver-papelera',
            'inventario.tipo-activos.restaurar',
            'inventario.tipo-activos.eliminar-definitivo',
            'inventario.tipo-activos.cambiar-estado',

            // ============================================
            // 8. INVENTARIO - Fabricantes (Catálogo)
            // ============================================
            'inventario.fabricantes.ver',
            'inventario.fabricantes.ver-detalle',
            'inventario.fabricantes.crear',
            'inventario.fabricantes.editar',
            'inventario.fabricantes.eliminar',
            'inventario.fabricantes.ver-papelera',
            'inventario.fabricantes.restaurar',
            'inventario.fabricantes.eliminar-definitivo',
            'inventario.fabricantes.cambiar-estado',

            // ============================================
            // 9. INVENTARIO - Modelos (Catálogo)
            // ============================================
            'inventario.modelos.ver',
            'inventario.modelos.ver-detalle',
            'inventario.modelos.crear',
            'inventario.modelos.editar',
            'inventario.modelos.eliminar',
            'inventario.modelos.ver-papelera',
            'inventario.modelos.restaurar',
            'inventario.modelos.eliminar-definitivo',
            'inventario.modelos.cambiar-estado',

            // ============================================
            // 10. INVENTARIO - Sistemas Operativos (Catálogo)
            // ============================================
            'inventario.sistemas-operativos.ver',
            'inventario.sistemas-operativos.ver-detalle',
            'inventario.sistemas-operativos.crear',
            'inventario.sistemas-operativos.editar',
            'inventario.sistemas-operativos.eliminar',
            'inventario.sistemas-operativos.ver-papelera',
            'inventario.sistemas-operativos.restaurar',
            'inventario.sistemas-operativos.eliminar-definitivo',
            'inventario.sistemas-operativos.cambiar-estado',

            // ============================================
            // 11. INVENTARIO - Antivirus (Catálogo)
            // ============================================
            'inventario.antivirus.ver',
            'inventario.antivirus.ver-detalle',
            'inventario.antivirus.crear',
            'inventario.antivirus.editar',
            'inventario.antivirus.eliminar',
            'inventario.antivirus.ver-papelera',
            'inventario.antivirus.restaurar',
            'inventario.antivirus.eliminar-definitivo',
            'inventario.antivirus.cambiar-estado',

            // ============================================
            // 11.1 INVENTARIO - Aplicaciones (Catálogo de software)
            // ============================================
            'inventario.aplicaciones.ver',
            'inventario.aplicaciones.ver-detalle',
            'inventario.aplicaciones.crear',
            'inventario.aplicaciones.editar',
            'inventario.aplicaciones.eliminar',
            'inventario.aplicaciones.ver-papelera',
            'inventario.aplicaciones.restaurar',
            'inventario.aplicaciones.eliminar-definitivo',
            'inventario.aplicaciones.cambiar-estado',

            // ============================================
            // 11.2 INVENTARIO - Licencias de software
            // ============================================
            'inventario.licencias.ver',
            'inventario.licencias.crear',
            'inventario.licencias.editar',
            'inventario.licencias.eliminar',
            'inventario.licencias.ver-papelera',
            'inventario.licencias.restaurar',
            'inventario.licencias.eliminar-definitivo',
            'inventario.licencias.cambiar-estado',
            'inventario.licencias.ver-clave',       // ver la clave descifrada (dato sensible)

            // ============================================
            // 12. INVENTARIO - Equipos (Principal)
            // ============================================
            'inventario.equipos.ver',
            'inventario.equipos.ver-detalle',
            'inventario.equipos.crear',
            'inventario.equipos.editar',
            'inventario.equipos.eliminar',
            'inventario.equipos.ver-papelera',
            'inventario.equipos.restaurar',
            'inventario.equipos.eliminar-definitivo',
            'inventario.equipos.cambiar-estado',
            'inventario.equipos.asignar',
            'inventario.equipos.reservar',
            'inventario.equipos.reparacion',
            'inventario.equipos.devolver',
            'inventario.equipos.mantenimiento',
            'inventario.equipos.dar-baja',

            // ============================================
            // 13. INVENTARIO - Asignaciones
            // ============================================
            'inventario.asignaciones.ver',
            'inventario.asignaciones.ver-detalle',
            'inventario.asignaciones.asignar',
            'inventario.asignaciones.eliminar',
            'inventario.asignaciones.ver-papelera',
            'inventario.asignaciones.restaurar',
            'inventario.asignaciones.eliminar-definitivo',
            'inventario.asignaciones.historial', // Ver historial completo
            'inventario.asignaciones.devolver',

            // ============================================
            // 14. INVENTARIO - Actas (Documentos legales)
            // ============================================
            'inventario.actas.ver',
            'inventario.actas.ver-detalle',
            'inventario.actas.crear',
            'inventario.actas.regenerar',
            'inventario.actas.ver-todas',
            'inventario.actas.descargar-pdf',
            'inventario.actas.ver-papelera',
            'inventario.actas.restaurar',
            'inventario.actas.eliminar-definitivo',

            // ============================================
            // 14.1 INVENTARIO - Firmas de Usuarios TI
            // ============================================
            'inventario.firmas-usuarios.ver',
            'inventario.firmas-usuarios.ver-detalle',
            'inventario.firmas-usuarios.crear',
            'inventario.firmas-usuarios.editar',
            'inventario.firmas-usuarios.eliminar',
            'inventario.firmas-usuarios.cambiar-estado',
            'inventario.firmas-usuarios.ver-papelera',
            'inventario.firmas-usuarios.restaurar',

            // ============================================
            // 15. REPORTES
            // ============================================
            'reportes.ver',
            'reportes.ver-detalle',
            'reportes.exportar-pdf',
            'reportes.exportar-excel',
            'reportes.inventario-general',
            'reportes.inventario-por-empresa',
            'reportes.inventario-por-sede',
            'reportes.asignaciones-actuales',
            'reportes.historial-asignaciones',

            // ============================================
            // 16. CONFIGURACIÓN (SOLO SUPER ADMIN)
            // ============================================
            'configuracion.ver',
            'configuracion.editar',
            'configuracion.backup',
            'configuracion.restore',

            // ============================================
            // 17. OPERACIONES - Compras 
            // ============================================
            'operaciones.compras.ver',
            'operaciones.compras.ver-detalles',
            'operaciones.compras.crear',
            'operaciones.compras.editar',
            'operaciones.compras.eliminar',
            'operaciones.compras.ver-papelera',
            'operaciones.compras.eliminar-definitivo',
            'operaciones.compras.restaurar',
            // ============================================
            // 18. OPERACIONES - Vacaciones 
            // ============================================
            'operaciones.vacaciones.ver',
            'operaciones.vacaciones.ver-detalles',
            'operaciones.vacaciones.crear',
            'operaciones.vacaciones.editar',
            'operaciones.vacaciones.eliminar',
            'operaciones.vacaciones.ver-papelera',
            'operaciones.vacaciones.eliminar-definitivo',
            'operaciones.vacaciones.restaurar',
            // ============================================
            // 19. CONFIGURACIÓN PERSONAL (Mi cuenta)
            // ============================================
            'settings.profile.editar',        // Editar su propio nombre/email
            'settings.password.editar',       // Cambiar su propia contraseña
            'settings.twofactor.gestionar',   // Gestionar 2FA
            'settings.apariencia.editar',     // Cambiar el tema
            'settings.cuenta.eliminar',       // Eliminar su propia cuenta
            
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web'
            ]);
        }
        $this->command->info('✅ ' . count($permissions) . ' permisos creados correctamente.');
    }
}