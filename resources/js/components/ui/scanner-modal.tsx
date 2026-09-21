// resources/js/components/ui/scanner-modal.tsx
import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Camera, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BrowserMultiFormatReader, IScannerControls } from '@zxing/browser';

interface ScannerModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onScan: (result: string) => void;
    onError?: (error: string) => void;
}

export function ScannerModal({ open, onOpenChange, onScan, onError }: ScannerModalProps) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const controlsRef = useRef<IScannerControls | null>(null);

    useEffect(() => {
        if (open) {
            startScanner();
        } else {
            stopScanner();
        }
        return () => stopScanner();
    }, [open]);

    const startScanner = async () => {
        setLoading(true);
        setError(null);

        try {
            // Verificar soporte de cámara
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error('Tu dispositivo no soporta cámaras');
            }

            const reader = new BrowserMultiFormatReader();

            const videoInputDevices = await BrowserMultiFormatReader.listVideoInputDevices();

            if (videoInputDevices.length === 0) {
                throw new Error('No se encontraron cámaras en tu dispositivo');
            }

            // Usar la cámara trasera si está disponible
            const deviceId = videoInputDevices.find(device =>
                device.label.toLowerCase().includes('back') ||
                device.label.toLowerCase().includes('environment')
            )?.deviceId || videoInputDevices[0].deviceId;

            const controls = await reader.decodeFromVideoDevice(
                deviceId,
                videoRef.current!,
                (result, err) => {
                    if (result) {
                        const text = result.getText();
                        onScan(text);
                        onOpenChange(false);
                        stopScanner();
                    }
                    // El error es normal cuando no hay código visible
                    if (err && !err.message?.includes('NotFound')) {
                        console.error('Error de escaneo:', err);
                    }
                }
            );
            controlsRef.current = controls;

            setLoading(false);
        } catch (err: any) {
            const errorMsg = err.message || 'No se pudo iniciar la cámara';
            setError(errorMsg);
            setLoading(false);
            onError?.(errorMsg);
        }
    };

    const stopScanner = () => {
        if (controlsRef.current) {
            try {
                controlsRef.current.stop();
                controlsRef.current = null;
            } catch (e) {
                // Ignorar
            }
        }
        // Detener tracks de video manualmente
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    };

    return (
        <Dialog open={open} onOpenChange={(newOpen) => {
            if (!newOpen) stopScanner();
            onOpenChange(newOpen);
        }}>
            <DialogContent className="sm:max-w-[90vw] max-h-[90vh] p-0 overflow-hidden">
                <DialogHeader className="absolute top-0 left-0 right-0 z-10 flex flex-row items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
                    <DialogTitle className="text-white text-sm font-medium">
                        Escanear Código
                    </DialogTitle>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            stopScanner();
                            onOpenChange(false);
                        }}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </DialogHeader>

                <div className="relative bg-black aspect-square w-full">
                    <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        playsInline
                        muted
                    />

                    {/* Overlay con marco de escaneo */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="absolute inset-[20%]">
                            <div className="relative w-full h-full">
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-500" />
                                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-500" />
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-500" />
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-500" />
                                <div className="absolute left-[10%] right-[10%] h-[2px] bg-emerald-500/50 animate-scan-line" />
                            </div>
                        </div>
                        <p className="absolute bottom-8 left-0 right-0 text-center text-white/70 text-xs">
                            Alinea el código QR o código de barras en el marco
                        </p>
                    </div>

                    {loading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                            <Loader2 className="h-8 w-8 animate-spin text-white" />
                            <span className="ml-2 text-white text-sm">Iniciando cámara...</span>
                        </div>
                    )}

                    {error && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                            <div className="text-center text-white p-4">
                                <Camera className="h-8 w-8 mx-auto mb-2 text-red-400" />
                                <p className="text-sm">{error}</p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={startScanner}
                                    className="mt-3 text-white border-white/50 hover:bg-white/20"
                                >
                                    Reintentar
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}