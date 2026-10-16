<?php

namespace App\Services\Reportes;

use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

/** Hoja de Excel con el formato de los reportes: encabezado resaltado, filtros y columnas ajustadas. */
trait TablaExcel
{
    /**
     * @param  list<string>  $encabezados
     * @param  list<list<mixed>>  $filas
     */
    private function tabla(Worksheet $hoja, string $titulo, array $encabezados, array $filas): void
    {
        $hoja->setTitle($titulo);
        $hoja->fromArray([$encabezados, ...$filas]);

        $ultima = $hoja->getHighestColumn();
        $hoja->getStyle("A1:{$ultima}1")->getFont()->setBold(true)->getColor()->setRGB('FFFFFF');
        $hoja->getStyle("A1:{$ultima}1")->getFill()->setFillType(Fill::FILL_SOLID)->getStartColor()->setRGB('0B3A5B');
        $hoja->setAutoFilter("A1:{$ultima}".max(1, count($filas) + 1));
        $hoja->freezePane('A2');

        // range('A', 'Z') no llega a AA, AB…: se recorre por índice
        for ($columna = 1, $total = Coordinate::columnIndexFromString($ultima); $columna <= $total; $columna++) {
            $hoja->getColumnDimension(Coordinate::stringFromColumnIndex($columna))->setAutoSize(true);
        }
    }
}
