import { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Eraser, PenLine } from 'lucide-react';

interface Props {
    value?: string | null;
    onChange: (base64: string | null) => void;
}

export function FirmaCanvas({ value, onChange }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [hasContent, setHasContent] = useState(false);

    // ─────────────────────────────────────────────
    //  INICIALIZAR CANVAS
    // ─────────────────────────────────────────────
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const ratio = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * ratio;
        canvas.height = rect.height * ratio;
        ctx.setTransform(1, 0, 0, 1, 0, 0); // reset
        ctx.scale(ratio, ratio);

        ctx.strokeStyle = '#111';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (value) {
            const img = new Image();
            img.onload = () => {
                ctx.drawImage(img, 0, 0, rect.width, rect.height);
                setHasContent(true);
            };
            img.src = value;
        } else {
            setHasContent(false);
        }
    }, [value]);

    // ─────────────────────────────────────────────
    //  COORDENADAS
    // ─────────────────────────────────────────────
    const getPos = (clientX: number, clientY: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();
        return {
            x: clientX - rect.left,
            y: clientY - rect.top,
        };
    };

    // ─────────────────────────────────────────────
    //  DIBUJAR (MOUSE)
    // ─────────────────────────────────────────────
    const startMouse = (e: React.MouseEvent) => {
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;
        setIsDrawing(true);
        const { x, y } = getPos(e.clientX, e.clientY);
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const drawMouse = (e: React.MouseEvent) => {
        if (!isDrawing) return;
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;
        const { x, y } = getPos(e.clientX, e.clientY);
        ctx.lineTo(x, y);
        ctx.stroke();
        setHasContent(true);
    };

    const endMouse = () => {
        if (!isDrawing) return;
        setIsDrawing(false);
        const canvas = canvasRef.current;
        if (canvas) onChange(canvas.toDataURL('image/png'));
    };

    // ─────────────────────────────────────────────
    //  DIBUJAR (TOUCH) — SIN preventDefault
    // ─────────────────────────────────────────────
    const startTouch = (e: React.TouchEvent) => {
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;
        setIsDrawing(true);
        const touch = e.touches[0];
        const { x, y } = getPos(touch.clientX, touch.clientY);
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const drawTouch = (e: React.TouchEvent) => {
        if (!isDrawing) return;
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;
        const touch = e.touches[0];
        const { x, y } = getPos(touch.clientX, touch.clientY);
        ctx.lineTo(x, y);
        ctx.stroke();
        setHasContent(true);
    };

    const endTouch = () => {
        if (!isDrawing) return;
        setIsDrawing(false);
        const canvas = canvasRef.current;
        if (canvas) onChange(canvas.toDataURL('image/png'));
    };

    // ─────────────────────────────────────────────
    //  LIMPIAR
    // ─────────────────────────────────────────────
    const limpiar = () => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Re-aplicar la escala
        const ratio = window.devicePixelRatio || 1;
        ctx.scale(ratio, ratio);
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        setHasContent(false);
        onChange(null);
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <PenLine className="h-4 w-4" />
                    Dibuja la firma en el recuadro
                </div>
                {hasContent && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={limpiar}
                        className="h-7 text-xs text-destructive hover:text-destructive"
                    >
                        <Eraser className="mr-1 h-3 w-3" />
                        Limpiar
                    </Button>
                )}
            </div>

            <div className="relative rounded-lg border-2 border-dashed bg-white overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-48 touch-none cursor-crosshair"
                    style={{ touchAction: 'none' }}
                    onMouseDown={startMouse}
                    onMouseMove={drawMouse}
                    onMouseUp={endMouse}
                    onMouseLeave={endMouse}
                    onTouchStart={startTouch}
                    onTouchMove={drawTouch}
                    onTouchEnd={endTouch}
                />

                {!hasContent && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <p className="text-sm text-muted-foreground/50 italic">
                            Firma aquí con el mouse o el dedo
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}