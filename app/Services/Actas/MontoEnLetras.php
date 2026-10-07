<?php

namespace App\Services\Actas;

/**
 * Monto en letras para los formatos legales: 1250.5 → "MIL DOSCIENTOS CINCUENTA CON 50/100".
 */
class MontoEnLetras
{
    private const UNIDADES = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE', 'DIEZ',
        'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISÉIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE', 'VEINTE',
        'VEINTIUNO', 'VEINTIDÓS', 'VEINTITRÉS', 'VEINTICUATRO', 'VEINTICINCO', 'VEINTISÉIS', 'VEINTISIETE', 'VEINTIOCHO', 'VEINTINUEVE'];

    private const DECENAS = ['', '', '', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];

    private const CENTENAS = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS',
        'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

    public static function convertir(float|string $monto): string
    {
        $centavos = (int) round(((float) $monto) * 100);
        $entero = intdiv($centavos, 100);
        $decimales = str_pad((string) ($centavos % 100), 2, '0', STR_PAD_LEFT);

        return trim(($entero === 0 ? 'CERO' : self::numero($entero))." CON {$decimales}/100");
    }

    private static function numero(int $n): string
    {
        if ($n >= 1_000_000) {
            $millones = intdiv($n, 1_000_000);
            $resto = $n % 1_000_000;
            $texto = $millones === 1 ? 'UN MILLÓN' : self::numero($millones).' MILLONES';

            return trim($texto.' '.($resto ? self::numero($resto) : ''));
        }

        if ($n >= 1000) {
            $miles = intdiv($n, 1000);
            $resto = $n % 1000;
            $texto = $miles === 1 ? 'MIL' : self::apocopar(self::numero($miles)).' MIL';

            return trim($texto.' '.($resto ? self::numero($resto) : ''));
        }

        if ($n >= 100) {
            if ($n === 100) {
                return 'CIEN';
            }

            return trim(self::CENTENAS[intdiv($n, 100)].' '.($n % 100 ? self::numero($n % 100) : ''));
        }

        if ($n < 30) {
            return self::UNIDADES[$n];
        }

        $unidad = $n % 10;

        return self::DECENAS[intdiv($n, 10)].($unidad ? ' Y '.self::UNIDADES[$unidad] : '');
    }

    /** "VEINTIUNO MIL" → "VEINTIÚN MIL", "UNO" → "UN" delante de mil. */
    private static function apocopar(string $texto): string
    {
        return preg_replace(['/VEINTIUNO$/', '/UNO$/'], ['VEINTIÚN', 'UN'], $texto);
    }
}
