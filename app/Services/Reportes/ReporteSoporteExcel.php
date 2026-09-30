<?php

namespace App\Services\Reportes;

use App\Enums\GrupoTicket;
use App\Models\Solicitud;
use App\Models\Ticket;
use Carbon\CarbonInterface;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Exporta el reporte de la mesa de ayuda a Excel: resumen, técnicos, tickets y solicitudes del
 * período, cada uno en su hoja.
 */
class ReporteSoporteExcel
{
    public function __construct(
        protected ReporteSoporte $reporte,
    ) {}

    public function descargar(CarbonInterface $desde, CarbonInterface $hasta, ?GrupoTicket $grupo): StreamedResponse
    {
        $datos = $this->reporte->generar($desde, $hasta, $grupo);
        $libro = new Spreadsheet;
        $libro->getProperties()->setCreator(config('app.name'))->setTitle('Reporte de mesa de ayuda');

        $this->hojaResumen($libro->getActiveSheet(), $datos, $grupo);
        $this->hojaTecnicos($libro->createSheet(), $datos['porTecnico']);
        $this->hojaTickets($libro->createSheet(), $this->reporte->ticketsParaExportar($desde, $hasta, $grupo)->all());
        $this->hojaSolicitudes($libro->createSheet(), $this->reporte->solicitudesParaExportar($desde, $hasta)->all());
        $libro->setActiveSheetIndex(0);

        $nombre = sprintf('mesa-de-ayuda_%s_%s.xlsx', $desde->toDateString(), $hasta->toDateString());

        return response()->streamDownload(fn () => (new Xlsx($libro))->save('php://output'), $nombre, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ]);
    }

    /**
     * @param  array<string, mixed>  $datos
     */
    private function hojaResumen(Worksheet $hoja, array $datos, ?GrupoTicket $grupo): void
    {
        $k = $datos['kpis'];
        $s = $datos['solicitudes'];

        $this->tabla($hoja, 'Resumen', ['Indicador', 'Valor'], [
            ['Período', "{$datos['periodo']['desde']} a {$datos['periodo']['hasta']}"],
            ['Tipo de ticket', $grupo?->etiqueta() ?? 'Todos'],
            ['Tickets creados', $k['creados']],
            ['Tickets resueltos', $k['resueltos']],
            ['En atención (hoy)', $k['abiertos']],
            ['Vencidos (hoy)', $k['vencidos']],
            ['Resueltos a tiempo (%)', $k['cumplimiento_resolucion']],
            ['Primera respuesta a tiempo (%)', $k['cumplimiento_respuesta']],
            ['Promedio primera respuesta (h)', $this->horas($k['prom_primera_respuesta_min'])],
            ['Promedio de resolución (h)', $this->horas($k['prom_resolucion_min'])],
            ['Reabiertos', $k['reabiertos']],
            ['Cerrados sin confirmar', $k['cerrados_silencio']],
            ['Solicitudes creadas', $s['creadas']],
            ['Solicitudes completadas', $s['completadas']],
            ['Solicitudes rechazadas', $s['rechazadas']],
            ['Promedio de aprobación (h)', $this->horas($s['prom_aprobacion_min'])],
            ['Promedio de atención de TI (h)', $this->horas($s['prom_atencion_min'])],
        ]);
    }

    /**
     * @param  list<array<string, mixed>>  $tecnicos
     */
    private function hojaTecnicos(Worksheet $hoja, array $tecnicos): void
    {
        $this->tabla($hoja, 'Técnicos', ['Técnico', 'Asignados', 'Resueltos', 'En atención', 'A tiempo (%)', 'Resolución promedio (h)'], array_map(fn ($t) => [
            $t['nombre'], $t['asignados'], $t['resueltos'], $t['abiertos'], $t['cumplimiento'], $this->horas($t['prom_resolucion_min']),
        ], $tecnicos));
    }

    /**
     * @param  list<Ticket>  $tickets
     */
    private function hojaTickets(Worksheet $hoja, array $tickets): void
    {
        $fecha = fn (?CarbonInterface $f) => $f?->timezone('America/Lima')->format('Y-m-d H:i');

        $this->tabla($hoja, 'Tickets', ['Código', 'Título', 'Categoría', 'Prioridad', 'Estado', 'Sede', 'Reportó', 'Responsable', 'Creado', 'Primera respuesta', 'Resuelto', 'Plazo', 'A tiempo'], array_map(fn (Ticket $t) => [
            $t->codigo,
            $t->titulo,
            $t->categoria?->nombre,
            $t->prioridad->etiqueta(),
            $t->estado->etiqueta(),
            $t->sede?->nombre,
            $t->creador?->name,
            $t->asignado?->name,
            $fecha($t->created_at),
            $fecha($t->primera_respuesta_at),
            $fecha($t->resuelto_at),
            $fecha($t->vence_resolucion_at),
            $t->resuelto_at && $t->vence_resolucion_at ? ($t->resuelto_at->lte($t->vence_resolucion_at) ? 'Sí' : 'No') : '',
        ], $tickets));
    }

    /**
     * @param  list<Solicitud>  $solicitudes
     */
    private function hojaSolicitudes(Worksheet $hoja, array $solicitudes): void
    {
        $fecha = fn (?CarbonInterface $f) => $f?->timezone('America/Lima')->format('Y-m-d H:i');

        $this->tabla($hoja, 'Solicitudes', ['Código', 'Persona', 'Área', 'Estado', 'Pidió', 'Pedido', 'Creada', 'Aprobada', 'Completada', 'Atendió'], array_map(fn (Solicitud $s) => [
            $s->codigo,
            $s->persona_nombre,
            $s->area?->nombre,
            $s->estado->etiqueta(),
            $s->solicitante?->name,
            $s->resumen(),
            $fecha($s->created_at),
            $fecha($s->aprobada_gerente_at),
            $fecha($s->completada_at),
            $s->tecnico?->name,
        ], $solicitudes));
    }

    /**
     * Hoja con encabezado resaltado, filtros y columnas ajustadas.
     *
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

        foreach (range('A', $ultima) as $columna) {
            $hoja->getColumnDimension($columna)->setAutoSize(true);
        }
    }

    private function horas(?int $minutos): ?float
    {
        return $minutos === null ? null : round($minutos / 60, 1);
    }
}
