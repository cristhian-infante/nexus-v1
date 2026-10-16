<?php

namespace App\Services\Inventario\Equipos;

use App\Models\Equipo;
use App\Models\Software;
use App\Services\Reportes\TablaExcel;
use Illuminate\Http\Request;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Exporta a Excel el listado de equipos con la misma búsqueda y filtros de la pantalla
 * (EquipoService::buildIndexQuery), todos los resultados y no solo la página visible.
 */
class EquiposExcel
{
    use TablaExcel;

    private const ENCABEZADOS = [
        'Etiqueta', 'Estado', 'Tipo de activo', 'Fabricante', 'Modelo', 'N° de serie', 'Color',
        'Empresa', 'Sede', 'Asignado a', 'DNI', 'Desde',
        'IP', 'MAC WiFi', 'MAC Ethernet', 'Nombre del PC', 'Usuario del PC', 'Dominio',
        'Sistema operativo', 'SO licenciado', 'Antivirus', 'Aplicaciones', 'VPN',
        'Último mantenimiento', 'Notas', 'Registrado',
    ];

    public function __construct(private EquipoService $equipos) {}

    public function descargar(Request $request): StreamedResponse
    {
        [$query] = $this->equipos->buildIndexQuery($request);

        $filas = [];
        $query->with('software')->chunk(500, function ($lote) use (&$filas) {
            foreach ($lote as $equipo) {
                $filas[] = $this->fila($equipo);
            }
        });

        $libro = new Spreadsheet;
        $libro->getProperties()->setCreator(config('app.name'))->setTitle('Equipos');
        $this->tabla($libro->getActiveSheet(), 'Equipos', self::ENCABEZADOS, $filas);

        $nombre = 'equipos_'.now()->timezone('America/Lima')->format('Y-m-d_Hi').'.xlsx';

        return response()->streamDownload(fn () => (new Xlsx($libro))->save('php://output'), $nombre, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ]);
    }

    /**
     * @return list<mixed>
     */
    private function fila(Equipo $equipo): array
    {
        $asignacion = $equipo->asignacionActual;
        $nombre = fn (?Software $software) => $software?->nombre_completo;

        return [
            $equipo->etiqueta,
            $equipo->estado,
            $equipo->tipoActivo?->nombre,
            $equipo->fabricante?->nombre,
            $equipo->modelo?->nombre,
            $equipo->numero_serie,
            $equipo->color,
            $equipo->empresa?->razon_social,
            $equipo->sede?->nombre,
            $asignacion?->persona?->nombre_completo,
            $asignacion?->persona?->numero_documento,
            $asignacion?->fecha_asignacion?->format('Y-m-d'),
            $equipo->ip,
            $equipo->mac_wifi,
            $equipo->mac_ethernet,
            $equipo->nombre_pc,
            $equipo->nombre_usuario_pc,
            $equipo->dominio,
            $nombre($equipo->sistema_operativo),
            $equipo->os_licenciado ? 'Sí' : 'No',
            $nombre($equipo->antivirus),
            $equipo->aplicaciones->map($nombre)->filter()->implode(', '),
            $equipo->vpn,
            $equipo->ultimo_mantenimiento ? substr((string) $equipo->ultimo_mantenimiento, 0, 10) : null,
            $equipo->notas_condicion,
            $equipo->created_at?->timezone('America/Lima')->format('Y-m-d'),
        ];
    }
}
