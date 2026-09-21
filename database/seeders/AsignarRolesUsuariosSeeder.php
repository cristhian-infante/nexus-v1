<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Spatie\Permission\Models\Role;

class AsignarRolesUsuariosSeeder extends Seeder
{
    /**
     * Mapa de email → nombre del rol.
     * Los usuarios no listados aquí recibirán el rol "Empleado".
     */
    protected array $mapaRoles = [
        // TI
        'jonathan.munoz@osf.pe'          => 'Jefe TI',
        'lzavalaga@oceanocorp.com'      => 'Gerente TI',
        'luis.velasquez@osf.pe'         => 'Coordinador Infraestructura',
        'joan.espinoza@osf.pe'          => 'Analista Infraestructura',
        'cristhian.infante@osf.pe'      => 'Asistente Infraestructura',
    ];

    protected string $rolPorDefecto = 'Empleado';

    public function run(): void
    {
        // ─── 1. Verificar que los roles existan ────────────────
        $rolesRequeridos = array_unique(array_merge(
            array_values($this->mapaRoles),
            [$this->rolPorDefecto]
        ));

        $rolesFaltantes = [];
        foreach ($rolesRequeridos as $nombreRol) {
            if (!Role::where('name', $nombreRol)->exists()) {
                $rolesFaltantes[] = $nombreRol;
            }
        }

        if (!empty($rolesFaltantes)) {
            $this->command->error('❌ Faltan roles en la BD: ' . implode(', ', $rolesFaltantes));
            $this->command->info('💡 Ejecuta primero: php artisan db:seed --class=RolesSeeder');
            return;
        }

        // ─── 2. Contadores ──────────────────────────────────────
        $stats = [
            'asignados'     => 0,
            'ya_tenian'     => 0,
            'email_faltaba' => 0,
            'sin_rol'       => 0,
        ];

        // ─── 3. Asignar roles específicos ───────────────────────
        $this->command->info('📋 Asignando roles específicos...');

        foreach ($this->mapaRoles as $email => $nombreRol) {
            $user = User::where('email', $email)->first();

            if (!$user) {
                $this->command->warn("   ⚠️  No existe usuario con email: {$email}");
                $stats['email_faltaba']++;
                continue;
            }

            if ($user->hasRole($nombreRol)) {
                $this->command->line("   ℹ️  {$email} ya tiene el rol '{$nombreRol}'");
                $stats['ya_tenian']++;
                continue;
            }

            $user->syncRoles([$nombreRol]);
            $this->command->info("   ✅ {$email} → {$nombreRol}");
            $stats['asignados']++;
        }

        // ─── 4. Asignar rol por defecto al resto ────────────────
        $this->command->info('');
        $this->command->info("📋 Asignando rol '{$this->rolPorDefecto}' al resto de usuarios...");

        $emailsExcluidos = array_keys($this->mapaRoles);

        User::query()
            ->whereNotIn('email', $emailsExcluidos)
            ->whereDoesntHave('roles')
            ->chunkById(100, function ($users) use (&$stats) {
                foreach ($users as $user) {
                    $user->assignRole($this->rolPorDefecto);
                    $stats['sin_rol']++;
                }
            });

        // ─── 5. Resumen ─────────────────────────────────────────
        $this->command->info('');
        $this->command->info('╔══════════════════════════════════════╗');
        $this->command->info('║           RESUMEN FINAL              ║');
        $this->command->info('╚══════════════════════════════════════╝');
        $this->command->info("✅ Roles específicos asignados: {$stats['asignados']}");
        $this->command->info("ℹ️  Ya tenían rol:              {$stats['ya_tenian']}");
        $this->command->info("⚠️  Emails no encontrados:      {$stats['email_faltaba']}");
        $this->command->info("👥 Rol '{$this->rolPorDefecto}' asignado:  {$stats['sin_rol']}");
        $this->command->info('');
        $this->command->info('🎉 Proceso completado.');
    }
}