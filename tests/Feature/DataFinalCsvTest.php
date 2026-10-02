<?php

use Database\Seeders\DataFinalSeeder;
use Illuminate\Support\Facades\File;
use PhpOffice\PhpSpreadsheet\Shared\Date as ExcelDate;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

beforeEach(function () {
    $this->carpeta = storage_path('app/testing-datafinal');
    File::ensureDirectoryExists($this->carpeta);
});

afterEach(fn () => File::deleteDirectory($this->carpeta));

test('convierte cada hoja del xlsx en un CSV que el seeder lee con los mismos valores', function () {
    $libro = new Spreadsheet;
    $hoja = $libro->getActiveSheet()->setTitle('equipos');
    $hoja->fromArray([
        ['id', 'etiqueta', 'os_licenciado', 'ultimo_mantenimiento', 'notas'],
        [1, 'OSF-LAP-0001', true, ExcelDate::PHPToExcel(new DateTime('2026-03-15')), 'Pantalla, "rayada"'],
        [null, null, null, null, null],
        [2, 'OSF-LAP-0002', false, null, 'NULL'],
    ]);
    // fromArray() salta los false (los compara con null de forma laxa): se escribe la celda a mano
    $hoja->setCellValue('C4', false);
    // Las fórmulas se guardan con el resultado que dejó Excel (no se recalculan)
    $hoja->setCellValue('F1', 'total')->setCellValue('F2', '=20+22');
    $libro->createSheet()->setTitle('sedes')->fromArray([['id', 'nombre'], [7, 'Paita']]);
    (new Xlsx($libro))->save("{$this->carpeta}/DATA_FINAL.xlsx");

    $this->artisan('datos:xlsx-a-csv', ['--archivo' => 'testing-datafinal/DATA_FINAL.xlsx'])->assertSuccessful();

    $csv = "{$this->carpeta}/DATA_FINAL/equipos.csv";
    expect(is_file($csv))->toBeTrue()
        ->and(is_file("{$this->carpeta}/DATA_FINAL/sedes.csv"))->toBeTrue();

    $seeder = new DataFinalSeeder;
    $leer = fn (string $metodo, ...$args) => (fn () => $this->{$metodo}(...$args))->call($seeder);
    $filas = iterator_to_array($leer('filas', $csv), false);

    // La fila vacía se salta; booleanos, fechas, comas, comillas y "NULL" llegan como en el xlsx
    expect($filas)->toHaveCount(2)
        ->and($leer('i', $filas[0][0]))->toBe(1)
        ->and($leer('b', $filas[0][2]))->toBeTrue()
        ->and($leer('b', $filas[1][2], true))->toBeFalse()
        ->and($leer('fecha', $filas[0][3]))->toBe('2026-03-15 00:00:00')
        ->and($leer('n', $filas[0][4]))->toBe('Pantalla, "rayada"')
        ->and($leer('n', $filas[1][4]))->toBeNull()
        ->and($leer('i', $filas[0][5]))->toBe(42);
});

test('el comando avisa si no encuentra el xlsx', function () {
    $this->artisan('datos:xlsx-a-csv', ['--archivo' => 'testing-datafinal/no-existe.xlsx'])->assertFailed();
});

test('el tipo de software de la hoja se reconoce aunque venga con tildes o mayúsculas', function () {
    $tipo = fn ($valor) => (fn () => $this->tipoSoftware($valor, 1))->call(new DataFinalSeeder);

    expect($tipo('aplicación'))->toBe('aplicacion')
        ->and($tipo(' Aplicacion '))->toBe('aplicacion')
        ->and($tipo('Sistema Operativo'))->toBe('sistema_operativo')
        ->and($tipo('ANTIVIRUS'))->toBe('antivirus');

    $tipo('impresora');
})->throws(RuntimeException::class, 'el tipo "impresora" no existe');
