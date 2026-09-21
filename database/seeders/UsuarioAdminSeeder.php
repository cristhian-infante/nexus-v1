<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Persona;
use Spatie\Permission\Models\Role;

class UsuarioAdminSeeder extends Seeder
{
    public function run(): void
    {
        // --- BUSCAR EL USUARIO QUE YA EXISTE ---
        $user = User::where('email', 'admin@osf.pe')->first();
        
        if (!$user) {
            $this->command->error('❌ Usuario "admin@osf.pe" no encontrado.');
            $this->command->info('💡 Ejecuta primero el DataFinalSeeder.');
            return;
        }
        
        $this->command->info('✅ Usuario encontrado: ' . $user->name . ' (' . $user->email . ')');
        
        // --- ASIGNAR ROL DE SUPER ADMINISTRADOR ---
        $superAdminRole = Role::where('name', 'Super Administrador')->first();
        if ($superAdminRole) {
            if (!$user->hasRole('Super Administrador')) {
                $user->assignRole($superAdminRole);
                $this->command->info('✅ Rol "Super Administrador" asignado.');
            } else {
                $this->command->info('ℹ️ El usuario ya tiene el rol "Super Administrador".');
            }
        } else {
            $this->command->warn('⚠️ No se encontró el rol "Super Administrador".');
        }
        
        // --- BUSCAR LA PERSONA ---
        $persona = Persona::where('correo', 'admin@osf.pe')->first();
        
        if (!$persona) {
            $persona = Persona::find(1);
        }
        
        if ($persona) {
            // Vincular usuario con persona
            if (!$user->persona_id) {
                $user->persona_id = $persona->id;
                $user->save();
                $this->command->info('✅ Usuario vinculado a persona ID: ' . $persona->id);
            }
        } else {
            $this->command->warn('⚠️ No se encontró la persona para vincular.');
        }

        $this->command->info('🎉 Usuario Super Administrador configurado:');
        $this->command->info('   📧 Email: admin@osf.pe');
        $this->command->info('   👤 Persona ID: ' . ($persona->id ?? 'N/A'));
        $this->command->info('   🔑 Contraseña: La que se importó desde Excel');
    }
}