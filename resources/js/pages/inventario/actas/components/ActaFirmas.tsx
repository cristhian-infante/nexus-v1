// resources/js/pages/inventario/actas/components/ActaFirmas.tsx
import { Card } from '@/components/ui/card';
import { PenTool } from 'lucide-react';
import { Firma } from '../types/types';

interface Props {
    firmas: Firma[];
}

export function ActaFirmas({ firmas }: Props) {
    return (
        <Card className="overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 border-b">
                <PenTool className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold">Firmas</h3>
                <span className="ml-auto text-xs text-muted-foreground">
                    {firmas.length}
                </span>
            </div>

            <div className="p-4">
                {firmas.length === 0 ? (
                    <p className="text-xs text-muted-foreground text-center py-4">
                        Aún no hay firmas registradas
                    </p>
                ) : (
                    <div className="space-y-2">
                        {firmas.map((firma) => (
                            <div
                                key={firma.id}
                                className="border rounded-md p-2 bg-white dark:bg-slate-900"
                            >
                                {/* Fondo blanco forzado para la firma (necesario para contraste) */}
                                <div className="rounded bg-white p-2 flex items-center justify-center">
                                    <img
                                        src={`/uploads/${firma.ruta_imagen_firma}`}
                                        alt="Firma"
                                        className="w-full h-20 object-contain"
                                    />
                                </div>

                                <div className="mt-2 pt-2 border-t border-border">
                                    <p className="text-[11px] font-semibold text-foreground truncate">
                                        {firma.firmante?.nombres}{' '}
                                        {firma.firmante?.apellidos}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground">
                                        {new Date(firma.firmado_en).toLocaleString(
                                            'es-PE'
                                        )}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Card>
    );
}