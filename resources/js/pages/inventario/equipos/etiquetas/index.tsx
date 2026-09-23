// resources/js/pages/inventario/equipos/etiquetas/index.tsx
// Vista de impresión (sin sidebar, ver app.tsx). Una etiqueta por página del documento:
// así funciona con impresoras de etiquetas (Zebra, Brother, TSC...) configuradas con el mismo tamaño.

import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { AlertTriangle, Printer, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EtiquetaEquipo, TAMANOS_ETIQUETA, type EquipoEtiqueta } from './components/EtiquetaEquipo';

interface Props {
    equipos: EquipoEtiqueta[];
    total: number;
    recortado: boolean;
    maximo: number;
}

const CLAVE_TAMANO = 'nexus.etiquetas.tamano';

function leerTamanoGuardado(): string {
    try {
        return localStorage.getItem(CLAVE_TAMANO) ?? '60x30';
    } catch {
        return '60x30';
    }
}

export default function EtiquetasEquipos({ equipos, total, recortado, maximo }: Props) {
    const [tamanoId, setTamanoId] = useState(leerTamanoGuardado);
    const tamano = TAMANOS_ETIQUETA.find((t) => t.id === tamanoId) ?? TAMANOS_ETIQUETA[1];

    useEffect(() => {
        try {
            localStorage.setItem(CLAVE_TAMANO, tamano.id);
        } catch {
            /* sin almacenamiento: se usa el tamaño por defecto */
        }
    }, [tamano.id]);

    const titulo = equipos.length === 1 ? `Etiqueta ${equipos[0].etiqueta}` : `${equipos.length} etiquetas`;

    return (
        <>
            <Head title={titulo} />

            {/* El tamaño de página de impresión = tamaño de la etiqueta */}
            <style>{`
                @page { size: ${tamano.ancho}mm ${tamano.alto}mm; margin: 0; }
                @media print {
                    html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
                    .etiqueta { break-after: page; page-break-after: always; }
                    .etiqueta:last-child { break-after: auto; page-break-after: auto; }
                    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                }
            `}</style>

            <div className="min-h-screen bg-muted/40 print:min-h-0 print:bg-white">
                {/* Barra de herramientas (no se imprime) */}
                <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur print:hidden">
                    <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                        <div>
                            <h1 className="text-lg font-bold">{titulo}</h1>
                            <p className="text-xs text-muted-foreground">
                                En el diálogo de impresión elige tu impresora de etiquetas, escala 100% y sin márgenes.
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Select value={tamano.id} onValueChange={setTamanoId}>
                                <SelectTrigger className="w-[130px]" aria-label="Tamaño de etiqueta">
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
                            <Button variant="outline" onClick={() => window.close()}>
                                <X className="mr-2 h-4 w-4" />
                                Cerrar
                            </Button>
                            <Button onClick={() => window.print()} disabled={equipos.length === 0}>
                                <Printer className="mr-2 h-4 w-4" />
                                Imprimir
                            </Button>
                        </div>
                    </div>
                    {recortado && (
                        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 pb-3 text-sm text-amber-700">
                            <AlertTriangle className="h-4 w-4" />
                            Se muestran las primeras {maximo} de {total} etiquetas. Aplica más filtros para imprimir el resto.
                        </div>
                    )}
                </div>

                {equipos.length === 0 ? (
                    <p className="p-10 text-center text-muted-foreground print:hidden">No se encontraron equipos para imprimir.</p>
                ) : (
                    <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4 p-6 print:block print:max-w-none print:p-0">
                        {/* Las etiquetas son hermanas directas: el salto de página de @media print depende de eso */}
                        {equipos.map((equipo) => (
                            <EtiquetaEquipo
                                key={equipo.etiqueta}
                                equipo={equipo}
                                tamano={tamano}
                                className="shadow-md ring-1 ring-black/10 print:shadow-none print:ring-0"
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
