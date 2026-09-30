// resources/js/pages/software/licencias/components/Columns.tsx
import type { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { KeyRound, Paperclip } from 'lucide-react';
import type { Licencia, Opcion } from '../types';
import Actions from './Actions';
import { formatFecha, PuestosUso, textoVencimiento, VigenciaBadge } from './vigencia';

export const formatCosto = (l: Licencia) =>
    l.costo ? new Intl.NumberFormat('es-PE', { style: 'currency', currency: l.moneda ?? 'PEN' }).format(Number(l.costo)) : null;

export const nombreSoftware = (l: Licencia) => l.software?.nombre_mostrar || [l.software?.nombre, l.software?.version].filter(Boolean).join(' ') || '-';

/** Sin orden por columna: la tabla pagina en el servidor (orden fijo: las que vencen antes primero). */
export const getColumns = (tiposLicencia: Opcion[]): ColumnDef<Licencia>[] => {
    const etiquetaTipo = (valor: string) => tiposLicencia.find((t) => t.value === valor)?.label ?? valor;

    return [
        {
            id: 'software',
            header: 'Software',
            cell: ({ row }) => (
                <div className="max-w-[16rem]">
                    <div className="flex items-center gap-1.5">
                        <span className="truncate font-medium" title={nombreSoftware(row.original)}>
                            {nombreSoftware(row.original)}
                        </span>
                        {row.original.tiene_clave && <KeyRound className="h-3 w-3 shrink-0 text-muted-foreground" aria-label="Tiene clave" />}
                    </div>
                    <div className="text-xs text-muted-foreground">{etiquetaTipo(row.original.tipo_licencia)}</div>
                </div>
            ),
        },
        {
            id: 'puestos',
            header: 'Puestos',
            cell: ({ row }) => (
                <div>
                    <PuestosUso usados={row.original.instalaciones_count ?? 0} total={row.original.cantidad_puestos} />
                    {(row.original.sin_licencia_count ?? 0) > 0 && (
                        <div className="mt-1 text-xs text-amber-600" title="Equipos con este software instalado y sin licencia">
                            {row.original.sin_licencia_count} sin licencia
                        </div>
                    )}
                </div>
            ),
        },
        {
            id: 'vigencia',
            header: 'Vigencia',
            cell: ({ row }) => (
                <div>
                    <VigenciaBadge vigencia={row.original.vigencia} />
                    {row.original.fecha_vencimiento && (
                        <div className="mt-1 text-xs text-muted-foreground" title={formatFecha(row.original.fecha_vencimiento)}>
                            {textoVencimiento(row.original)}
                        </div>
                    )}
                </div>
            ),
        },
        {
            id: 'compra',
            header: 'Adquisición',
            meta: { hideOnMobile: true },
            cell: ({ row }) => (
                <div className="max-w-[12rem] text-xs">
                    <div className="truncate font-medium">{row.original.proveedor ?? 'Sin proveedor'}</div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                        {row.original.documento_url && <Paperclip className="size-3 shrink-0" aria-label="Tiene archivo adjunto" />}
                        <span className="truncate">{[row.original.numero_documento, formatCosto(row.original)].filter(Boolean).join(' · ') || '-'}</span>
                    </div>
                </div>
            ),
        },
        {
            id: 'estado',
            header: 'Estado',
            cell: ({ row }) => (
                <Badge variant={row.original.estado ? 'default' : 'destructive'}>{row.original.estado ? 'Activa' : 'Inactiva'}</Badge>
            ),
        },
        {
            id: 'actions',
            header: '',
            cell: ({ row }) => <Actions licencia={row.original} />,
        },
    ];
};
