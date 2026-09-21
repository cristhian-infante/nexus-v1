// resources/js/pages/inventario/actas/components/ActaEvidencias.tsx
import { Card } from '@/components/ui/card';
import { Camera, ImageOff } from 'lucide-react';
import { useState } from 'react';
import { Evidencia } from '../types/types';

interface Props {
    evidencias: Evidencia[];
}

const CATEGORIA_LABEL: Record<string, string> = {
    FRONTAL: 'Frontal',
    TRASERA: 'Trasera',
    LATERAL: 'Lateral',
    TECLADO: 'Teclado',
    PANTALLA: 'Pantalla',
    NUMERO_SERIE: 'N° Serie',
    DEFECTO: 'Defecto',
    OTRO: 'Otro',
};

export function ActaEvidencias({ evidencias }: Props) {
    const [selected, setSelected] = useState<Evidencia | null>(null);

    return (
        <>
            <Card className="overflow-hidden">
                <div className="flex items-center gap-2.5 px-4 py-3 border-b">
                    <Camera className="h-4 w-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold">Evidencias fotográficas</h3>
                    <span className="ml-auto text-xs text-muted-foreground">
                        {evidencias.length}
                    </span>
                </div>

                <div className="p-4">
                    {evidencias.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-4 text-center">
                            <ImageOff className="h-5 w-5 text-muted-foreground mb-1.5" />
                            <p className="text-xs text-muted-foreground">
                                Sin evidencias
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-2">
                            {evidencias.map((ev) => (
                                <button
                                    key={ev.id}
                                    type="button"
                                    onClick={() => setSelected(ev)}
                                    className="group relative aspect-square overflow-hidden rounded-md border bg-muted hover:ring-2 hover:ring-primary transition"
                                >
                                    <img
                                        src={`/uploads/${ev.ruta_archivo}`}
                                        alt={ev.categoria}
                                        className="w-full h-full object-cover group-hover:scale-105 transition"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-1.5 py-1">
                                        <span className="text-[9px] text-white font-medium">
                                            {CATEGORIA_LABEL[ev.categoria] ?? ev.categoria}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </Card>

            {selected && (
                <div
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
                    onClick={() => setSelected(null)}
                >
                    <img
                        src={`/uploads/${selected.ruta_archivo}`}
                        alt={selected.categoria}
                        className="max-w-full max-h-full object-contain rounded-lg"
                    />
                </div>
            )}
        </>
    );
}