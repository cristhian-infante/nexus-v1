// resources/js/pages/software/components/Columns.tsx
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { OpcionesAplicacion, Software } from '../types';
import Actions from './Actions';

const encabezado =
    (titulo: string): ColumnDef<Software>['header'] =>
    ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
            {titulo}
            <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
    );

export const Auditoria = ({ usuario, fecha }: { usuario?: string; fecha?: string | null }) => (
    <div className="flex flex-col text-xs text-muted-foreground">
        <span>@{usuario || 'Sistema'}</span>
        {fecha && (
            <span className="mt-1">
                {new Date(fecha).toLocaleDateString('es-PE')} |{' '}
                {new Date(fecha).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
            </span>
        )}
    </div>
);

const CRITICIDAD_CLASES: Record<string, string> = {
    mision_critica: 'border-red-300 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
    alta: 'border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300',
    media: 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300',
    baja: 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
};

/** Columnas extra de la ficha, solo en la pantalla de aplicaciones. */
const columnasAplicacion = (opciones: OpcionesAplicacion): ColumnDef<Software>[] => [
    {
        accessorKey: 'criticidad',
        header: 'Criticidad',
        cell: ({ row }) => {
            const valor = row.original.criticidad;
            if (!valor) return <span className="text-xs text-muted-foreground">—</span>;
            // Etiqueta corta en la tabla: "Misión crítica" sin la aclaración
            const etiqueta = (opciones.criticidades[valor] ?? valor).replace(/\s*\(.*\)$/, '');
            return (
                <Badge variant="outline" className={CRITICIDAD_CLASES[valor]}>
                    {etiqueta}
                </Badge>
            );
        },
    },
    {
        accessorKey: 'ciclo_vida',
        header: 'Ciclo de vida',
        cell: ({ row }) => {
            const { ciclo_vida, tipo_aplicacion } = row.original;
            if (!ciclo_vida && !tipo_aplicacion) return <span className="text-xs text-muted-foreground">—</span>;
            return (
                <div className="flex flex-col text-xs">
                    {ciclo_vida && <span>{opciones.ciclosVida[ciclo_vida] ?? ciclo_vida}</span>}
                    {tipo_aplicacion && (
                        <span className="text-muted-foreground">{opciones.tipos[tipo_aplicacion] ?? tipo_aplicacion}</span>
                    )}
                </div>
            );
        },
    },
];

export const Column = ({
    onUpdate,
    opcionesAplicacion = null,
}: {
    onUpdate?: () => void;
    opcionesAplicacion?: OpcionesAplicacion | null;
}): ColumnDef<Software>[] => [
    {
        accessorKey: 'nombre',
        header: encabezado('Nombre'),
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="flex items-center gap-1.5 font-medium">
                    {row.original.nombre}
                    {row.original.es_antivirus && (
                        <Badge variant="secondary" className="gap-1 px-1.5 py-0 text-[10px]">
                            <Shield className="size-3" /> Antivirus
                        </Badge>
                    )}
                </span>
                {row.original.nombre_mostrar && (
                    <span className="text-xs text-muted-foreground">{row.original.nombre_mostrar}</span>
                )}
            </div>
        ),
    },
    {
        accessorKey: 'version',
        header: encabezado('Versión'),
        cell: ({ row }) => row.original.version || '—',
    },
    {
        accessorKey: 'fabricante',
        header: encabezado('Fabricante'),
        cell: ({ row }) => row.original.fabricante || '—',
    },
    ...(opcionesAplicacion
        ? columnasAplicacion(opcionesAplicacion)
        : [
              {
                  accessorKey: 'arquitectura',
                  header: 'Arquitectura',
                  cell: ({ row }) => row.original.arquitectura || '—',
              } satisfies ColumnDef<Software>,
          ]),
    {
        accessorKey: 'requiere_licencia',
        header: 'Licencia',
        cell: ({ row }) =>
            row.original.requiere_licencia ? (
                <Badge variant="outline">Requiere ({row.original.licencias_count ?? 0})</Badge>
            ) : (
                <span className="text-xs text-muted-foreground">No requiere</span>
            ),
    },
    {
        accessorKey: 'estado',
        header: encabezado('Estado'),
        cell: ({ row }) => (
            <Badge variant={row.original.estado ? 'default' : 'destructive'}>
                {row.original.estado ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
        ),
    },
    {
        accessorKey: 'created_at',
        header: encabezado('Creado'),
        cell: ({ row }) => <Auditoria usuario={row.original.creador?.name} fecha={row.original.created_at} />,
    },
    {
        accessorKey: 'updated_at',
        header: encabezado('Actualizado'),
        cell: ({ row }) => <Auditoria usuario={row.original.actualizador?.name} fecha={row.original.updated_at} />,
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions item={row.original} onUpdate={onUpdate} />,
    },
];
