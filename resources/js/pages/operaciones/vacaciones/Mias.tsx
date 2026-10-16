// resources/js/pages/operaciones/vacaciones/Mias.tsx
// Las vacaciones del colaborador: las que esperan su formato van primero, con el botón para subirlo.
import { Head, Link } from '@inertiajs/react';
import { CalendarDays, ChevronRight, FileUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { dashboard } from '@/routes';
import vacaciones from '@/routes/operaciones/vacaciones';
import { EstadoVacacionBadge, fechaCorta } from './components/comunes';
import type { VacacionFila, VacacionesMiasProps } from './types';

function TarjetaVacacion({ vacacion }: { vacacion: VacacionFila }) {
    const faltaFormato = vacacion.estado === 'creado';

    return (
        <Link href={vacaciones.show(vacacion.id)} className="block">
            <Card
                className={`flex flex-row items-center gap-4 p-4 transition-colors hover:bg-muted/50 ${faltaFormato ? 'border-amber-300 dark:border-amber-800' : ''}`}
            >
                <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${faltaFormato ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'bg-primary/10 text-primary'}`}
                >
                    {faltaFormato ? (
                        <FileUp className="size-5" />
                    ) : (
                        <CalendarDays className="size-5" />
                    )}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">
                            Vacaciones {vacacion.codigo}
                        </span>
                        <EstadoVacacionBadge
                            estado={vacacion.estado}
                            etiqueta={vacacion.estado_etiqueta}
                        />
                    </div>
                    <p className="text-sm text-muted-foreground">
                        {fechaCorta(vacacion.fecha_inicio)} –{' '}
                        {fechaCorta(vacacion.fecha_fin)} · {vacacion.dias}{' '}
                        {vacacion.dias === 1 ? 'día' : 'días'}
                        {vacacion.observaciones &&
                            ` · ${vacacion.observaciones}`}
                    </p>
                    {faltaFormato && (
                        <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                            Sube tu formato de vacaciones para continuar.
                        </p>
                    )}
                </div>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </Card>
        </Link>
    );
}

export default function VacacionesMias({
    vacaciones: lista,
}: VacacionesMiasProps) {
    // Primero las que esperan el formato; el resto en el orden que llegan (las más recientes primero)
    const ordenadas = [
        ...lista.filter((v) => v.estado === 'creado'),
        ...lista.filter((v) => v.estado !== 'creado'),
    ];

    return (
        <>
            <Head title="Mis vacaciones" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold">Mis vacaciones</h1>
                    <p className="text-muted-foreground">
                        Tus vacaciones registradas y el formato que debes subir
                        para cada una.
                    </p>
                </div>

                {ordenadas.length === 0 ? (
                    <Card className="flex flex-col items-center gap-2 p-10 text-center">
                        <CalendarDays className="size-10 text-muted-foreground" />
                        <p className="font-semibold">
                            No tienes vacaciones registradas
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Cuando te registren unas, te llegará un aviso para
                            subir tu formato.
                        </p>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {ordenadas.map((vacacion) => (
                            <TarjetaVacacion
                                key={vacacion.id}
                                vacacion={vacacion}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

VacacionesMias.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Mis vacaciones', href: vacaciones.mias() },
    ],
};
