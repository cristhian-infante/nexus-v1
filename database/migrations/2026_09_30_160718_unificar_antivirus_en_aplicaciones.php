<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Spatie\Permission\PermissionRegistrar;

/**
 * Los antivirus pasan a ser aplicaciones marcadas con "es_antivirus", y las aplicaciones
 * ganan su ficha: criticidad, tipo, ciclo de vida, stack, infraestructura, repositorio y despliegue.
 * Quien tenía permisos de antivirus recibe los equivalentes de aplicaciones.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('software', function (Blueprint $table) {
            $table->boolean('es_antivirus')->default(false)->after('requiere_licencia');
            $table->string('criticidad', 30)->nullable()->after('es_antivirus');
            $table->string('tipo_aplicacion', 30)->nullable()->after('criticidad');
            $table->string('ciclo_vida', 30)->nullable()->after('tipo_aplicacion');
            $table->string('stack_front', 150)->nullable()->after('ciclo_vida');
            $table->string('stack_back', 150)->nullable()->after('stack_front');
            $table->string('stack_db', 150)->nullable()->after('stack_back');
            $table->string('infraestructura', 30)->nullable()->after('stack_db');
            $table->string('mecanismo_despliegue', 30)->nullable()->after('infraestructura');
            $table->string('repositorio_url', 255)->nullable()->after('mecanismo_despliegue');
        });

        DB::transaction(function () {
            $this->moverAntivirus();
            $this->trasladarPermisos();
        });

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        DB::table('software')->where('tipo', 'aplicacion')->where('es_antivirus', true)->update(['tipo' => 'antivirus']);

        Schema::table('software', function (Blueprint $table) {
            $table->dropColumn([
                'es_antivirus', 'criticidad', 'tipo_aplicacion', 'ciclo_vida', 'stack_front', 'stack_back',
                'stack_db', 'infraestructura', 'mecanismo_despliegue', 'repositorio_url',
            ]);
        });
    }

    /**
     * Si ya existe una aplicación con el mismo nombre, versión y arquitectura (chocaría con el
     * índice único), se fusiona en ella: equipos y licencias pasan a la aplicación existente.
     */
    private function moverAntivirus(): void
    {
        foreach (DB::table('software')->where('tipo', 'antivirus')->get() as $antivirus) {
            $existente = DB::table('software')
                ->where('tipo', 'aplicacion')
                ->where('nombre', $antivirus->nombre)
                ->where('version', $antivirus->version)
                ->where(fn ($q) => $antivirus->arquitectura === null
                    ? $q->whereNull('arquitectura')
                    : $q->where('arquitectura', $antivirus->arquitectura))
                ->first();

            if (! $existente) {
                DB::table('software')->where('id', $antivirus->id)->update(['tipo' => 'aplicacion', 'es_antivirus' => true]);

                continue;
            }

            $yaInstalado = DB::table('equipo_software')->where('software_id', $existente->id)->pluck('equipo_id');
            DB::table('equipo_software')->where('software_id', $antivirus->id)->whereIn('equipo_id', $yaInstalado)->delete();
            DB::table('equipo_software')->where('software_id', $antivirus->id)->update(['software_id' => $existente->id]);
            DB::table('licencias')->where('software_id', $antivirus->id)->update(['software_id' => $existente->id]);
            DB::table('software')->where('id', $existente->id)->update(['es_antivirus' => true]);
            DB::table('software')->where('id', $antivirus->id)->delete();
        }
    }

    private function trasladarPermisos(): void
    {
        $tablas = config('permission.table_names');
        $antivirus = DB::table($tablas['permissions'])->where('name', 'like', 'inventario.antivirus.%')->get();

        foreach ($antivirus as $permiso) {
            $equivalente = DB::table($tablas['permissions'])
                ->where('name', str_replace('inventario.antivirus.', 'inventario.aplicaciones.', $permiso->name))
                ->where('guard_name', $permiso->guard_name)
                ->value('id');

            if ($equivalente) {
                $this->copiarAsignaciones($tablas['role_has_permissions'], 'role_id', $permiso->id, $equivalente);
                $this->copiarAsignaciones($tablas['model_has_permissions'], 'model_id', $permiso->id, $equivalente, ['model_type']);
            }

            DB::table($tablas['role_has_permissions'])->where('permission_id', $permiso->id)->delete();
            DB::table($tablas['model_has_permissions'])->where('permission_id', $permiso->id)->delete();
            DB::table($tablas['permissions'])->where('id', $permiso->id)->delete();
        }
    }

    /**
     * @param  list<string>  $columnasExtra
     */
    private function copiarAsignaciones(string $tabla, string $dueno, int $desde, int $hacia, array $columnasExtra = []): void
    {
        $columnas = [$dueno, ...$columnasExtra];

        foreach (DB::table($tabla)->where('permission_id', $desde)->get($columnas) as $fila) {
            $clave = ['permission_id' => $hacia, ...collect($columnas)->mapWithKeys(fn ($c) => [$c => $fila->{$c}])->all()];
            DB::table($tabla)->insertOrIgnore($clave);
        }
    }
};
