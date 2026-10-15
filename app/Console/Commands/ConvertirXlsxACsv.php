<?php

namespace App\Console\Commands;

use Database\Seeders\DataFinalSeeder;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use PhpOffice\PhpSpreadsheet\Cell\Cell;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\RichText\RichText;

/**
 * Convierte las hojas que usa DataFinalSeeder en un CSV cada una (storage/app/imports/DATA_FINAL/{hoja}.csv).
 *
 * Abrir el xlsx es lo lento de DataFinalSeeder; leer CSV es casi instantáneo. Los valores se
 * guardan crudos, igual que los lee el seeder: las fechas quedan como número de serie de Excel,
 * los booleanos como "true"/"false" y las fórmulas con el resultado que guardó Excel.
 */
#[Signature('datos:xlsx-a-csv {--archivo=imports/DATA_FINAL.xlsx : Ruta dentro de storage/app}')]
#[Description('Convierte las hojas de DATA_FINAL.xlsx a CSV para que el seeder cargue rápido')]
class ConvertirXlsxACsv extends Command
{
    public function handle(): int
    {
        $origen = storage_path('app/'.$this->option('archivo'));
        if (! file_exists($origen)) {
            $this->error("No se encontró el archivo: {$origen}");

            return self::FAILURE;
        }

        $destino = self::carpetaCsv($origen);
        if (! is_dir($destino)) {
            mkdir($destino, 0775, true);
        }

        $reader = IOFactory::createReaderForFile($origen);
        $reader->setReadDataOnly(true);
        // Solo las hojas que importa el seeder: el xlsx trae otras de trabajo, pesadas y sin uso
        $reader->setLoadSheetsOnly(DataFinalSeeder::HOJAS);
        $libro = $reader->load($origen);

        foreach ($libro->getWorksheetIterator() as $hoja) {
            $archivo = fopen("{$destino}/{$hoja->getTitle()}.csv", 'w');
            if ($archivo === false) {
                $this->error("No se pudo escribir {$destino}/{$hoja->getTitle()}.csv");

                return self::FAILURE;
            }
            // Solo el rango con datos: toArray() recorre también las celdas vacías con formato
            $ultimaColumna = Coordinate::columnIndexFromString($hoja->getHighestDataColumn());
            for ($fila = 1, $ultimaFila = $hoja->getHighestDataRow(); $fila <= $ultimaFila; $fila++) {
                $valores = [];
                for ($columna = 1; $columna <= $ultimaColumna; $columna++) {
                    $valores[] = $this->valor($hoja->getCell([$columna, $fila]));
                }
                fputcsv($archivo, $valores, escape: '');
            }
            fclose($archivo);
            $this->line("  {$hoja->getTitle()}.csv · ".($hoja->getHighestDataRow() - 1).' filas');
        }

        $this->info("Listo: CSV en {$destino}");

        return self::SUCCESS;
    }

    /**
     * Valor crudo de la celda. De las fórmulas se toma el resultado que Excel dejó guardado:
     * recalcularlas es lento y algunas apuntan a tablas de hojas que no se cargan.
     */
    private function valor(Cell $celda): mixed
    {
        $valor = $celda->getDataType() === DataType::TYPE_FORMULA ? $celda->getOldCalculatedValue() : $celda->getValue();

        return match (true) {
            is_bool($valor) => $valor ? 'true' : 'false',
            $valor instanceof RichText => $valor->getPlainText(),
            default => $valor,
        };
    }

    /** storage/app/imports/DATA_FINAL.xlsx → storage/app/imports/DATA_FINAL */
    public static function carpetaCsv(string $xlsx): string
    {
        return dirname($xlsx).'/'.pathinfo($xlsx, PATHINFO_FILENAME);
    }
}
