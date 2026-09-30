// resources/js/pages/soporte/catalogos/components/TiemposTab.tsx
import { useForm } from '@inertiajs/react';
import { Clock } from 'lucide-react';
import catalogos from '@/routes/soporte/catalogos';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { PrioridadBadge } from '../../tickets/components/badges';
import type { PrioridadTicket } from '../../tickets/types';
import type { SlaFila } from '../types';

/** "30 h" → "1 día 6 h", para que se lea de un vistazo. */
const legible = (horas: number | null) => {
    if (!horas) return '';
    const dias = Math.floor(horas / 24);
    const resto = horas % 24;
    if (!dias) return '';
    return `= ${dias} ${dias === 1 ? 'día' : 'días'}${resto ? ` ${resto} h` : ''}`;
};

export function TiemposTab({ slas }: { slas: SlaFila[] }) {
    const { data, setData, put, processing, errors, isDirty } = useForm({
        slas: slas.map((s) => ({
            prioridad: s.prioridad,
            horas_respuesta: s.horas_respuesta ?? 8,
            horas_resolucion: s.horas_resolucion ?? 24,
        })),
    });

    const cambiar = (
        i: number,
        campo: 'horas_respuesta' | 'horas_resolucion',
        valor: string,
    ) =>
        setData(
            'slas',
            data.slas.map((fila, j) =>
                j === i ? { ...fila, [campo]: Number(valor) } : fila,
            ),
        );

    const error = (i: number, campo: string) =>
        (errors as Record<string, string>)[`slas.${i}.${campo}`];

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                put(catalogos.slas.update.url(), { preserveScroll: true });
            }}
        >
            <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="flex items-center gap-2 text-sm font-semibold">
                        <Clock className="size-4 text-primary" /> Tiempos de
                        atención (SLA)
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        Horas corridas desde que se registra el ticket. El reloj
                        se detiene mientras se espera al usuario.
                    </p>
                </div>
                <Button
                    type="submit"
                    size="sm"
                    disabled={processing || !isDirty}
                >
                    {processing && <Spinner />}
                    Guardar tiempos
                </Button>
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Prioridad</TableHead>
                        <TableHead>Primera respuesta</TableHead>
                        <TableHead>Resolución</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {slas.map((fila, i) => (
                        <TableRow key={fila.prioridad}>
                            <TableCell>
                                <PrioridadBadge
                                    prioridad={
                                        fila.prioridad as PrioridadTicket
                                    }
                                    etiqueta={fila.etiqueta}
                                />
                            </TableCell>
                            {(
                                ['horas_respuesta', 'horas_resolucion'] as const
                            ).map((campo) => (
                                <TableCell key={campo}>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="number"
                                            min={1}
                                            value={data.slas[i][campo]}
                                            onChange={(e) =>
                                                cambiar(
                                                    i,
                                                    campo,
                                                    e.target.value,
                                                )
                                            }
                                            className="h-8 w-20 tabular-nums"
                                            aria-label={`${campo === 'horas_respuesta' ? 'Primera respuesta' : 'Resolución'} para prioridad ${fila.etiqueta}`}
                                        />
                                        <span className="text-xs text-muted-foreground">
                                            h {legible(data.slas[i][campo])}
                                        </span>
                                    </div>
                                    <InputError message={error(i, campo)} />
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <p className="px-4 py-3 text-xs text-muted-foreground">
                Los cambios aplican a los tickets nuevos y a los que cambien de
                prioridad.
            </p>
        </form>
    );
}
