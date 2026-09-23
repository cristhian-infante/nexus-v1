// resources/js/pages/inventario/equipos/etiquetas/components/CodigoQR.tsx
import { useMemo } from 'react';
import { BarcodeFormat, EncodeHintType, QRCodeWriter } from '@zxing/library';

interface Props {
    texto: string;
    /** Tamaño CSS (ej. "22mm"). El QR es vectorial, así que se imprime nítido en cualquier tamaño. */
    tamano: string;
}

/**
 * QR vectorial (SVG) generado con @zxing/library, la misma librería del escáner.
 * Nivel de corrección M: tolera ~15% de daño (rayones o suciedad en la etiqueta).
 */
export function CodigoQR({ texto, tamano }: Props) {
    const { modulos, path } = useMemo(() => {
        const hints = new Map<EncodeHintType, unknown>([
            // 1 módulo de margen blanco + el padding de la etiqueta = zona de silencio suficiente para lectores
            [EncodeHintType.MARGIN, 1],
            [EncodeHintType.ERROR_CORRECTION, 'M'],
        ]);
        // Con ancho/alto 0 la matriz sale a escala 1: un "píxel" por módulo del QR
        const matriz = new QRCodeWriter().encode(texto, BarcodeFormat.QR_CODE, 0, 0, hints);
        const n = matriz.getWidth();

        let d = '';
        for (let y = 0; y < n; y++) {
            for (let x = 0; x < n; x++) {
                if (matriz.get(x, y)) d += `M${x} ${y}h1v1h-1z`;
            }
        }
        return { modulos: n, path: d };
    }, [texto]);

    return (
        <svg
            viewBox={`0 0 ${modulos} ${modulos}`}
            width={tamano}
            height={tamano}
            shapeRendering="crispEdges"
            role="img"
            aria-label={`Código QR de ${texto}`}
        >
            <path d={path} fill="#000" />
        </svg>
    );
}
