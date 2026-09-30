// resources/js/pages/software/licencias/components/EquiposDeLicencia.tsx
import { useCallback, useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Laptop, Plus, Search, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { usePermissions } from '@/hooks/use-permissions';
import licencias from '@/routes/licencias';
import type { Licencia } from '../types';

type EquipoResumen = {
    id: number;
    etiqueta: string;
    nombre_pc: string | null;
    usuario: string | null;
    otra_licencia?: boolean;
};

const pedirJson = <T,>(url: string, signal?: AbortSignal) =>
    fetch(url, {
        headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'same-origin',
        signal,
    }).then((r) => {
        if (!r.ok) throw new Error('No se pudo cargar la lista de equipos.');
        return r.json() as Promise<T>;
    });

function FilaEquipo({
    equipo,
    children,
}: {
    equipo: EquipoResumen;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-3 px-3 py-2">
            <Laptop className="size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                    {equipo.etiqueta}
                    {equipo.nombre_pc && (
                        <span className="font-normal text-muted-foreground">
                            {' '}
                            · {equipo.nombre_pc}
                        </span>
                    )}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                    {equipo.usuario ?? 'Sin usuario asignado'}
                    {equipo.otra_licencia && ' · usa otra licencia'}
                </p>
            </div>
            {children}
        </div>
    );
}

/** Equipos que ocupan puestos de la licencia, con opción de asignar o liberar a mano. */
export function EquiposDeLicencia({ licencia }: { licencia: Licencia }) {
    const { can } = usePermissions();
    const puedeEditar = can('inventario.licencias.editar');

    const [equipos, setEquipos] = useState<EquipoResumen[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [agregando, setAgregando] = useState(false);
    const [busqueda, setBusqueda] = useState('');
    const [candidatos, setCandidatos] = useState<EquipoResumen[]>([]);
    const [elegidos, setElegidos] = useState<number[]>([]);
    const [enviando, setEnviando] = useState(false);

    const cargar = useCallback(
        (signal?: AbortSignal) =>
            pedirJson<{ equipos: EquipoResumen[] }>(
                licencias.equipos.url(licencia.id),
                signal,
            )
                .then((d) => setEquipos(d.equipos))
                .catch(
                    (e: Error) =>
                        e.name !== 'AbortError' && setError(e.message),
                ),
        [licencia.id],
    );

    useEffect(() => {
        const controlador = new AbortController();
        cargar(controlador.signal);
        return () => controlador.abort();
    }, [cargar]);

    // Búsqueda de candidatos con un pequeño retraso para no pedir en cada tecla
    useEffect(() => {
        if (!agregando) return;
        const controlador = new AbortController();
        const espera = setTimeout(() => {
            pedirJson<{ equipos: EquipoResumen[] }>(
                licencias.equipos.candidatos.url(licencia.id, {
                    query: { q: busqueda },
                }),
                controlador.signal,
            )
                .then((d) => setCandidatos(d.equipos))
                .catch(() => {});
        }, 250);
        return () => {
            clearTimeout(espera);
            controlador.abort();
        };
    }, [agregando, busqueda, licencia.id]);

    const usados = equipos?.length ?? licencia.instalaciones_count ?? 0;
    const libres = Math.max(0, licencia.cantidad_puestos - usados);

    const alTerminar = {
        preserveScroll: true,
        preserveState: true,
        onError: (errores: Record<string, string>) => {
            const mensaje = Object.values(errores)[0];
            if (mensaje) toast.error(mensaje);
        },
        onFinish: () => setEnviando(false),
    };

    const asignar = () => {
        setEnviando(true);
        router.post(
            licencias.equipos.asignar.url(licencia.id),
            { equipos: elegidos },
            {
                ...alTerminar,
                onSuccess: () => {
                    setElegidos([]);
                    setBusqueda('');
                    setAgregando(false);
                    cargar();
                },
            },
        );
    };

    const liberar = (equipo: EquipoResumen) => {
        setEnviando(true);
        router.delete(
            licencias.equipos.liberar.url({
                licencia: licencia.id,
                equipo: equipo.etiqueta,
            }),
            { ...alTerminar, onSuccess: () => cargar() },
        );
    };

    const alternar = (id: number) =>
        setElegidos((actual) =>
            actual.includes(id)
                ? actual.filter((x) => x !== id)
                : actual.length < libres
                  ? [...actual, id]
                  : actual,
        );

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                    Equipos que la usan{' '}
                    <span className="font-normal text-muted-foreground">
                        ({usados} de {licencia.cantidad_puestos} puestos)
                    </span>
                </p>
                {puedeEditar &&
                    !agregando &&
                    libres > 0 &&
                    licencia.estado &&
                    licencia.vigencia !== 'vencida' && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setAgregando(true)}
                        >
                            <Plus className="mr-1.5 size-3.5" /> Asignar equipos
                        </Button>
                    )}
            </div>

            {(licencia.sin_licencia_count ?? 0) > 0 && (
                <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
                    {licencia.sin_licencia_count} equipos tienen este software
                    instalado y no tienen licencia
                    {libres === 0
                        ? ': no quedan puestos. Revisa si la cantidad de puestos es correcta.'
                        : '.'}
                </p>
            )}

            {agregando && (
                <div className="space-y-2 rounded-md border p-3">
                    <div className="relative">
                        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            autoFocus
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar por etiqueta, nombre de PC o usuario…"
                            className="pl-8"
                        />
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Solo aparecen equipos con este software instalado.
                        Puedes elegir hasta {libres} ({elegidos.length}{' '}
                        elegidos).
                    </p>
                    <div className="max-h-56 divide-y overflow-y-auto rounded-md border">
                        {candidatos.length === 0 ? (
                            <p className="p-3 text-center text-xs text-muted-foreground">
                                No hay equipos que coincidan.
                            </p>
                        ) : (
                            candidatos.map((e) => (
                                <label
                                    key={e.id}
                                    className="block cursor-pointer hover:bg-muted/50"
                                >
                                    <FilaEquipo equipo={e}>
                                        <Checkbox
                                            checked={elegidos.includes(e.id)}
                                            disabled={
                                                !elegidos.includes(e.id) &&
                                                elegidos.length >= libres
                                            }
                                            onCheckedChange={() =>
                                                alternar(e.id)
                                            }
                                        />
                                    </FilaEquipo>
                                </label>
                            ))
                        )}
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setAgregando(false)}
                            disabled={enviando}
                        >
                            Cancelar
                        </Button>
                        <Button
                            size="sm"
                            onClick={asignar}
                            disabled={enviando || elegidos.length === 0}
                        >
                            Asignar{' '}
                            {elegidos.length > 0 && `(${elegidos.length})`}
                        </Button>
                    </div>
                </div>
            )}

            {error ? (
                <p className="text-sm text-red-500">{error}</p>
            ) : equipos === null ? (
                <div className="h-16 animate-pulse rounded-md bg-muted" />
            ) : equipos.length === 0 ? (
                <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
                    Ningún equipo usa esta licencia todavía.
                </p>
            ) : (
                <div className="max-h-64 divide-y overflow-y-auto rounded-md border">
                    {equipos.map((e) => (
                        <FilaEquipo key={e.id} equipo={e}>
                            {puedeEditar && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 text-muted-foreground hover:text-red-600"
                                    onClick={() => liberar(e)}
                                    disabled={enviando}
                                    title="Liberar el puesto"
                                >
                                    <X className="mr-1 size-3.5" /> Liberar
                                </Button>
                            )}
                        </FilaEquipo>
                    ))}
                </div>
            )}
        </div>
    );
}
