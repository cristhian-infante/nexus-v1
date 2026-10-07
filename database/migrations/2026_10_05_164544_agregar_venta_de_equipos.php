<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Spatie\Permission\PermissionRegistrar;

/**
 * Venta de equipos (formato OSFC-TI-FT-06): la venta es una asignación de tipo VENTA con su
 * acta de tipo VENTA, que el comprador firma desde "Mis Actas". Al firmarse el equipo pasa a
 * INACTIVO. El acta guarda el precio y el cronograma de descuento en cuotas.
 */
return new class extends Migration
{
    /** @var array<string, array{0: string, 1: list<string>, 2: bool}> tabla => [columna, valores, nullable] */
    private array $listas = [
        'actas' => ['tipo_documento', ['ENTREGA', 'DEVOLUCION', 'VENTA'], false],
        'firmas' => ['tipo_firma', ['ENTREGA', 'DEVOLUCION', 'VENTA'], false],
        'asignaciones' => ['tipo_asignacion', ['SOLICITUD_INFRA', 'CAMBIO_EQUIPO', 'PRESTAMO_TEMPORAL', 'ASIGNACION_DIRECTA', 'VENTA'], true],
    ];

    public function up(): void
    {
        foreach ($this->listas as $tabla => [$columna, $valores, $nullable]) {
            $this->cambiarValoresPermitidos($tabla, $columna, $valores, $nullable);
        }

        Schema::table('actas', function (Blueprint $table) {
            $table->decimal('precio_venta', 12, 2)->nullable()->after('moneda_reparacion');
            $table->string('moneda_venta', 3)->nullable()->after('precio_venta');
            $table->json('cronograma_venta')->nullable()->after('moneda_venta')
                ->comment('Cuotas de descuento: [{item, periodo (YYYY-MM), monto}]');
        });

        $this->crearPermisoVender();
    }

    /**
     * Permiso "inventario.equipos.vender" para quien ya puede asignar equipos. Va en la migración
     * para no depender de correr seeders en producción.
     */
    private function crearPermisoVender(): void
    {
        $tablas = config('permission.table_names');
        $vender = DB::table($tablas['permissions'])->where('name', 'inventario.equipos.vender')->where('guard_name', 'web')->value('id')
            ?? DB::table($tablas['permissions'])->insertGetId(['name' => 'inventario.equipos.vender', 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()]);

        $asignar = DB::table($tablas['permissions'])->where('name', 'inventario.equipos.asignar')->where('guard_name', 'web')->value('id');
        if ($asignar) {
            foreach (DB::table($tablas['role_has_permissions'])->where('permission_id', $asignar)->pluck('role_id') as $rolId) {
                DB::table($tablas['role_has_permissions'])->insertOrIgnore(['permission_id' => $vender, 'role_id' => $rolId]);
            }
        }

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        DB::table(config('permission.table_names.permissions'))->where('name', 'inventario.equipos.vender')->delete();

        Schema::table('actas', function (Blueprint $table) {
            $table->dropColumn(['precio_venta', 'moneda_venta', 'cronograma_venta']);
        });

        foreach ($this->listas as $tabla => [$columna, $valores, $nullable]) {
            $this->cambiarValoresPermitidos($tabla, $columna, array_values(array_diff($valores, ['VENTA'])), $nullable);
        }
    }

    /**
     * En PostgreSQL un enum de Laravel es varchar + CHECK, y ->change() no lo sabe modificar:
     * se reemplaza el CHECK. En SQLite (tests) sí funciona ->change().
     *
     * @param  list<string>  $valores
     */
    private function cambiarValoresPermitidos(string $tabla, string $columna, array $valores, bool $nullable): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            Schema::table($tabla, function (Blueprint $table) use ($columna, $valores, $nullable) {
                $table->enum($columna, $valores)->nullable($nullable)->change();
            });

            // SQLite reconstruye la tabla y el índice parcial "una asignación activa por equipo"
            // pierde su WHERE: se vuelve a crear tal cual
            if ($tabla === 'asignaciones') {
                DB::statement('DROP INDEX IF EXISTS asignaciones_equipo_activo_unique');
                DB::statement('CREATE UNIQUE INDEX asignaciones_equipo_activo_unique ON asignaciones (equipo_id) WHERE fecha_devolucion IS NULL AND deleted_at IS NULL');
            }

            return;
        }

        $restriccion = "{$tabla}_{$columna}_check";
        $lista = implode(', ', array_map(fn (string $v) => "'{$v}'", $valores));

        DB::statement("ALTER TABLE {$tabla} DROP CONSTRAINT IF EXISTS {$restriccion}");
        DB::statement("ALTER TABLE {$tabla} ADD CONSTRAINT {$restriccion} CHECK ({$columna} IN ({$lista}))");
    }
};
