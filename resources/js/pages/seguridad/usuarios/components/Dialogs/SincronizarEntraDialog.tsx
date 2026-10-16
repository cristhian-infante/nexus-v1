// resources/js/pages/seguridad/usuarios/components/Dialogs/SincronizarEntraDialog.tsx
// Sincronización con Microsoft: primero se simula (qué crearía, actualizaría o desactivaría) y luego se aplica.
import { router } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import seguridad from '@/routes/seguridad';

type Accion =
    'creado' | 'vinculado' | 'actualizado' | 'desactivado' | 'omitido';

interface ResultadoSincronizacion {
    simulado: boolean;
    fecha: string;
    totales: Record<string, number>;
    cambios: {
        accion: Accion;
        nombre: string;
        correo: string;
        detalle: string;
    }[];
}

const ACCIONES: Record<Accion, { etiqueta: string; clase: string }> = {
    creado: {
        etiqueta: 'Nuevo',
        clase: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    },
    vinculado: {
        etiqueta: 'Vinculado',
        clase: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300',
    },
    actualizado: {
        etiqueta: 'Actualizado',
        clase: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
    },
    desactivado: {
        etiqueta: 'Desactivado',
        clase: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
    },
    omitido: {
        etiqueta: 'Omitido',
        clase: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300',
    },
};

const TOTALES: { clave: string; etiqueta: string }[] = [
    { clave: 'creados', etiqueta: 'Nuevos' },
    { clave: 'vinculados', etiqueta: 'Vinculados' },
    { clave: 'actualizados', etiqueta: 'Actualizados' },
    { clave: 'desactivados', etiqueta: 'Desactivados' },
    { clave: 'omitidos', etiqueta: 'Omitidos' },
    { clave: 'sin_cambios', etiqueta: 'Sin cambios' },
];

/** Token CSRF de la cookie XSRF-TOKEN, como lo enviaba axios */
function tokenCsrf(): string {
    const valor = document.cookie
        .split('; ')
        .find((c) => c.startsWith('XSRF-TOKEN='))
        ?.split('=')[1];

    return valor ? decodeURIComponent(valor) : '';
}

export function SincronizarEntraDialog({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const [resultado, setResultado] = useState<ResultadoSincronizacion | null>(
        null,
    );
    const [error, setError] = useState<string | null>(null);
    const [cargando, setCargando] = useState<'simular' | 'aplicar' | null>(
        null,
    );
    const [forzar, setForzar] = useState(false);

    const ejecutar = async (simular: boolean) => {
        setCargando(simular ? 'simular' : 'aplicar');
        setError(null);

        try {
            const respuesta = await fetch(
                seguridad.usuarios.sincronizarEntra.url(),
                {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-XSRF-TOKEN': tokenCsrf(),
                    },
                    body: JSON.stringify({ simular, forzar }),
                },
            );
            const cuerpo = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(cuerpo.message ?? 'No se pudo sincronizar.');
            }

            setResultado(cuerpo as ResultadoSincronizacion);

            if (!simular) {
                router.reload({ only: ['usuarios', 'sincronizacion'] });
            }
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setCargando(null);
        }
    };

    const cerrar = (abierto: boolean) => {
        if (!abierto) {
            setResultado(null);
            setError(null);
            setForzar(false);
        }

        onOpenChange(abierto);
    };

    const pideForzar = error?.includes('forzar');
    const aplicado = resultado && !resultado.simulado;

    return (
        <Dialog open={open} onOpenChange={cerrar}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <RefreshCw className="size-5 text-primary" />
                        Sincronizar con Microsoft
                    </DialogTitle>
                    <DialogDescription>
                        Trae las cuentas de Microsoft 365: crea a los nuevos,
                        actualiza nombre, área, jefe y roles, y desactiva a
                        quienes ya no están. Primero revisa la simulación; no se
                        guarda nada hasta que apliques.
                    </DialogDescription>
                </DialogHeader>

                {error && (
                    <div className="flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                        <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                        <div className="space-y-2">
                            <p>{error}</p>
                            {pideForzar && (
                                <label className="flex items-center gap-2 font-medium">
                                    <input
                                        type="checkbox"
                                        checked={forzar}
                                        onChange={(e) =>
                                            setForzar(e.target.checked)
                                        }
                                    />
                                    Entiendo, desactivarlos de todas formas
                                </label>
                            )}
                        </div>
                    </div>
                )}

                {resultado && (
                    <div className="space-y-3">
                        <p
                            className={cn(
                                'flex items-center gap-2 text-sm font-medium',
                                aplicado
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-amber-700 dark:text-amber-400',
                            )}
                        >
                            {aplicado ? (
                                <CheckCircle2 className="size-4" />
                            ) : (
                                <AlertTriangle className="size-4" />
                            )}
                            {aplicado
                                ? 'Sincronización aplicada.'
                                : 'Simulación: esto es lo que pasaría. Todavía no se guardó nada.'}
                        </p>

                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                            {TOTALES.map(({ clave, etiqueta }) => (
                                <div
                                    key={clave}
                                    className="rounded-lg border p-2 text-center"
                                >
                                    <p className="text-xl font-bold tabular-nums">
                                        {resultado.totales[clave] ?? 0}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {etiqueta}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {resultado.cambios.length > 0 && (
                            <div className="max-h-80 overflow-y-auto rounded-lg border">
                                <table className="w-full text-sm">
                                    <thead className="sticky top-0 bg-muted text-xs text-muted-foreground">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-medium">
                                                Cambio
                                            </th>
                                            <th className="px-3 py-2 text-left font-medium">
                                                Usuario
                                            </th>
                                            <th className="px-3 py-2 text-left font-medium">
                                                Detalle
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {resultado.cambios.map((c, i) => (
                                            <tr key={`${c.correo}-${i}`}>
                                                <td className="px-3 py-1.5">
                                                    <span
                                                        className={cn(
                                                            'rounded-full px-2 py-0.5 text-xs font-semibold',
                                                            ACCIONES[c.accion]
                                                                ?.clase,
                                                        )}
                                                    >
                                                        {ACCIONES[c.accion]
                                                            ?.etiqueta ??
                                                            c.accion}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-1.5">
                                                    <div>{c.nombre}</div>
                                                    <div className="text-xs text-muted-foreground">
                                                        {c.correo}
                                                    </div>
                                                </td>
                                                <td className="px-3 py-1.5 text-xs text-muted-foreground">
                                                    {c.detalle}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => cerrar(false)}
                        disabled={cargando !== null}
                    >
                        Cerrar
                    </Button>
                    {!aplicado && (
                        <Button
                            variant="outline"
                            onClick={() => ejecutar(true)}
                            disabled={cargando !== null}
                        >
                            {cargando === 'simular'
                                ? 'Consultando Microsoft…'
                                : resultado
                                  ? 'Volver a simular'
                                  : 'Simular'}
                        </Button>
                    )}
                    {resultado?.simulado && (
                        <Button
                            onClick={() => ejecutar(false)}
                            disabled={cargando !== null}
                        >
                            {cargando === 'aplicar'
                                ? 'Aplicando…'
                                : 'Aplicar cambios'}
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
