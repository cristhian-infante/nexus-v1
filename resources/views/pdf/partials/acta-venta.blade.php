{{-- ============================================================ --}}
{{--  ACTA DE VENTA · Formato OSFC-TI-FT-06 v03                   --}}
{{--  Usa las variables que prepara pdf/acta.blade.php            --}}
{{-- ============================================================ --}}
@php
    $formatoVenta = ['codigo' => 'OSFC-TI-FT-06', 'version' => '03', 'aprobacion' => '12.05.2026'];

    $precioVenta = (float) $acta->precio_venta;
    $precioTexto = 'S/ ' . number_format($precioVenta, 2) . ' (' . \App\Services\Actas\MontoEnLetras::convertir($precioVenta) . ' SOLES)';

    $dniComprador     = $per['numero_documento'] ?? '________';
    $empresaComprador = $snap['empresa']['razon_social'] ?? '________';
    $rucEmpresa       = $snap['empresa']['ruc'] ?? '________';
    $cargoComprador   = $per['cargo'] ?? '________';
    $ciudadVenta      = $sed['localidad'] ?? $sed['nombre'] ?? 'Paita';

    $capacidad = implode(' / ', array_filter([
        !empty($eq['ssd_gb'])        ? $eq['ssd_gb'] . ' GB SSD'        : null,
        !empty($eq['disco_duro_gb']) ? $eq['disco_duro_gb'] . ' GB HDD' : null,
    ]));

    $filasVenta = [
        'DESCRIPCIÓN:'       => $eq['tipo'] ?? '',
        'MARCA:'             => $eq['fabricante'] ?? '',
        'MODELO:'            => $eq['modelo'] ?? '',
        'SERIE:'             => $eq['numero_serie'] ?? '',
        'CAPACIDAD:'         => $capacidad,
        'ESTADO:'            => 'USADO',
        'NÚMERO:'            => '',
        'IMEI TELÉFONO:'     => '',
        'PROCESADOR:'        => $eq['cpu'] ?? '',
        'MEMORIA RAM Y HDD:' => $memoria,
        'SISTEMA OPERATIVO:' => $eq['sistema_operativo'] ?? '',
        'ACCESORIOS:'        => '',
    ];

    $cronograma = collect($acta->cronograma_venta ?? []);
    $periodoTexto = fn (string $periodo) => ucfirst(\Carbon\Carbon::createFromFormat('Y-m-d', $periodo . '-01')->locale('es')->translatedFormat('F Y'));
    $fechaLarga = $fecha->copy()->locale('es')->translatedFormat('d \d\e F \d\e Y');
@endphp

<table class="encabezado">
    <tr>
        <td class="logo" rowspan="3">
            @if($logo)
                <img src="{{ $logo }}" alt="Oceano Corp">
            @else
                <strong>OCEANO CORP</strong>
            @endif
        </td>
        <td class="titulo" rowspan="3">FORMATO DE VENTA DE EQUIPO TECNOLÓGICO</td>
        <td class="meta"><strong>Código:</strong> {{ $formatoVenta['codigo'] }}</td>
    </tr>
    <tr>
        <td class="meta"><strong>Versión:</strong> {{ $formatoVenta['version'] }}</td>
    </tr>
    <tr>
        <td class="meta"><strong>Fecha de Aprobación:</strong> {{ $formatoVenta['aprobacion'] }}</td>
    </tr>
</table>

<div class="fecha">Fecha: {{ $dia }} / {{ $mes }} / {{ $anio }}</div>

<div class="titulo-constancia">FORMATO DE VENTA DE EQUIPO TECNOLÓGICO</div>

<div class="parrafo">
    Mediante el presente documento se deja constancia que el colaborador <strong>{{ $nombreReceptor }}</strong>
    identificado con DNI: <strong>{{ $dniComprador }}</strong> de la empresa <strong>{{ $empresaComprador }}</strong>
    desea adquirir el equipo tecnológico descrito en la tabla 1, el precio pactado para la venta es de
    <strong>{{ $precioTexto }}</strong>. Así mismo el cual será descontado en planilla de acuerdo a la autorización de descuento.
</div>

<div style="font-weight: bold; font-size: 10pt; margin-bottom: 4px;">TABLA 1: DATOS DEL EQUIPO</div>
<table class="tabla" style="width: 75%; margin: 0 auto 12px auto;">
    <thead>
        <tr><th colspan="2">Datos del Equipo</th></tr>
    </thead>
    <tbody>
        @foreach($filasVenta as $label => $valor)
            <tr>
                <td class="label">{{ $label }}</td>
                <td>{!! $valor !== '' ? e($valor) : '&nbsp;' !!}</td>
            </tr>
        @endforeach
    </tbody>
</table>

@if($acta->observaciones_admin)
    <div class="parrafo" style="font-size: 9.5pt;"><strong>Observaciones:</strong> {{ $acta->observaciones_admin }}</div>
@endif

{{-- Firma del comprador y V°B° de TI --}}
<table class="firmas" style="margin-top: 14mm;">
    <tbody>
        <tr>
            <td class="firma-col">
                <table class="bloque-firma">
                    <tbody>
                        <tr>
                            <td class="firma-imagen">
                                @if($imgReceptor)<img src="{{ $imgReceptor }}" alt="Firma">@endif
                            </td>
                        </tr>
                        <tr>
                            <td class="firma-pie" style="text-align: left;">
                                NOMBRE: {{ $nombreReceptor }}<br>
                                DNI: {{ $dniComprador }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
            <td class="firma-sep"></td>
            <td class="firma-col">
                <table class="bloque-firma">
                    <tbody>
                        <tr>
                            <td class="firma-imagen">
                                @if($imgEntregador)<img src="{{ $imgEntregador }}" alt="Firma">@endif
                            </td>
                        </tr>
                        <tr>
                            <td class="firma-pie">
                                <strong>V°B° TI</strong>
                                {{ $nombreEntregador }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
    </tbody>
</table>

{{-- ============================================================ --}}
{{--  AUTORIZACIÓN DE DESCUENTO                                    --}}
{{-- ============================================================ --}}
<div class="pagina-2">

    <div class="titulo-constancia">AUTORIZACIÓN DE DESCUENTO</div>

    <div class="parrafo">
        Yo <strong>{{ $nombreReceptor }}</strong>, identificado con DNI N° <strong>{{ $dniComprador }}</strong>, trabajador de la
        empresa <strong>{{ $empresaComprador }}</strong> con RUC <strong>{{ $rucEmpresa }}</strong>, y con el cargo de
        <strong>{{ $cargoComprador }}</strong>, acepto y autorizo a mi empleador se me descuente el monto de
        <strong>{{ $precioTexto }}</strong> de acuerdo a cronograma;
    </div>

    <table class="tabla" style="width: 70%; margin: 4px auto 14px auto;">
        <thead>
            <tr>
                <th style="width: 15%;">Item</th>
                <th>Periodo</th>
                <th style="width: 30%;">Monto</th>
            </tr>
        </thead>
        <tbody>
            @foreach($cronograma as $cuota)
                <tr>
                    <td style="text-align: center;">{{ $cuota['item'] }}</td>
                    <td>{{ $periodoTexto($cuota['periodo']) }}</td>
                    <td style="text-align: right;">S/ {{ number_format((float) $cuota['monto'], 2) }}</td>
                </tr>
            @endforeach
            <tr>
                <td colspan="2" style="text-align: right; font-weight: bold;">Total</td>
                <td style="text-align: right; font-weight: bold;">S/ {{ number_format((float) $cronograma->sum('monto'), 2) }}</td>
            </tr>
        </tbody>
    </table>

    <div class="parrafo">
        Autorizo de manera expresa a mi empleador a descontar el íntegro del pago a razón de compra, de cualquier concepto
        que me corresponda percibir, ya sea de mi liquidación de beneficios sociales, utilidades, suma graciosa y/o de los
        importes que la empresa mantenga en custodia así como cualquier otro concepto de planilla de haberes liquidación de
        beneficios sociales.
    </div>

    <div class="parrafo">Declaro expresamente mi conformidad con lo establecido en el presente documento.</div>

    <div class="parrafo">
        Declaro además que en la declaración del mismo no ha mediado error, dolo, intimidación o cualquier otro hecho que
        pudiera ser considerado como causal de nulidad, por lo que valido cada uno de los términos que anteceden. En tal
        sentido, dejo constancia que la presente autorización tiene plena validez, no encontrándose afecto a ninguna causa
        de nulidad o anulabilidad.
    </div>

    <div class="parrafo">
        Firmo en señal de conformidad, en la ciudad de {{ $ciudadVenta }}, al {{ $fechaLarga }}.
    </div>

    <div style="margin-top: 16mm; width: 70mm;">
        <div style="height: 20mm; text-align: center;">
            @if($imgReceptor)<img src="{{ $imgReceptor }}" alt="Firma" style="max-height: 20mm; max-width: 100%;">@endif
        </div>
        <div style="border-top: 1px solid #000; padding-top: 3px; font-size: 10pt;">
            {{ $nombreReceptor }}<br>
            DNI N° {{ $dniComprador }}
        </div>
    </div>
</div>
