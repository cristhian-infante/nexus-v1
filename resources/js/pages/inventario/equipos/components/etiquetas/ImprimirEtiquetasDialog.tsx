// resources/js/pages/inventario/equipos/components/etiquetas/ImprimirEtiquetasDialog.tsx
import { useEffect, useState } from 'react';
import { AlertTriangle, Loader2, Printer } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import inventario from '@/routes/inventario';
import { EtiquetaEquipo, TAMANOS_ETIQUETA, type EquipoEtiqueta } from './EtiquetaEquipo';
import { imprimirEtiquetas } from './imprimir-etiquetas';

interface DatosEtiquetas {
    equipos: EquipoEtiqueta[];
    total: number;
    recortado: boolean;
    maximo: number;
}

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /**
     * Qué etiquetas imprimir (ver EquipoService::datosEtiquetas):
     *   { equipos: 'OSFCMP0001' }            → un equipo
     *   { filtrados: '1', ...filtrosActuales } → el listado filtrado completo
     */
    query: Record<string, string>;
}

// v2: la versión anterior guardaba 60x30 automáticamente; así todos arrancan en 62x29
const CLAVE_TAMANO = 'nexus.etiquetas.tamano.v2';
// Vista previa: se muestran las primeras N para que el modal abra rápido; se imprimen todas
const MAX_VISTA_PREVIA = 24;

function leerTamanoGuardado(): string {
    try {
        return localStorage.getItem(CLAVE_TAMANO) ?? TAMANOS_ETIQUETA[0].id;
    } catch {
        return TAMANOS_ETIQUETA[0].id;
    }
}

export function ImprimirEtiquetasDialog({ open, onOpenChange, query }: Props) {
    const [datos, setDatos] = useState<DatosEtiquetas | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [imprimiendo, setImprimiendo] = useState(false);
    const [tamanoId, setTamanoId] = useState(leerTamanoGuardado);
    const tamano = TAMANOS_ETIQUETA.find((t) => t.id === tamanoId) ?? TAMANOS_ETIQUETA[0];
    const claveQuery = JSON.stringify(query);

    useEffect(() => {
        if (!open) return;
        const controlador = new AbortController();
        setDatos(null);
        setError(null);

        fetch(inventario.equipos.etiquetas.url({ query }), {
            headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            credentials: 'same-origin',
            signal: controlador.signal,
        })
            .then((r) => {
                if (r.status === 403) throw new Error('No tienes permiso para imprimir etiquetas.');
                if (!r.ok) throw new Error('No se pudieron cargar las etiquetas.');
                return r.json() as Promise<DatosEtiquetas>;
            })
            .then(setDatos)
            .catch((e: Error) => {
                if (e.name !== 'AbortError') setError(e.message);
            });

        return () => controlador.abort();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, claveQuery]);

    const cambiarTamano = (id: string) => {
        setTamanoId(id);
        try {
            localStorage.setItem(CLAVE_TAMANO, id);
        } catch {
            /* sin almacenamiento: se usa el tamaño por defecto */
        }
    };

    const imprimir = async () => {
        if (!datos?.equipos.length) return;
        setImprimiendo(true);
        try {
            await imprimirEtiquetas(datos.equipos, tamano);
        } finally {
            setImprimiendo(false);
        }
    };

    const cantidad = datos?.equipos.length ?? 0;
    const titulo = cantidad === 1 ? `Etiqueta ${datos!.equipos[0].etiqueta}` : 'Imprimir etiquetas';
    const vistaPrevia = datos?.equipos.slice(0, MAX_VISTA_PREVIA) ?? [];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>{titulo}</DialogTitle>
                    <DialogDescription>
                        {datos
                            ? `${cantidad} ${cantidad === 1 ? 'etiqueta' : 'etiquetas'} · En el diálogo de impresión elige tu impresora de etiquetas, escala 100% y sin márgenes.`
                            : 'Cargando equipos...'}
                    </DialogDescription>
                </DialogHeader>

                {datos?.recortado && (
                    <div className="flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        Se imprimirán las primeras {datos.maximo} de {datos.total}. Aplica más filtros para imprimir el resto.
                    </div>
                )}

                {/* Vista previa sobre fondo gris para distinguir el borde de la etiqueta */}
                <div className="min-h-[10rem] flex-1 overflow-y-auto rounded-md bg-muted/60 p-4">
                    {error ? (
                        <p className="py-10 text-center text-sm text-red-600">{error}</p>
                    ) : !datos ? (
                        <div className="flex items-center justify-center py-10 text-muted-foreground">
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Cargando...
                        </div>
                    ) : cantidad === 0 ? (
                        <p className="py-10 text-center text-sm text-muted-foreground">No se encontraron equipos para imprimir.</p>
                    ) : (
                        <>
                            <div className="flex flex-wrap justify-center gap-4">
                                {vistaPrevia.map((equipo) => (
                                    // Una sola etiqueta se muestra ampliada para revisarla bien
                                    <div key={equipo.etiqueta} style={cantidad === 1 ? { zoom: 1.8 } : undefined}>
                                        <EtiquetaEquipo equipo={equipo} tamano={tamano} className="shadow-md ring-1 ring-black/10" />
                                    </div>
                                ))}
                            </div>
                            {cantidad > MAX_VISTA_PREVIA && (
                                <p className="mt-4 text-center text-xs text-muted-foreground">
                                    Vista previa de {MAX_VISTA_PREVIA} de {cantidad}. Se imprimirán todas.
                                </p>
                            )}
                        </>
                    )}
                </div>

                <DialogFooter className="flex-row items-center gap-2 sm:justify-between">
                    <Select value={tamano.id} onValueChange={cambiarTamano}>
                        <SelectTrigger className="w-[140px]" aria-label="Tamaño de etiqueta">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {TAMANOS_ETIQUETA.map((t) => (
                                <SelectItem key={t.id} value={t.id}>
                                    {t.nombre}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Cancelar
                        </Button>
                        <Button onClick={imprimir} disabled={!cantidad || imprimiendo}>
                            {imprimiendo ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Printer className="mr-2 h-4 w-4" />}
                            Imprimir{cantidad > 1 ? ` (${cantidad})` : ''}
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
