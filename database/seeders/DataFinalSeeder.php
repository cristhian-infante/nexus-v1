<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Shared\Date as ExcelDate;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

/**
 * Requiere: composer require phpoffice/phpspreadsheet
 *
 * Coloca DATA_FINAL.xlsx en storage/app/imports/DATA_FINAL.xlsx
 * (o ajusta $xlsxPath) y corre:
 *   php artisan db:seed --class=Database\\Seeders\\DataFinalSeeder
 *
 * Orden de importación = orden de dependencias de FKs de tus migraciones.
 * Los IDs de las hojas ya coinciden con los que usan tus tablas de equipos,
 * por eso se insertan tal cual (no se dejan autoincrementar).
 */
class DataFinalSeeder extends Seeder
{
    protected string $xlsxPath = 'imports/DATA_FINAL.xlsx';

    /** @var array<string,array> cache de ids válidos por tabla para no violar FKs */
    protected array $idsValidos = [];

    /** @var array<string,int> numero_documento => persona_id, para resolver asignaciones */
    protected array $personaPorDni = [];

  public function run(): void
{
    // --- LIMPIAR TABLAS EXISTENTES (PostgreSQL) ---
    $this->command->info('🧹 Limpiando tablas existentes...');
    
    // Para PostgreSQL, desactivamos las restricciones temporalmente
    DB::statement('SET CONSTRAINTS ALL DEFERRED;');
    
    DB::table('asignaciones')->truncate();
    DB::table('equipos')->truncate();
    //DB::table('proveedores')->truncate();
    DB::table('antivirus')->truncate();
    DB::table('sistemas_operativos')->truncate();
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
    $fullPath = storage_path('app/' . $this->xlsxPath);
    if (! file_exists($fullPath)) {
        $this->command->error("No se encontró el archivo: {$fullPath}");
        return;
    }

    $reader = IOFactory::createReaderForFile($fullPath);
    $reader->setReadDataOnly(true);
    $spreadsheet = $reader->load($fullPath);

    DB::transaction(function () use ($spreadsheet) {
        $this->importEmpresas($spreadsheet->getSheetByName('empresas'));
        $this->importSedes($spreadsheet->getSheetByName('sedes'));
        $this->importEmpresaSede($spreadsheet->getSheetByName('empresa_sede'));
        $this->importCargos($spreadsheet->getSheetByName('cargos'));
        $this->importPersonas($spreadsheet->getSheetByName('personas'));
        $this->importUsers($spreadsheet->getSheetByName('users'));
        $this->importTipoActivos($spreadsheet->getSheetByName('tipo_activos'));
        $this->importFabricantes($spreadsheet->getSheetByName('fabricantes'));
        $this->importFabricanteTipoActivo($spreadsheet->getSheetByName('fabricante_tipo_activo'));
        $this->importModelos($spreadsheet->getSheetByName('modelos'));
        $this->importSistemasOperativos($spreadsheet->getSheetByName('sistemas_operativos'));
        $this->importAntivirus($spreadsheet->getSheetByName('antivirus'));
        // $this->importProveedores($spreadsheet->getSheetByName('proveedores'));
        $this->importEquipos($spreadsheet->getSheetByName('equipos'));
        $this->importAsignaciones($spreadsheet->getSheetByName('asignaciones'));
        $this->importarSoftware($spreadsheet->getSheetByName('software'));
        $this->importarEquipoSoftware($spreadsheet->getSheetByName('equipo_software'));
    });

    $this->command->info('🎉 Importación de DATA_FINAL.xlsx completada.');
}

    // ---------------------------------------------------------------
    // Helpers de lectura/tipos
    // ---------------------------------------------------------------

    /** Itera filas de datos (sin encabezado) como arrays asociativos por índice de columna (0-based). */
    protected function filas(Worksheet $sheet): \Generator
    {
        $highestRow = $sheet->getHighestRow();
        $highestCol = $sheet->getHighestColumn();
        for ($row = 2; $row <= $highestRow; $row++) {
            $values = $sheet->rangeToArray("A{$row}:{$highestCol}{$row}", null, true, false)[0];
            if (collect($values)->filter(fn ($v) => $v !== null && $v !== '')->isEmpty()) {
                continue; // fila vacía
            }
            yield $values;
        }
    }

    protected function n($valor)
    {
        if ($valor === null) return null;
        if (is_string($valor)) {
            $v = trim($valor);
            if ($v === '' || strtoupper($v) === 'NULL' || $v === '#N/A') return null;
            return $v;
        }
        return $valor;
    }

    protected function b($valor, bool $default = false): bool
    {
        $valor = $this->n($valor);
        if ($valor === null) return $default;
        if (is_bool($valor)) return $valor;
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
        if ($valor === null) return null;
        if (is_numeric($valor)) {
            try {
                return ExcelDate::excelToDateTimeObject($valor)->format('Y-m-d H:i:s');
            } catch (\Throwable $e) {
                return null;
            }
        }
        try {
            return \Illuminate\Support\Carbon::parse($valor)->format('Y-m-d H:i:s');
        } catch (\Throwable $e) {
            return null;
        }
    }

    // ---------------------------------------------------------------
    // Importadores por tabla (orden = dependencias)
    // ---------------------------------------------------------------

    protected function importEmpresas(?Worksheet $sheet): void
    {
        if (! $sheet) return;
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

    protected function importSedes(?Worksheet $sheet): void
    {
        if (! $sheet) return;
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

    protected function importEmpresaSede(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $empresaId = $this->i($r[1]);
            $sedeId = $this->i($r[2]);
            if (! in_array($empresaId, $this->idsValidos['empresas'] ?? [], true)) continue;
            if (! in_array($sedeId, $this->idsValidos['sedes'] ?? [], true)) continue;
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

    protected function importCargos(?Worksheet $sheet): void
    {
        if (! $sheet) return;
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

    protected function importPersonas(?Worksheet $sheet): void
    {
        if (! $sheet) return;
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

    protected function importUsers(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,name,email,password,estado
            $email = $this->n($r[2]);
            $filas[] = [
                'id' => $this->i($r[0]),
                'name' => $this->n($r[1]) ?? 'Sin nombre',
                'email' => $email, // puede ser null: la columna es unique()->nullable() en tu migración
                'password' => bcrypt($this->n($r[3]) ?? 'Alpha#3000'),
                'estado' => $this->b($r[4], true),
                'persona_id'=> $this->i($r[5]),
                'must_change_password' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        // email es unique + nullable: si hay duplicados de email en la hoja, quédate con el primero
        $vistos = [];
        $filas = array_values(array_filter($filas, function ($f) use (&$vistos) {
            if ($f['email'] === null) return true;
            if (isset($vistos[$f['email']])) return false;
            $vistos[$f['email']] = true;
            return true;
        }));
        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('users')->insert($chunk);
        }
    }

    protected function importTipoActivos(?Worksheet $sheet): void
    {
        if (! $sheet) return;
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

    protected function importFabricantes(?Worksheet $sheet): void
    {
        if (! $sheet) return;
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

    protected function importFabricanteTipoActivo(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $fabId = $this->i($r[1]);
            $tipoId = $this->i($r[2]);
            if (! in_array($fabId, $this->idsValidos['fabricantes'] ?? [], true)) continue;
            if (! in_array($tipoId, $this->idsValidos['tipo_activos'] ?? [], true)) continue;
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

    protected function importModelos(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,tipo_activo_id,fabricante_id,nombre,estado,Columna1
            $tipoId = $this->i($r[1]);
            $fabId = $this->i($r[2]);
            if (! in_array($tipoId, $this->idsValidos['tipo_activos'] ?? [], true)) continue;
            if (! in_array($fabId, $this->idsValidos['fabricantes'] ?? [], true)) continue;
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

    protected function importSistemasOperativos(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $filas[] = [
                'id' => $this->i($r[0]),
                'nombre_mostrar' => $this->n($r[1]),
                'nombre' => $this->n($r[2]),
                'version' => $this->n($r[3]),
                'descripcion' => $this->n($r[4]),
                'estado' => $this->b($r[5], true),
                'created_at' => $this->fecha($r[6]) ?? now(),
                'updated_at' => $this->fecha($r[7]) ?? now(),
            ];
        }
        DB::table('sistemas_operativos')->insert($filas);
    }

    protected function importAntivirus(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            $filas[] = [
                'id' => $this->i($r[0]),
                'nombre' => $this->n($r[1]),
                'version' => $this->n($r[2]),
                'estado' => $this->b($r[3], true),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        DB::table('antivirus')->insert($filas);
    }

    // protected function importProveedores(?Worksheet $sheet): void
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

    protected function importEquipos(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach ($this->filas($sheet) as $r) {
            // id,etiqueta,estado,tipo_activo_id,fabricante_id,modelo_id,empresa_id,numero_serie,color,ultimo_mantenimiento,notas_condicion
            $tipoId = $this->i($r[3]);
            $fabId = $this->i($r[4]);
            $modeloId = $this->i($r[5]);
            $empresaId = $this->i($r[6]);
            $sedeId = $this->i($r[7]);

            $filas[] = [
                'etiqueta' => $this->n($r[1]) ?? ('EQ-' . $this->i($r[0])),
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
                'antivirus_id' => $this->i($r[17]),
                'vpn' => $this->n($r[18]),
                'tipo_acceso_remoto' => $this->n($r[19]),
                'codigo_acceso_remoto' => $this->n($r[20]),
                'sistema_operativo_id' => $this->i($r[21]),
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

    protected function importAsignaciones(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        $sinMatch = 0;
        $totalFilas = 0;
        $personasFaltantes = [];
        
        foreach ($this->filas($sheet) as $r) {
            $totalFilas++;
            // id,equipo_id,persona_id,fecha_asignacion,entregado_por,motivo_asignacion,
            // fecha_devolucion,recibido_por,motivo_devolucion,observaciones,Columna1(etiqueta),Columna2(dni),Columna3
            $equipoId = $this->i($r[2]);
            if (! in_array($equipoId, $this->idsValidos['equipos'] ?? [], true)) {
                continue;
            }
            
            // Extraer el ID de persona de "267 ASIGNACION" → 267
            $personaIdStr = $this->n($r[3]) ?? null;
            $personaId = null;
            $personaOriginal = null;
            
            if ($personaIdStr !== null) {
                $personaOriginal = $personaIdStr;
                // Extraer solo el número del inicio
                preg_match('/^(\d+)/', (string)$personaIdStr, $matches);
                $personaId = isset($matches[1]) ? (int) $matches[1] : null;
            }
            
            // Si no se encuentra la persona, permitimos que sea NULL pero guardamos el valor original
            if ($personaId === null || !in_array($personaId, $this->idsValidos['personas'] ?? [], true)) {
                $sinMatch++;
                $personasFaltantes[] = $personaOriginal ?? 'NULL';
                // En lugar de continuar, establecemos persona_id como NULL
                $personaId = null;
                // Continuamos con la inserción
            }

            $filas[] = [
                'solicitud_infra_id' => $this->i($r[1]),
                'equipo_id' => $equipoId,
                'persona_id' => $personaId, // Puede ser NULL
                'fecha_asignacion' => $this->fecha($r[4]) ?? '1970-01-01 00:00:00',
                'entregado_por' => $this->i($r[5]),
                'motivo_asignacion' => $this->n($r[6]) ?? 'ASIGNACION INICIAL',
                'fecha_devolucion' => $this->fecha($r[7]),
                'fecha_devolucion_estimada' => $this->fecha($r[8]),
                'recibido_por' => $this->i($r[9]),
                'motivo_devolucion' => $this->n($r[10]),
                'observaciones' => trim(($this->n($r[11]) ?? '') . ' [Importado]'),
                'precio_reposicion' => $this->i($r[12]),
                'moneda_reposicion' => $this->n($r[13]),
                'tipo_asignacion' => $this->n($r[14]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        
        foreach (array_chunk($filas, 200) as $chunk) {
            DB::table('asignaciones')->insert($chunk);
        }
        
        $this->command->warn("{$sinMatch} asignaciones se insertaron sin persona (persona_id = NULL).");
        if (!empty($personasFaltantes)) {
            $this->command->warn("IDs de personas no encontradas: " . implode(', ', array_slice($personasFaltantes, 0, 20)) . (count($personasFaltantes) > 20 ? ' ...' : ''));
        }
        $this->command->info("✅ " . count($filas) . " asignaciones insertadas.");
    }

    protected function importarSoftware(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach($this->filas($sheet) as $r) {
            //id,nombre,version,tipo,fabricante,estado,created_at,updated_at,deleted_at,es_licencia,creado_por,actualizado_por,eliminado_por,Columna1
            $filas[] = [
                'id' => $this->i($r[0]),
                'tipo' => $this->n($r[1]),
                'nombre' => $this->n($r[2]),
                'nombre_mostrar' => $this->n($r[3]),
                'version' => $this->n($r[4]),
                'fabricante' => $this->n($r[5]),
                'arquitectura' => $this->n($r[6]),
                'descripcion' => $this->n($r[7]),
                'requiere_licencia' => $this->n($r[8]),
                'estado' => $this->n($r[9]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        foreach(array_chunk($filas, 200) as $chunk){
            DB::table('software')->insert($chunk);
        }
        $this->command->info("✅ " . count($filas) . " softwares insertados.");
    }

    protected function importarEquipoSoftware(?Worksheet $sheet): void
    {
        if (! $sheet) return;
        $filas = [];
        foreach($this->filas($sheet) as $r) {
            //id,equipo_id,software_id,created_at,updated_at,deleted_at,creado_por,actualizado_por,eliminado_por,fecha_instalacion,fecha_caducidad,version
            $filas[] = [
                'id' => $this->i($r[0]),
                'equipo_id' => $this->i($r[1]),
                'software_id' => $this->i($r[2]),
                'licencia_id' => $this->i($r[3]),
                'fecha_instalacion' => $this->fecha($r[4]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        foreach(array_chunk($filas, 200) as $chunk){
            DB::table('equipo_software')->insert($chunk);
        }
        $this->command->info("✅ " . count($filas) . " equipo_software insertados.");
    }
}