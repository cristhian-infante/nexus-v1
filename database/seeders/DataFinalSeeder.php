<?php

namespace Database\Seeders;

use App\Console\Commands\ConvertirXlsxACsv;
use App\Enums\TipoSoftware;
use App\Models\Software;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use PhpOffice\PhpSpreadsheet\Shared\Date as ExcelDate;

/**
 * Requiere: composer require phpoffice/phpspreadsheet
 *
 * Coloca DATA_FINAL.xlsx en storage/app/imports/DATA_FINAL.xlsx
 * (o ajusta $xlsxPath) y corre:
 *   php artisan db:seed --class=Database\\Seeders\\DataFinalSeeder
 *
 * Lee los CSV de storage/app/imports/DATA_FINAL/ (una hoja por archivo), que se cargan en
 * segundos. Si no existen o el xlsx es más nuevo, primero lo convierte (php artisan datos:xlsx-a-csv):
 * esa es la única vez que se abre el xlsx, que es lo lento.
 *
 * Orden de importación = orden de dependencias de FKs de tus migraciones.
 * Los IDs de las hojas ya coinciden con los que usan tus tablas de equipos,
 * por eso se insertan tal cual (no se dejan autoincrementar).
 */
class DataFinalSeeder extends Seeder
{
    protected string $xlsxPath = 'imports/DATA_FINAL.xlsx';

    /** Hojas que se importan (el xlsx trae otras de trabajo que no se usan). */
    public const HOJAS = [
        'empresas', 'sedes', 'empresa_sede', 'cargos', 'personas', 'users', 'tipo_activos', 'fabricantes',
        'fabricante_tipo_activo', 'modelos', 'equipos', 'asignaciones', 'software', 'equipo_software',
    ];

    /** @var array<string,array> cache de ids válidos por tabla para no violar FKs */
    protected array $idsValidos = [];

    /** @var array<string,int> numero_documento => persona_id, para resolver asignaciones */
    protected array $personaPorDni = [];

    public function run(): void
    {
        // Vacía equipos, asignaciones, usuarios y personas: nunca sobre la base de producción con datos
        if (app()->isProduction() && DB::table('equipos')->exists()) {
            $this->command?->error('DataFinalSeeder vacía las tablas del inventario y en producción ya hay equipos: no se ejecuta.');

            return;
        }

        $carpeta = $this->prepararCsv();
        if ($carpeta === null) {
            return;
        }
        $hoja = fn (string $nombre): ?string => is_file("{$carpeta}/{$nombre}.csv") ? "{$carpeta}/{$nombre}.csv" : null;

        // --- LIMPIAR TABLAS EXISTENTES (PostgreSQL) ---
        $this->command->info('🧹 Limpiando tablas existentes...');

        // Para PostgreSQL, desactivamos las restricciones temporalmente
        DB::statement('SET CONSTRAINTS ALL DEFERRED;');

        DB::table('asignaciones')->truncate();
        DB::table('equipos')->truncate();
        // DB::table('proveedores')->truncate();
        DB::table('modelos')->truncate();
        DB::table('fabricante_tipo_activo')->truncate();
        DB::table('fabricantes')->truncate();
        DB::table('tipo_activos')->truncate();
        DB::table('users')->truncate();
        DB::table('personas')->truncate();
        DB::table('cargos')->truncate();
        DB::table('empresa_sede')->truncate();
        DB::table('sedes')->truncate();
        DB::table('empresas')->truncate();
        DB::table('software')->truncate();
        DB::table('equipo_software')->truncate();

        DB::statement('SET CONSTRAINTS ALL IMMEDIATE;');
        $this->command->info('✅ Tablas limpiadas correctamente.');

        // --- CONTINUAR CON LA IMPORTACIÓN ---
        DB::transaction(function () use ($hoja) {
            $this->importEmpresas($hoja('empresas'));
            $this->importSedes($hoja('sedes'));
            $this->importEmpresaSede($hoja('empresa_sede'));
            $this->importCargos($hoja('cargos'));
            $this->importPersonas($hoja('personas'));
            $this->importUsers($hoja('users'));
            $this->importTipoActivos($hoja('tipo_activos'));
            $this->importFabricantes($hoja('fabricantes'));
            $this->importFabricanteTipoActivo($hoja('fabricante_tipo_activo'));
            $this->importModelos($hoja('modelos'));
            // $this->importProveedores($hoja('proveedores'));
            $this->importEquipos($hoja('equipos'));
            $this->importAsignaciones($hoja('asignaciones'));
            $this->importarSoftware($hoja('software'));
            $this->importarEquipoSoftware($hoja('equipo_software'));
        });

        $this->command->info('🎉 Importación de DATA_FINAL completada.');
    }

    /**
     * Carpeta con los CSV al día. Convierte el xlsx solo si faltan los CSV o el xlsx es más nuevo.
     */
    protected function prepararCsv(): ?string
    {
        $xlsx = storage_path('app/'.$this->xlsxPath);
        $carpeta = ConvertirXlsxACsv::carpetaCsv($xlsx);
        $csvListos = is_dir($carpeta) && glob("{$carpeta}/*.csv") !== [];

        if ($csvListos && (! file_exists($xlsx) || filemtime($xlsx) <= min(array_map('filemtime', glob("{$carpeta}/*.csv"))))) {
            $this->command->info("📄 Leyendo CSV de {$carpeta}");

            return $carpeta;
        }

        if (! file_exists($xlsx)) {
            $this->command->error("No se encontró {$xlsx} ni sus CSV en {$carpeta}");

            return null;
        }

        $this->command->info('🔄 Convirtiendo el xlsx a CSV (solo esta vez)...');
        $this->command->call('datos:xlsx-a-csv', ['--archivo' => $this->xlsxPath]);

        return $carpeta;
    }

    // ---------------------------------------------------------------
    // Helpers de lectura/tipos
    // ---------------------------------------------------------------

    /** Itera las filas de datos de un CSV (sin encabezado) como arrays por índice de columna (0-based). */
    protected function filas(string $csv): \Generator
    {
        $archivo = fopen($csv, 'r');
        fgetcsv($archivo, escape: ''); // encabezado
        while (($values = fgetcsv($archivo, escape: '')) !== false) {
            if (collect($values)->filter(fn ($v) => $v !== null && $v !== '')->isEmpty()) {
                continue; // fila vacía
            }
            yield $values;
        }
        fclose($archivo);
    }

    protected function n($valor)
    {
        if ($valor === null) {
            return null;
        }
        if (is_string($valor)) {
            $v = trim($valor);
            if ($v === '' || strtoupper($v) === 'NULL' || $v === '#N/A') {
                return null;
            }

            return $v;
        }

        return $valor;
    }

    protected function b($valor, bool $default = false): bool
    {
        $valor = $this->n($valor);
        if ($valor === null) {
            return $default;
        }
        if (is_bool($valor)) {
            return $valor;
        }
        $v = strtolower(trim((string) $valor));

        return in_array($v, ['true', 'verdadero', '1', 'si', 'sí'], true);
    }

    protected function i($valor): ?int
    {
        $valor = $this->n($valor);

        return $valor === null ? null : (int) $valor;
    }

    /** Convierte celdas de fecha (Excel/openpyxl DateTime o string) a 'Y-m-d H:i:s'. */
    protected function fecha($valor): ?string
    {
        $valor = $this->n($valor);
        if ($valor === null) {
            return null;
        }
        if (is_numeric($valor)) {
            try {
                return ExcelDate::excelToDateTimeObject($valor)->format('Y-m-d H:i:s');
            } catch (\Throwable $e) {
                return null;
            }
        }
        try {
            return Carbon::parse($valor)->format('Y-m-d H:i:s');
        } catch (\Throwable $e) {
            return null;
        }
    }

    // ---------------------------------------------------------------
    // Importadores por tabla (orden = dependencias)
    // ---------------------------------------------------------------

    protected function importEmpresas(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,ruc,razon_social,abreviatura,es_matriz,created_at,updated_at,deleted_at,estado,creado_por,actualizado_por,eliminado_por,Columna1
            $filas[] = [
                'id' => $this->i($r[0]),
                'ruc' => (string) $this->n($r[1]),
                'razon_social' => $this->n($r[2]),
                'abreviatura' => $this->n($r[3]),
                'es_matriz' => $this->b($r[4]),
                'created_at' => $this->fecha($r[5]) ?? now(),
                'updated_at' => $this->fecha($r[6]) ?? now(),
                'estado' => $this->b($r[8], true),
                'creado_por' => $this->i($r[9]),
                'actualizado_por' => $this->i($r[10]),
            ];
            $this->idsValidos['empresas'][] = $this->i($r[0]);
        }
        DB::table('empresas')->insert($filas);
    }

    protected function importSedes(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,nombre,localidad,pais,created_at,updated_at,deleted_at,estado,creado_por,actualizado_por,eliminado_por
            $filas[] = [
                'id' => $this->i($r[0]),
                'nombre' => $this->n($r[1]),
                'localidad' => $this->n($r[2]),
                'pais' => $this->n($r[3]),
                'created_at' => $this->fecha($r[4]) ?? now(),
                'updated_at' => $this->fecha($r[5]) ?? now(),
                'estado' => $this->b($r[7], true),
            ];
            $this->idsValidos['sedes'][] = $this->i($r[0]);
        }
        DB::table('sedes')->insert($filas);
    }

    protected function importEmpresaSede(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $empresaId = $this->i($r[1]);
            $sedeId = $this->i($r[2]);
            if (! in_array($empresaId, $this->idsValidos['empresas'] ?? [], true)) {
                continue;
            }
            if (! in_array($sedeId, $this->idsValidos['sedes'] ?? [], true)) {
                continue;
            }
            $filas[] = [
                'id' => $this->i($r[0]),
                'empresa_id' => $empresaId,
                'sede_id' => $sedeId,
                'created_at' => $this->fecha($r[3]) ?? now(),
                'updated_at' => $this->fecha($r[4]) ?? now(),
                'estado' => $this->b($r[6], true),
            ];
        }
        DB::table('empresa_sede')->insert($filas);
    }

    protected function importCargos(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,nombre,descripcion,estado,creado_por,actualizado_por,eliminado_por,Columna1
            $filas[] = [
                'id' => $this->i($r[0]),
                'nombre' => $this->n($r[1]),
                'descripcion' => $this->n($r[2]),
                'estado' => $this->b($r[3], true),
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $this->idsValidos['cargos'][] = $this->i($r[0]);
        }
        DB::table('cargos')->insert($filas);
    }

    protected function importPersonas(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,tipo_documento,numero_documento,nombres,apellidos,correo,Columna1,empresa_id,sede_id,cargo_id,departamento,ciudad,pais,estado,Columna2
            $empresaId = $this->i($r[6]);
            $sedeId = $this->i($r[7]);
            $cargoId = $this->i($r[8]);
            $numDoc = $this->n($r[2]) !== null ? (string) $this->n($r[2]) : null;

            $filas[] = [
                'id' => $this->i($r[0]),
                'tipo_documento' => $this->n($r[1]),
                'numero_documento' => $numDoc,
                'nombres' => $this->n($r[3]) ?? 'Sin nombre',
                'apellidos' => $this->n($r[4]),
                'correo' => $this->n($r[5]),
                'empresa_id' => in_array($empresaId, $this->idsValidos['empresas'] ?? [], true) ? $empresaId : null,
                'sede_id' => in_array($sedeId, $this->idsValidos['sedes'] ?? [], true) ? $sedeId : null,
                'cargo_id' => in_array($cargoId, $this->idsValidos['cargos'] ?? [], true) ? $cargoId : null,
                'departamento' => $this->n($r[9]),
                'ciudad' => $this->n($r[10]),
                'pais' => $this->n($r[11]),
                'estado' => $this->b($r[12], true),
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $this->idsValidos['personas'][] = $this->i($r[0]);
            if ($numDoc) {
                $this->personaPorDni[$numDoc] = $this->i($r[0]);
            }
        }
        DB::table('personas')->insert($filas);
    }

    protected function importUsers(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        // bcrypt es lento a propósito y la hoja repite la misma clave inicial: se cifra una vez por clave.
        // Son claves temporales: must_change_password obliga a cambiarlas al entrar.
        $hashes = [];
        foreach ($this->filas($sheet) as $r) {
            // id,name,email,password,estado
            $email = $this->n($r[2]);
            $clave = $this->n($r[3]) ?? 'Alpha#3000';
            $filas[] = [
                'id' => $this->i($r[0]),
                'name' => $this->n($r[1]) ?? 'Sin nombre',
                'email' => $email, // puede ser null: la columna es unique()->nullable() en tu migración
                'password' => $hashes[$clave] ??= bcrypt($clave),
                'estado' => $this->b($r[4], true),
                'persona_id' => $this->i($r[5]),
                'must_change_password' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        // email es unique + nullable: si hay duplicados de email en la hoja, quédate con el primero
        $vistos = [];
        $filas = array_values(array_filter($filas, function ($f) use (&$vistos) {
            if ($f['email'] === null) {
                return true;
            }
            if (isset($vistos[$f['email']])) {
                return false;
            }
            $vistos[$f['email']] = true;

            return true;
        }));
        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('users')->insert($chunk);
        }
    }

    protected function importTipoActivos(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $filas[] = [
                'id' => $this->i($r[0]),
                'abreviatura' => $this->n($r[1]),
                'nombre' => $this->n($r[2]),
                'descripcion' => $this->n($r[3]),
                'estado' => $this->b($r[4], true),
                'created_at' => $this->fecha($r[5]) ?? now(),
                'updated_at' => $this->fecha($r[6]) ?? now(),
            ];
            $this->idsValidos['tipo_activos'][] = $this->i($r[0]);
        }
        DB::table('tipo_activos')->insert($filas);
    }

    protected function importFabricantes(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $filas[] = [
                'id' => $this->i($r[0]),
                'nombre' => $this->n($r[1]),
                'estado' => $this->b($r[2], true),
                'created_at' => $this->fecha($r[3]) ?? now(),
                'updated_at' => $this->fecha($r[4]) ?? now(),
            ];
            $this->idsValidos['fabricantes'][] = $this->i($r[0]);
        }
        DB::table('fabricantes')->insert($filas);
    }

    protected function importFabricanteTipoActivo(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $fabId = $this->i($r[1]);
            $tipoId = $this->i($r[2]);
            if (! in_array($fabId, $this->idsValidos['fabricantes'] ?? [], true)) {
                continue;
            }
            if (! in_array($tipoId, $this->idsValidos['tipo_activos'] ?? [], true)) {
                continue;
            }
            $filas[] = [
                'id' => $this->i($r[0]),
                'fabricante_id' => $fabId,
                'tipo_activo_id' => $tipoId,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        DB::table('fabricante_tipo_activo')->insert($filas);
    }

    protected function importModelos(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,tipo_activo_id,fabricante_id,nombre,estado,Columna1
            $tipoId = $this->i($r[1]);
            $fabId = $this->i($r[2]);
            if (! in_array($tipoId, $this->idsValidos['tipo_activos'] ?? [], true)) {
                continue;
            }
            if (! in_array($fabId, $this->idsValidos['fabricantes'] ?? [], true)) {
                continue;
            }
            $filas[] = [
                'id' => $this->i($r[0]),
                'tipo_activo_id' => $tipoId,
                'fabricante_id' => $fabId,
                'nombre' => $this->n($r[3]) ?? 'Sin modelo',
                'cpu' => $this->n($r[4]),
                'ram_gb' => $this->n($r[5]),
                'tipo_disco_duro' => $this->n($r[6]),
                'disco_duro_gb' => $this->n($r[7]),
                'ssd_gb' => $this->n($r[8]),
                'gpu' => $this->n($r[9]),
                'motherboard' => $this->n($r[10]),
                'estado' => $this->b($r[11], true),
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $this->idsValidos['modelos'][] = $this->i($r[0]);
        }
        DB::table('modelos')->insert($filas);
    }

    // protected function importProveedores(?string $sheet): void
    // {
    //     if (! $sheet) return;
    //     $filas = [];
    //     foreach ($this->filas($sheet) as $r) {
    //         $filas[] = [
    //             'id' => $this->i($r[0]),
    //             'razon_social' => $this->n($r[1]) ?? 'Sin razón social',
    //             'ruc' => $this->n($r[2]),
    //             'contacto' => $this->n($r[3]),
    //             'telefono' => $this->n($r[4]),
    //             'correo' => $this->n($r[5]),
    //             'direccion' => $this->n($r[6]),
    //             'estado' => $this->b($r[7], true),
    //             'created_at' => now(),
    //             'updated_at' => now(),
    //         ];
    //         $this->idsValidos['proveedores'][] = $this->i($r[0]);
    //     }
    //     DB::table('proveedores')->insert($filas);
    // }

    /** Mapea los estados de la hoja al enum real de la migración `equipos`. */
    protected function mapEstadoEquipo(?string $valor): string
    {
        $valor = strtoupper((string) $this->n($valor));

        return match ($valor) {
            'EN USO' => 'ASIGNADO',
            'DISPONIBLE', 'ASIGNADO', 'RESERVADO', 'INOPERATIVO', 'MANTENIMIENTO', 'INACTIVO', 'BAJA' => $valor,
            default => 'DISPONIBLE',
        };
    }

    protected function importEquipos(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,etiqueta,estado,tipo_activo_id,fabricante_id,modelo_id,empresa_id,numero_serie,color,ultimo_mantenimiento,notas_condicion
            $tipoId = $this->i($r[3]);
            $fabId = $this->i($r[4]);
            $modeloId = $this->i($r[5]);
            $empresaId = $this->i($r[6]);
            $sedeId = $this->i($r[7]);

            $filas[] = [
                'etiqueta' => $this->n($r[1]) ?? ('EQ-'.$this->i($r[0])),
                'estado' => $this->mapEstadoEquipo($r[2]),
                'tipo_activo_id' => in_array($tipoId, $this->idsValidos['tipo_activos'] ?? [], true) ? $tipoId : null,
                'fabricante_id' => in_array($fabId, $this->idsValidos['fabricantes'] ?? [], true) ? $fabId : null,
                'modelo_id' => in_array($modeloId, $this->idsValidos['modelos'] ?? [], true) ? $modeloId : null,
                'empresa_id' => in_array($empresaId, $this->idsValidos['empresas'] ?? [], true) ? $empresaId : null,
                'sede_id' => in_array($sedeId, $this->idsValidos['sedes'] ?? [], true) ? $sedeId : null,
                'numero_serie' => $this->n($r[8]),
                'color' => $this->n($r[9]),
                'ip' => $this->n($r[10]),
                'mac_wifi' => $this->n($r[11]),
                'mac_ethernet' => $this->n($r[12]),
                'nombre_pc' => $this->n($r[13]),
                'nombre_usuario_pc' => $this->n($r[14]),
                'dominio' => $this->n($r[15]),
                'os_licenciado' => $this->b($r[16], true),
                // $r[17] (antivirus_id) y $r[21] (sistema_operativo_id) ya no se usan:
                // el software del equipo se importa desde la hoja equipo_software
                'vpn' => $this->n($r[18]),
                // Columnas 19 (herramienta) y 20 (código): un solo acceso remoto por fila en la hoja
                'accesos_remotos' => $this->n($r[19]) || $this->n($r[20])
                    ? json_encode([['herramienta' => $this->n($r[19]) ?? 'Otro', 'codigo' => (string) $this->n($r[20])]])
                    : null,
                'ultimo_mantenimiento' => $this->fecha($r[22]),
                'notas_condicion' => $this->n($r[23]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $this->idsValidos['equipos'][] = $this->i($r[0]);
        }
        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('equipos')->insert($chunk);
        }
    }

    protected function importAsignaciones(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        $sinMatch = 0;
        $totalFilas = 0;
        $personasFaltantes = [];

        foreach ($this->filas($sheet) as $r) {
            $totalFilas++;
            // id,equipo_id,persona_id,fecha_asignacion,entregado_por,motivo_asignacion,fecha_devolucion,
            // fecha_devolucion_estimada,recibido_por,motivo_devolucion,observaciones,precio_reposicion,
            // moneda_reposicion,tipo_asignacion (la hoja ya no trae solicitud_infra_id)
            $equipoId = $this->i($r[1]);
            if (! in_array($equipoId, $this->idsValidos['equipos'] ?? [], true)) {
                continue;
            }

            // Extraer el ID de persona de "267 ASIGNACION" → 267
            $personaIdStr = $this->n($r[2]) ?? null;
            $personaId = null;
            $personaOriginal = null;

            if ($personaIdStr !== null) {
                $personaOriginal = $personaIdStr;
                // Extraer solo el número del inicio
                preg_match('/^(\d+)/', (string) $personaIdStr, $matches);
                $personaId = isset($matches[1]) ? (int) $matches[1] : null;
            }

            // Si no se encuentra la persona, permitimos que sea NULL pero guardamos el valor original
            if ($personaId === null || ! in_array($personaId, $this->idsValidos['personas'] ?? [], true)) {
                $sinMatch++;
                $personasFaltantes[] = $personaOriginal ?? 'NULL';
                // En lugar de continuar, establecemos persona_id como NULL
                $personaId = null;
                // Continuamos con la inserción
            }

            $filas[] = [
                'equipo_id' => $equipoId,
                'persona_id' => $personaId, // Puede ser NULL
                'fecha_asignacion' => $this->fecha($r[3]) ?? '1970-01-01 00:00:00',
                'entregado_por' => $this->i($r[4]),
                'motivo_asignacion' => $this->n($r[5]) ?? 'ASIGNACION INICIAL',
                'fecha_devolucion' => $this->fecha($r[6]),
                'fecha_devolucion_estimada' => $this->fecha($r[7]),
                'recibido_por' => $this->i($r[8]),
                'motivo_devolucion' => $this->n($r[9]),
                'observaciones' => trim(($this->n($r[10]) ?? '').' [Importado]'),
                'precio_reposicion' => $this->i($r[11]),
                'moneda_reposicion' => $this->n($r[12]) ?? 'PEN', // la columna no admite NULL; vacía = soles, como en la pantalla
                'tipo_asignacion' => $this->n($r[13]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('asignaciones')->insert($chunk);
        }

        $this->command->warn("{$sinMatch} asignaciones se insertaron sin persona (persona_id = NULL).");
        if (! empty($personasFaltantes)) {
            $this->command->warn('IDs de personas no encontradas: '.implode(', ', array_slice($personasFaltantes, 0, 20)).(count($personasFaltantes) > 20 ? ' ...' : ''));
        }
        $this->command->info('✅ '.count($filas).' asignaciones insertadas.');
    }

    protected function importarSoftware(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        $claves = [];
        foreach ($this->filas($sheet) as $r) {
            // id,tipo,nombre,nombre_mostrar,version,fabricante,arquitectura,descripcion,requiere_licencia,estado
            $version = trim((string) ($this->n($r[4]) ?? ''));
            // Los antivirus son aplicaciones marcadas (ya no existe el tipo "antivirus")
            $tipoHoja = $this->tipoSoftware($r[1], $this->i($r[0]));
            $esAntivirus = $tipoHoja === 'antivirus';
            $fila = [
                'id' => $this->i($r[0]),
                'tipo' => $esAntivirus ? 'aplicacion' : $tipoHoja,
                'es_antivirus' => $esAntivirus,
                'nombre' => $this->n($r[2]),
                // Siempre nombre + versión (la columna nombre_mostrar de la hoja ya no se usa)
                'nombre_mostrar' => Software::nombreParaMostrar($this->n($r[2]), in_array(strtoupper($version), ['N/A', 'NA', '-'], true) ? '' : $version),
                // La columna no admite NULL: "sin versión" se guarda como '' (N/A también)
                'version' => in_array(strtoupper($version), ['N/A', 'NA', '-'], true) ? '' : $version,
                'fabricante' => $this->n($r[5]),
                'arquitectura' => $this->n($r[6]),
                'descripcion' => $this->n($r[7]),
                'requiere_licencia' => $this->b($r[8]),
                'estado' => $this->b($r[9], true),
                'created_at' => now(),
                'updated_at' => now(),
            ];

            // Índice único (tipo, nombre, version, arquitectura) con NULLS NOT DISTINCT:
            // se valida aquí para dar un mensaje claro en vez de un error SQL a mitad de la carga
            $clave = implode('|', [$fila['tipo'], $fila['nombre'], $fila['version'], $fila['arquitectura'] ?? '∅']);
            if (isset($claves[$clave])) {
                throw new \RuntimeException(sprintf(
                    'Hoja software: las filas con id %d y %d tienen el mismo tipo, nombre, versión y arquitectura (%s). '
                    .'Corrige la columna "nombre" (ej. CentOS, Fedora) o la versión en el Excel.',
                    $claves[$clave], $fila['id'], $clave
                ));
            }
            $claves[$clave] = $fila['id'];
            $filas[] = $fila;
        }
        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('software')->insert($chunk);
        }
        $this->command->info('✅ '.count($filas).' softwares insertados.');
    }

    /**
     * Tipo de software de la hoja, sin importar tildes, mayúsculas ni espacios: "Aplicación",
     * "aplicacion", "Sistema Operativo"… Los antivirus se devuelven aparte (son aplicaciones marcadas).
     */
    protected function tipoSoftware($valor, ?int $id): string
    {
        $clave = str((string) $this->n($valor))->ascii()->lower()->replaceMatches('/[^a-z]+/', '_')->trim('_')->toString();

        return match ($clave) {
            'aplicacion', 'aplicaciones', 'app' => TipoSoftware::Aplicacion->value,
            'sistema_operativo', 'sistemas_operativos', 'so' => TipoSoftware::SistemaOperativo->value,
            'antivirus' => 'antivirus',
            default => throw new \RuntimeException(
                "Hoja software, fila con id {$id}: el tipo \"{$valor}\" no existe. Usa sistema_operativo, aplicacion o antivirus."
            ),
        };
    }

    protected function importarEquipoSoftware(?string $sheet): void
    {
        if (! $sheet) {
            return;
        }
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,equipo_id,software_id,created_at,updated_at,deleted_at,creado_por,actualizado_por,eliminado_por,fecha_instalacion,fecha_caducidad,version
            // El id no lo referencia nadie: la base lo genera (la hoja puede traerlo vacío)
            $filas[] = [
                'equipo_id' => $this->i($r[1]),
                'software_id' => $this->i($r[2]),
                'licencia_id' => $this->i($r[3]),
                'fecha_instalacion' => $this->fecha($r[4]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('equipo_software')->insert($chunk);
        }
        $this->command->info('✅ '.count($filas).' equipo_software insertados.');
    }
}
