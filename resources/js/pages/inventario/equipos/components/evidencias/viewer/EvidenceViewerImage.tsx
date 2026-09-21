// viewer/EvidenceViewerImage.tsx
import { useState, useRef, useEffect } from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
    src: string;
    zoom: number;
    setZoom: (z: number) => void;
}

export function EvidenceViewerImage({ src, zoom, setZoom }: Props) {
    // Si el zoom está en 1, la posición siempre es 0,0 (centrado)
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    // Cuando el zoom vuelve a 1, la imagen se centra automáticamente
    useEffect(() => {
        if (zoom === 1) {
            setPosition({ x: 0, y: 0 });
        }
    }, [zoom]);

    // Manejar rueda del mouse para zoom (mínimo 1, máximo 3)
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            // 🔥 NO PERMITIR BAJAR DE 1
            setZoom(Math.max(1, Math.min(3, zoom + delta)));
        };

        container.addEventListener('wheel', onWheel, { passive: false });

        return () => {
            container.removeEventListener('wheel', onWheel);
        };
    }, [zoom, setZoom]);

    // Manejar arrastre: SOLO si el zoom es mayor a 1
    const handleMouseDown = (e: React.MouseEvent) => {
        if (zoom <= 1) return; // No arrastrar si no hay zoom
        setIsDragging(true);
        setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        setPosition({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y,
        });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    return (
        <>
            {/* Controles de zoom a la derecha */}
            <div className="absolute right-4 top-4 z-20 flex flex-col gap-2">
                <Button variant="secondary" size="icon" className="h-9 w-9 rounded-full bg-white shadow" onClick={() => setZoom(Math.min(3, zoom + 0.2))}>
                    <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" className="h-9 w-9 rounded-full bg-white shadow" onClick={() => setZoom(Math.max(1, zoom - 0.2))}>
                    <ZoomOut className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" className="h-9 w-9 rounded-full bg-white shadow" onClick={() => setZoom(1)}>
                    <Maximize2 className="h-4 w-4" />
                </Button>
            </div>

            {/* Imagen: Lógica de zoom y arrastre */}
            <div
                ref={containerRef}
                className="absolute inset-0 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                <img
                    src={src}
                    alt=""
                    className="max-w-full max-h-full object-contain transition-transform duration-75"
                    style={{
                        transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
                        transformOrigin: 'center center',
                    }}
                    draggable={false}
                />
            </div>

            {/* Texto de ayuda (visible solo si no hay zoom) */}
            <div className="absolute bottom-4 left-4 z-10 bg-black/70 text-white text-xs px-3 py-1 rounded-lg">
                {zoom > 1 ? 'Arrastra para mover' : 'Rueda del mouse para zoom'}
            </div>
        </>
    );
}