<?php

namespace App\Services\Vacaciones;

use App\Models\FirmaUsuario;
use App\Models\User;
use App\Models\Vacacion;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Worksheet\Drawing;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

/**
 * Pega la firma de quien aprueba (su firma de "Firmas de usuarios") en el formato de vacaciones
 * del colaborador, sin que tenga que descargarlo. La firma va encima de la celda del jefe
 * ("Jefe inmediato", "V°B°", "Aprobado por"…); si el formato no la tiene, al final de la hoja
 * con el nombre y la fecha.
 */
class FirmaFormatoVacaciones
{
    /** Textos que marcan dónde firma el jefe en el formato */
    private const PATRON_CELDA_JEFE = '/jefe|v\s*[°º.]?\s*b\s*[°º.]?|visto\s+bueno|aprobado\s+por|autorizado\s+por|aprobaci[oó]n|empleador/iu';

    /** Alto de la firma en el Excel, en píxeles */
    private const ALTO_FIRMA = 60;

    /**
     * Devuelve la ruta (disco Vacacion::DISCO) del formato firmado.
     */
    public function firmar(Vacacion $vacacion, User $firmante): string
    {
        $firma = FirmaUsuario::activas()->where('user_id', $firmante->id)->latest('id')->first();
        $imagen = $firma?->ruta_imagen ? Storage::disk('uploads')->path($firma->ruta_imagen) : null;

        if (! $imagen || ! is_file($imagen)) {
            throw ValidationException::withMessages([
                'firma' => 'No tienes una firma registrada en "Firmas de usuarios". Regístrala o sube el formato firmado.',
            ]);
        }

        $disco = Storage::disk(Vacacion::DISCO);
        $libro = IOFactory::load($disco->path($vacacion->formato_ruta));
        $hoja = $libro->getActiveSheet();

        $celda = $this->celdaDeFirma($hoja, $firmante);

        $dibujo = new Drawing;
        $dibujo->setName('Firma');
        $dibujo->setDescription("Firma de {$firmante->name}");
        $dibujo->setPath($imagen);
        $dibujo->setHeight(self::ALTO_FIRMA);
        $dibujo->setCoordinates($celda);
        $dibujo->setWorksheet($hoja);

        $ruta = "vacaciones/{$vacacion->id}/firmado_".now()->format('YmdHis').'.xlsx';
        (new Xlsx($libro))->save($disco->path($this->asegurarCarpeta($ruta)));

        return $ruta;
    }

    /**
     * La celda encima del texto del jefe; si no hay, dos filas después de lo escrito,
     * con el nombre y la fecha debajo de la firma.
     */
    private function celdaDeFirma(Worksheet $hoja, User $firmante): string
    {
        foreach ($hoja->getRowIterator() as $fila) {
            foreach ($fila->getCellIterator() as $celda) {
                $valor = $celda->getValue();

                if (is_string($valor) && preg_match(self::PATRON_CELDA_JEFE, $valor)) {
                    $numeroFila = max(1, $celda->getRow() - 3);

                    return $celda->getColumn().$numeroFila;
                }
            }
        }

        $filaFirma = $hoja->getHighestDataRow() + 2;
        $hoja->setCellValue('B'.($filaFirma + 4), "Firmado por {$firmante->name} el ".now()->timezone('America/Lima')->format('d/m/Y H:i'));

        return 'B'.$filaFirma;
    }

    private function asegurarCarpeta(string $ruta): string
    {
        Storage::disk(Vacacion::DISCO)->makeDirectory(dirname($ruta));

        return $ruta;
    }
}
