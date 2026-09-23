// resources/js/pages/inventario/equipos/components/etiquetas/EtiquetaEquipo.tsx
import { cn } from '@/lib/utils';
import { CodigoQR } from './CodigoQR';

export interface EquipoEtiqueta {
    etiqueta: string;
    numero_serie: string | null;
    tipo: string | null;
    modelo: string | null;
    empresa: { razon_social: string; logo_url: string | null } | null;
}

export interface TamanoEtiqueta {
    id: string;
    nombre: string;
    ancho: number; // mm
    alto: number; // mm
}

// El primero es el tamaño por defecto. 62×29 = cinta Brother QL DK-11209 (la que usa TI).
export const TAMANOS_ETIQUETA: TamanoEtiqueta[] = [
    { id: '62x29', nombre: '62 × 29 mm', ancho: 62, alto: 29 },
    { id: '60x30', nombre: '60 × 30 mm', ancho: 60, alto: 30 },
    { id: '50x25', nombre: '50 × 25 mm', ancho: 50, alto: 25 },
];

/**
 * Etiqueta física del equipo. El texto del código y el QR salen del MISMO dato (equipo.etiqueta),
 * así no pueden quedar distintos. El QR contiene solo la etiqueta: es lo que espera el escáner
 * de la app (index de equipos → abre el detalle).
 */
export function EtiquetaEquipo({
    equipo,
    tamano,
    className,
}: {
    equipo: EquipoEtiqueta;
    tamano: TamanoEtiqueta;
    className?: string;
}) {
    // Las medidas base están pensadas para 60×30 mm. Se escala por el lado más ajustado para que
    // nada se salga en etiquetas con otra proporción (ej. 62×29): el alto sobrante no existe y el
    // ancho sobrante lo aprovecha la columna de texto.
    const s = Math.min(tamano.ancho / 60, tamano.alto / 30);
    const mm = (valor: number) => `${(valor * s).toFixed(2)}mm`;

    const padding = 1.8;
    const banda = 3.2;
    const separacionBanda = 1.2;
    // El QR ocupa todo el alto disponible (medido en mm reales, no escalados)
    const qr = (tamano.alto - (padding * 2 + banda + separacionBanda) * s) / s;
    // El tamaño del código está pensado para 10 caracteres (ej. OSFCMP0010); si es más largo se reduce para no salirse
    const fuenteCodigo = 4.6 * Math.min(1, 10 / Math.max(equipo.etiqueta.length, 1));

    return (
        <div
            className={cn('etiqueta relative flex shrink-0 flex-col overflow-hidden bg-white text-black', className)}
            style={{ width: `${tamano.ancho}mm`, height: `${tamano.alto}mm`, padding: mm(padding), fontFamily: 'Arial, Helvetica, sans-serif' }}
        >
            <div className="flex min-h-0 flex-1" style={{ gap: mm(1.6) }}>
                {/* Datos */}
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-center" style={{ height: mm(5.6) }}>
                        {equipo.empresa?.logo_url ? (
                            <img
                                src={equipo.empresa.logo_url}
                                alt={equipo.empresa.razon_social}
                                className="max-w-full object-contain object-left"
                                style={{ maxHeight: mm(5.6) }}
                            />
                        ) : (
                            <span className="truncate font-bold uppercase" style={{ fontSize: mm(2.4) }}>
                                {equipo.empresa?.razon_social ?? ''}
                            </span>
                        )}
                    </div>

                    <div className="min-w-0">
                        <div className="font-semibold uppercase leading-none" style={{ fontSize: mm(1.9) }}>
                            Código
                        </div>
                        <div className="whitespace-nowrap font-extrabold leading-tight tracking-tight" style={{ fontSize: mm(fuenteCodigo) }}>
                            {equipo.etiqueta}
                        </div>
                    </div>

                    <div className="min-w-0 leading-tight">
                        <div className="truncate font-bold uppercase" style={{ fontSize: mm(2.4) }}>
                            {equipo.tipo ?? 'Sin tipo'}
                        </div>
                        <div className="truncate" style={{ fontSize: mm(1.9) }}>
                            {equipo.numero_serie ? `S/N: ${equipo.numero_serie}` : equipo.modelo ?? ''}
                        </div>
                    </div>
                </div>

                {/* QR */}
                <div className="flex shrink-0 items-center">
                    <CodigoQR texto={equipo.etiqueta} tamano={mm(qr)} />
                </div>
            </div>

            {/* Banda de seguridad */}
            <div
                className="flex shrink-0 items-center justify-center border border-black font-bold uppercase tracking-widest"
                style={{
                    height: mm(banda),
                    marginTop: mm(separacionBanda),
                    fontSize: mm(1.9),
                    backgroundImage: 'radial-gradient(#000 0.6px, transparent 0.6px)',
                    backgroundSize: `${mm(0.9)} ${mm(0.9)}`,
                }}
            >
                <span className="bg-white px-[1.5mm]">No remover</span>
            </div>
        </div>
    );
}
