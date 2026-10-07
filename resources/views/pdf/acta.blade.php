<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Acta {{ $acta->codigo_documento }}</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 12mm 15mm 12mm 15mm;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: Helvetica, Arial, 'DejaVu Sans', sans-serif;
            font-size: 9pt;
            color: #000;
            line-height: 1.3;
        }
        table { border-collapse: collapse; }

        @media screen {
            html { background: #e5e7eb; }
            body { max-width: 210mm; margin: 0 auto; padding: 12mm 15mm; background: #fff; }
        }

        /* ========== ENCABEZADO ========== */
        .encabezado { width: 100%; border: 1px solid #000; margin-bottom: 12px; }
        .encabezado td { border: 1px solid #000; padding: 3px 6px; font-size: 8.5pt; vertical-align: middle; }
        .encabezado td.logo { width: 20%; text-align: center; padding: 6px; }
        .encabezado td.logo img { max-width: 100%; max-height: 38px; }
        .encabezado td.titulo { width: 44%; text-align: center; font-weight: bold; font-size: 10pt; }
        .encabezado td.meta { width: 36%; }

        /* ========== PÁGINA 1 ========== */
        .fecha { text-align: right; font-size: 10.5pt; margin-bottom: 4px; }
        .intro { font-size: 10.5pt; text-align: justify; margin-bottom: 10px; line-height: 1.35; }

        .columnas { width: 100%; margin-bottom: 12px; }
        .col-izq, .col-der { width: 49%; vertical-align: top; }
        .col-sep { width: 2%; }

        .tabla { width: 100%; border: 1px solid #000; }
        .tabla th {
            background: #e8e8e8;
            font-size: 9.5pt;
            text-align: center;
            padding: 4px 6px;
            border: 1px solid #000;
        }
        .tabla td { border: 1px solid #000; padding: 3px 6px; font-size: 9pt; vertical-align: middle; }
        .tabla td.label { width: 40%; font-weight: bold; }

        .checklist td.txt { font-weight: bold; }
        .checklist td.x { width: 11%; text-align: center; }

        .observaciones { width: 100%; border: 1px solid #000; margin-bottom: 10px; }
        .observaciones td { padding: 5px 8px; height: 16mm; vertical-align: top; font-size: 10pt; }

        .nota-legal { font-size: 7.5pt; font-weight: bold; text-align: justify; line-height: 1.3; margin-bottom: 14px; }

        /* ========== FIRMAS PÁGINA 1 (ALINEADAS) ========== */
        .firmas {
            width: 100%;
            margin-top: 18mm;
            table-layout: fixed;
        }
        .firmas > tbody > tr > td.firma-col {
            width: 46%;
            vertical-align: top;
        }
        .firmas > tbody > tr > td.firma-sep {
            width: 8%;
        }

        .bloque-firma {
            width: 100%;
            table-layout: fixed;
        }
        .bloque-firma td.firma-imagen {
            height: 20mm;
            vertical-align: bottom;
            text-align: center;
            padding-bottom: 2mm;
        }
        .bloque-firma td.firma-imagen img {
            max-height: 20mm;
            max-width: 100%;
        }
        .bloque-firma td.firma-pie {
            border-top: 1px solid #000;
            text-align: center;
            padding-top: 3px;
            font-size: 10pt;
        }
        .bloque-firma td.firma-pie strong {
            display: block;
        }

        /* ========== PÁGINA 2 ========== */
        .pagina-2 { page-break-before: always; }

        .titulo-constancia {
            text-align: center;
            font-size: 11pt;
            font-weight: bold;
            margin: 18px 0 20px 0;
        }

        .parrafo {
            font-size: 11pt;
            text-align: justify;
            line-height: 1.45;
            margin-bottom: 12px;
        }
        .lista {
            margin: 4px 0 14px 22px;
            font-size: 11pt;
            line-height: 1.6;
        }

        .fh { width: 100%; margin-top: 26px; }
        .fh td.fh-izq { width: 56%; vertical-align: top; }
        .fh td.fh-der { vertical-align: top; padding-top: 4px; }
        .fh .etiqueta { font-size: 11pt; margin-bottom: 26mm; }
        .fh .firma-img { height: 22mm; }
        .fh .firma-img img { max-height: 22mm; max-width: 60mm; }
        .fh .linea-firma {
            border-top: 1px dotted #000;
            width: 62mm;
            padding-top: 3px;
            font-size: 10pt;
        }
        .fh .linea-firma strong { display: block; }

        .huella-caja {
            width: 32mm;
            height: 40mm;
            border: 1px solid #000;
            text-align: center;
            padding: 2mm;
        }
        .huella-caja img { max-width: 26mm; max-height: 35mm; }

        .ciudad-fecha { text-align: right; font-size: 10.5pt; margin-top: 14mm; }
    </style>
</head>
<body>

@php
    /* =========================================================
     |  1. DATOS DEL SNAPSHOT
     * ========================================================= */
    $snap  = $acta->snapshot_datos ?? [];
    $eq    = $snap['equipo']     ?? [];
    $per   = $snap['persona']    ?? [];
    $sed   = $snap['sede']       ?? [];
    $asg   = $snap['asignacion'] ?? [];
    $check = $acta->checklist_configuracion ?? [];

    $fecha    = \Carbon\Carbon::parse($acta->created_at);
    $dia      = $fecha->format('d');
    $mes      = $fecha->format('m');
    $anio     = $fecha->format('Y');
    $mesTexto = ucfirst($fecha->copy()->locale('es')->translatedFormat('F'));

    $nombreReceptor = mb_strtoupper(trim(($per['nombres'] ?? '') . ' ' . ($per['apellidos'] ?? '')));

    $formatoEntrega    = ['codigo' => 'OSFC-TI-FT-04', 'version' => '06', 'aprobacion' => '17.05.2022'];
    $formatoConstancia = ['codigo' => 'OSFC-TI-FT-05', 'version' => '03', 'aprobacion' => '30.03.2022'];

    /* =========================================================
     |  2. HELPER: convertir imagen a base64
     * ========================================================= */
    $imagenBase64 = function (?string $ruta): ?string {
        if (!$ruta || !is_file($ruta)) return null;
        $ext  = strtolower(pathinfo($ruta, PATHINFO_EXTENSION));
        $mime = in_array($ext, ['jpg', 'jpeg']) ? 'image/jpeg' : 'image/png';
        return 'data:' . $mime . ';base64,' . base64_encode(file_get_contents($ruta));
    };

    /* =========================================================
     |  3. RESOLUCIÓN DE RUTAS
     |
     |  Firmas TI      → resources/firmas-ti/{archivo}
     |  Firmas usuario → disco uploads (nexus-uploads/)
     * ========================================================= */
    $resolverFirmaTi = function (?string $ruta) {
    if (!$ruta) return null;

        // 1) Disco 'uploads' (donde se guarda actualmente desde el módulo Firmas)
        $path = \Storage::disk('uploads')->path($ruta);
        if (is_file($path)) return $path;

        // 2) Fallback: carpeta del proyecto (por si quedan archivos viejos)
        $nombre = basename($ruta);
        $candidatas = [
            resource_path('firmas-ti/' . $nombre),
            resource_path($ruta),
        ];
        foreach ($candidatas as $p) {
            if (is_file($p)) return $p;
        }
        return null;
    };

    $resolverFirmaUploads = function (?string $ruta) {
        if (!$ruta) return null;
        $path = \Storage::disk('uploads')->path($ruta);
        return is_file($path) ? $path : null;
    };

    /* =========================================================
     |  4. LOGO
     * ========================================================= */
    $logo = $imagenBase64(
        collect([
            public_path('images/logos/oceanocorp.png'),
            resource_path('images/logos/oceanocorp.png'),
            public_path('public/images/logos/oceanocorp.png'),
            public_path('images/logos/oceanocorp.png'),
        ])->first(fn ($p) => is_file($p))
    );

    /* =========================================================
     |  5. FIRMA DEL ENTREGADOR (usuario TI)
     * ========================================================= */
    $usuarioEntregador = $acta->creador;

    // Cargar la persona vinculada al usuario (para tener nombres + apellidos)
    $personaEntregador = $usuarioEntregador?->persona;

    $firmaEntregador = null;
    if ($usuarioEntregador) {
        $firmaEntregador = \App\Models\FirmaUsuario::where('user_id', $usuarioEntregador->id)
            ->where('activo', true)
            ->first();
    }

    $imgEntregador = $firmaEntregador
        ? $imagenBase64($resolverFirmaTi($firmaEntregador->ruta_imagen))
        : null;

    // Nombre completo: prioriza personas.nombres + personas.apellidos
    $nombreCompletoPersona = $personaEntregador
        ? mb_strtoupper(trim(($personaEntregador->nombres ?? '') . ' ' . ($personaEntregador->apellidos ?? '')))
        : null;

    $nombreEntregador = $nombreCompletoPersona
        ?: ($firmaEntregador?->nombre_mostrar
            ?? mb_strtoupper($usuarioEntregador?->name ?? 'ADMINISTRADOR'));


    /* =========================================================
     |  6. FIRMA DEL RECEPTOR (usuario normal)
     * ========================================================= */
    $firmaReceptor = $acta->firmas->firstWhere('tipo_firma', 'RECEPTOR')
        ?? $acta->firmas->where('firmante_persona_id', $per['id'] ?? 0)->first();

    $imgReceptor = $firmaReceptor
        ? $imagenBase64($resolverFirmaUploads($firmaReceptor->ruta_imagen_firma))
        : null;

    $imgHuella = $firmaReceptor
        ? $imagenBase64($resolverFirmaUploads($firmaReceptor->ruta_imagen_huella))
        : null;

    /* =========================================================
     |  7. DATOS DEL EQUIPO
     * ========================================================= */
    $memoria = implode(' y ', array_filter([
        !empty($eq['ram_gb'])        ? $eq['ram_gb'] . 'GB RAM'        : null,
        !empty($eq['ssd_gb'])        ? $eq['ssd_gb'] . 'GB SSD'        : null,
        !empty($eq['disco_duro_gb']) ? $eq['disco_duro_gb'] . 'GB HDD' : null,
    ]));

    $precio = !empty($asg['precio_reposicion'])
        ? ($asg['moneda_reposicion'] ?? 'USD') . ' ' . number_format((float) $asg['precio_reposicion'], 2)
        : '';

    $motivos = [
        'ASIGNACION_DIRECTA' => 'Asignación directa',
        'CAMBIO_EQUIPO'      => 'Cambio de equipo',
        'PRESTAMO_TEMPORAL'  => 'Préstamo temporal',
    ];
    $motivoRaw = $asg['motivo_asignacion'] ?? '';
    $motivo = $motivos[$motivoRaw]
        ?? ($motivoRaw !== '' ? ucfirst(strtolower(str_replace('_', ' ', $motivoRaw))) : '');

    $filasEquipo = [
        'Descripción:'                     => $eq['tipo'] ?? '',
        'Marca:'                           => $eq['fabricante'] ?? '',
        'Modelo:'                          => $eq['modelo'] ?? '',
        'Serie:'                           => $eq['numero_serie'] ?? '',
        'Capacidad:'                       => '',
        'Estado:'                          => $eq['estado'] ?? 'USADO',
        'Número:'                          => '',
        'IMEI SIM CARD:'                   => '',
        'IMEI teléfono:'                   => '',
        'Procesador:'                      => $eq['cpu'] ?? '',
        'Memoria RAM Y HDD:'               => $memoria,
        'Sistema operativo:'               => $eq['sistema_operativo'] ?? '',
        'Contraseña:'                      => '',
        'Accesorios:'                      => 'Cargador',
        'Precio de reposición del equipo:' => $precio,
        'Motivo:'                          => $motivo,
    ];

    /* =========================================================
     |  8. CHECKLIST
     * ========================================================= */
    $checklist = [
        ['Creación de usuario Administrador', true],
        ['Creación de usuario Estándar', true],
        ['Configuración de VPN', !empty($check['vpn'])],
        ['Activación del Office', !empty($check['office'])],
        ['Activación de Windows', true],
        ['Configuración del SIGA y crear carpeta de "sigga_files"', !empty($check['siga'])],
        ['Activación de Antivirus', !empty($check['antivirus'])],
        ['Configuración de firmas en Outlook', true],
        ['Papel tapiz según empresa', true],
        ['Bloqueo de pantalla por 5 min de Inactividad', true],
        ['Bloqueo de USB', true],
        ['Comprobación de inicio de sesión de correo con MFA', true],
        ['Configuración del OneDrive, activado la copia de seguridad', true],
        ['Directiva de contraseña de Windows', true],
        ['Inducción de la Política de TI', true],
        ['Configuración de impresoras con ID', true],
        ['Configuración del WIFI, agregando la MAC ADDRESS', true],
    ];

    /* =========================================================
     |  9. DEVOLUCIÓN: mismo formato estándar (OSFC-TI-FT-04).
     |     Cambian el título, el texto, el motivo y quién entrega y recibe.
     * ========================================================= */
    $esDevolucion = $acta->tipo_documento === \App\Models\Acta::TIPO_DEVOLUCION;

    if ($esDevolucion) {
        $motivosDevolucion = [
            'AVERIA'        => 'Avería',
            'CESE'          => 'Finalización de contrato',
            'ACTUALIZACION' => 'Actualización / Reemplazo',
            'PRESTAMO'      => 'Fin de préstamo',
            'OTRO'          => 'Otro',
        ];
        $motivoDevolucion = $motivosDevolucion[$acta->motivo_devolucion ?? '']
            ?? ($acta->motivo_devolucion ? ucfirst(mb_strtolower(str_replace('_', ' ', $acta->motivo_devolucion))) : '');
        $causa = \App\Models\Acta::CAUSAS_AVERIA[$acta->causa_averia ?? ''] ?? null;
        $filasEquipo['Motivo:'] = $causa ? "{$motivoDevolucion} – " . mb_strtolower($causa) : $motivoDevolucion;

        // Misma fila del formato: en la devolución va el precio de reparación (solo si pagó el usuario)
        $filasEquipo = collect($filasEquipo)->mapWithKeys(fn ($valor, $label) => $label === 'Precio de reposición del equipo:'
            ? ['Precio de reparación del equipo:' => $acta->costo_reparacion !== null
                ? ($acta->moneda_reparacion ?? 'PEN') . ' ' . number_format((float) $acta->costo_reparacion, 2)
                : '']
            : [$label => $valor])->all();
    }

    // En la devolución entrega el colaborador y recibe TI
    $firmaIzquierda  = $esDevolucion
        ? ['titulo' => 'Entregado por:', 'nombre' => $nombreReceptor, 'imagen' => $imgReceptor]
        : ['titulo' => 'Entregado por:', 'nombre' => $nombreEntregador, 'imagen' => $imgEntregador];
    $firmaDerecha    = $esDevolucion
        ? ['titulo' => 'Recibido por:', 'nombre' => $nombreEntregador, 'imagen' => $imgEntregador]
        : ['titulo' => 'Recibido por:', 'nombre' => $nombreReceptor, 'imagen' => $imgReceptor];
@endphp

{{-- Venta: formato OSFC-TI-FT-06 (usa las mismas firmas y datos del snapshot) --}}
@if($acta->esVenta())
    @include('pdf.partials.acta-venta')
@else

{{-- ============================================================ --}}
{{--  PÁGINA 1                                                    --}}
{{-- ============================================================ --}}

<table class="encabezado">
    <tr>
        <td class="logo" rowspan="3">
            @if($logo)
                <img src="{{ $logo }}" alt="Oceano Corp">
            @else
                <strong>OCEANO CORP</strong>
            @endif
        </td>
        <td class="titulo" rowspan="3">FORMATO DE ESPECIFICACIONES DE {{ $esDevolucion ? 'DEVOLUCIÓN' : 'ENTREGA' }} DE EQUIPO INFORMÁTICO</td>
        <td class="meta"><strong>Código:</strong> {{ $formatoEntrega['codigo'] }}</td>
    </tr>
    <tr>
        <td class="meta"><strong>Versión:</strong> {{ $formatoEntrega['version'] }}</td>
    </tr>
    <tr>
        <td class="meta"><strong>Fecha de Aprobación:</strong> {{ $formatoEntrega['aprobacion'] }}</td>
    </tr>
</table>

<div class="fecha">Fecha: {{ $dia }} / {{ $mes }} / {{ $anio }}</div>

<div class="intro">
    @if($esDevolucion)
        El presente documento, hace constatar que se ha hecho la devolución de un equipo informático al área de TI, el cual se detalla a continuación:
    @else
        El presente documento, hace constatar que se ha hecho entrega de un equipo informático y se ha realizado las configuraciones iniciales, el cual se detalla a continuación:
    @endif
</div>

<table class="columnas">
    <tr>
        <td class="col-izq">
            <table class="tabla">
                <thead>
                    <tr><th colspan="2">Datos del Equipo</th></tr>
                </thead>
                <tbody>
                    @foreach($filasEquipo as $label => $valor)
                        <tr>
                            <td class="label">{{ $label }}</td>
                            <td>{!! $valor !== '' ? e($valor) : '&nbsp;' !!}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </td>

        <td class="col-sep"></td>

        <td class="col-der">
            <table class="tabla checklist">
                <thead>
                    <tr><th colspan="2">Check list de configuraciones iniciales del equipo</th></tr>
                </thead>
                <tbody>
                    @foreach($checklist as [$texto, $activo])
                        <tr>
                            <td class="txt">{{ $loop->iteration }}. {{ $texto }}</td>
                            <td class="x">{!! $activo ? 'x' : '&nbsp;' !!}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </td>
    </tr>
</table>

{{-- Observaciones --}}
<table class="observaciones">
    <tr>
        <td>
            <div style="margin-bottom: 4px;">
                <strong>Observaciones del administrador:</strong>
                {{ $acta->observaciones_admin ?: 'Sin observaciones.' }}
            </div>
            @if($acta->observaciones_usuario)
                <div style="border-top: 1px dashed #999; padding-top: 4px; margin-top: 4px;">
                    <strong>Observaciones del usuario:</strong>
                    {{ $acta->observaciones_usuario }}
                </div>
            @endif
        </td>
    </tr>
</table>

{{-- Nota legal --}}
<div class="nota-legal">
    Nota: (*) "Se hace del conocimiento del usuario que recibe el equipo informático que, si ocurre la pérdida o daño del mismo, el costo del equipo será descontado al trabajador. En caso de terceros será descontado en los pagos de la empresa a la cual pertenece. En caso de desvinculación de la empresa el usuario deberá devolver el equipo y accesorios del equipo en las siguiente 24 horas, caso contrario se descontará de su liquidación de beneficios sociales. Este corresponde al costo de REPOSICIÓN. El usuario al firmar el presente documento acepta responsablemente lo indicado."
</div>

{{-- ============================================================ --}}
{{--  FIRMAS ALINEADAS                                            --}}
{{-- ============================================================ --}}
<table class="firmas">
    <tbody>
        <tr>
            {{-- Entregador (TI) --}}
            <td class="firma-col">
                <table class="bloque-firma">
                    <tbody>
                        <tr>
                            <td class="firma-imagen" colspan="2">
                                @if($firmaIzquierda['imagen'])
                                    <img src="{{ $firmaIzquierda['imagen'] }}" alt="Firma">
                                @endif
                            </td>
                        </tr>
                        <tr>
                            <td class="firma-pie" colspan="2">
                                <strong>{{ $firmaIzquierda['titulo'] }}</strong>
                                {{ $firmaIzquierda['nombre'] }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>

            {{-- Separador --}}
            <td class="firma-sep"></td>

            {{-- Receptor (usuario normal) --}}
            <td class="firma-col">
                <table class="bloque-firma">
                    <tbody>
                        <tr>
                            <td class="firma-imagen" colspan="2">
                                @if($firmaDerecha['imagen'])
                                    <img src="{{ $firmaDerecha['imagen'] }}" alt="Firma">
                                @endif
                            </td>
                        </tr>
                        <tr>
                            <td class="firma-pie" colspan="2">
                                <strong>{{ $firmaDerecha['titulo'] }}</strong>
                                {{ $firmaDerecha['nombre'] }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
    </tbody>
</table>

{{-- ============================================================ --}}
{{--  PÁGINA 2 · CONSTANCIA                                       --}}
{{-- ============================================================ --}}

@unless($esDevolucion)
<div class="pagina-2">

    <table class="encabezado">
        <tr>
            <td class="logo" rowspan="3">
                @if($logo)
                    <img src="{{ $logo }}" alt="Oceano Corp">
                @else
                    <strong>OCEANO CORP</strong>
                @endif
            </td>
            <td class="titulo" rowspan="3">CONSTANCIA DE ENTREGA DE EQUIPO INFORMÁTICO</td>
            <td class="meta"><strong>Código:</strong> {{ $formatoConstancia['codigo'] }}</td>
        </tr>
        <tr>
            <td class="meta"><strong>Versión:</strong> {{ $formatoConstancia['version'] }}</td>
        </tr>
        <tr>
            <td class="meta"><strong>Fecha de Aprobación:</strong> {{ $formatoConstancia['aprobacion'] }}</td>
        </tr>
    </table>

    <div class="titulo-constancia">CONSTANCIA DE ENTREGA DE EQUIPO INFORMÁTICO</div>

    <div class="parrafo">
        Yo, {{ $nombreReceptor }} identificado (a) con {{ $per['tipo_documento'] ?? 'DNI' }} N.º {{ $per['numero_documento'] ?? '________' }}
        dejo constancia de haber recibido el siguiente equipo informático USADO,
        perteneciente a Océano Corp. para la realización de mis funciones:
    </div>

    <div class="lista">
        a) {{ mb_strtoupper($eq['tipo'] ?? 'EQUIPO') }} {{ mb_strtoupper($eq['fabricante'] ?? '') }} {{ $eq['modelo'] ?? '' }}<br>
        b) CARGADOR
    </div>

    <div class="parrafo">
        Queda estipulado que cualquier daño, robo o extravío, será de mi entera responsabilidad, por lo cual autorizo a que sea descontado de mi planilla de sueldo. Para el caso de usuarios terceros se le descontará en los pagos a la empresa a la cual pertenece. Asimismo, me comprometo una vez entregado el equipo informático asignado a colocar los accesorios de protección que sean correspondientes, los cuales los costos de los mismos correrán por mi parte.
    </div>

    <div class="parrafo">
        Si sucediera que sea cesado de la empresa o presente mi renuncia, desvinculándome totalmente, deberé devolver los equipos y accesorios de equipos que me hayan sido entregados en un plazo máximo de 24 horas, caso contrario autorizo a que el importe de los equipos se me descuente de la liquidación de beneficios sociales.
    </div>

    <table class="fh">
        <tr>
            <td class="fh-izq">
                <div class="etiqueta">Firma y huella dactilar:</div>

                <div class="firma-img">
                    @if($imgReceptor)<img src="{{ $imgReceptor }}" alt="Firma">@endif
                </div>
                <div class="linea-firma">
                    <strong>Recibido por:</strong>
                    {{ $nombreReceptor }}
                </div>
            </td>

            <td class="fh-der">
                <div class="huella-caja">
                    @if($imgHuella)<img src="{{ $imgHuella }}" alt="Huella">@endif
                </div>
            </td>
        </tr>
    </table>

    <div class="ciudad-fecha">
        {{ $sed['nombre'] ?? 'Paita' }}, {{ $dia }} {{ $mesTexto }} del {{ $anio }}
    </div>

</div>
@endunless

@endif

</body>
</html>