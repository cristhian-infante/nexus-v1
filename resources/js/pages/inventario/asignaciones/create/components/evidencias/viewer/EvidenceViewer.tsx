
// viewer/EvidenceViewer.tsx

import { useEffect, useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

import { EvidenceViewerHeader } from './EvidenceViewerHeader';
import { EvidenceViewerImage } from './EvidenceViewerImage';
import { EvidenceViewerInfo } from './EvidenceViewerInfo';
import { EvidenceViewerActions } from './EvidenceViewerActions';
import { EvidenceViewerThumbnails } from './EvidenceViewerThumbnails';
import { FotoParaVer } from '@/pages/inventario/asignaciones/types';


interface Props {
    foto: FotoParaVer | null;
    onClose: () => void;
    indiceActual: number;
    fotos: FotoParaVer[];
    onCambiarFoto: (index: number) => void;
    onNotaChange: (nota: string) => void;
    onReemplazar: () => void;
    onEliminar: () => void;
}

export function EvidenceViewer({
    foto,
    onClose,
    indiceActual,
    fotos,
    onCambiarFoto,
    onNotaChange,
    onReemplazar,
    onEliminar,
}: Props) {
    const [zoom, setZoom] = useState(1);
    const [fotoVisible, setFotoVisible] = useState<FotoParaVer | null>(foto);

    /**
     * Sincroniza la foto visible cuando el padre cambia
     * la foto seleccionada.
     */
    useEffect(() => {
        setFotoVisible(foto);
        setZoom(1);
    }, [foto]);

    /**
     * Navegación normal.
     */
    const navegar = (nuevoIndex: number) => {
        if (nuevoIndex < 0 || nuevoIndex >= fotos.length) {
            return;
        }

        setZoom(1);
        setFotoVisible(fotos[nuevoIndex]);
        onCambiarFoto(nuevoIndex);
    };

    /**
     * Elimina la foto actual.
     *
     * IMPORTANTE:
     * No intentamos obtener la nueva lista inmediatamente después
     * de onEliminar(), porque el estado del padre todavía no se ha
     * actualizado.
     */
    const manejarEliminar = () => {
        if (!fotoVisible) {
            return;
        }

        const fotoEliminada = fotoVisible;

        // Guardamos el índice actual ANTES de eliminar.
        const indiceEliminado = indiceActual;

        // Determinamos qué foto mostrar usando la lista actual.
        const fotosRestantes = fotos.filter((foto) => {
            if (fotoEliminada.esPendiente) {
                return foto.id !== fotoEliminada.id;
            }

            return foto.idExistente !== fotoEliminada.idExistente;
        });

        // Primero ejecutamos la eliminación real.
        onEliminar();

        /**
         * Si no quedan fotos, cerramos el visor.
         */
        if (fotosRestantes.length === 0) {
            setFotoVisible(null);
            onClose();
            return;
        }

        /**
         * Después de eliminar:
         *
         * - Si eliminamos una foto que NO era la última,
         *   mostramos la que estaba después.
         *
         * - Si eliminamos la última,
         *   mostramos la anterior.
         */
        let nuevoIndice = indiceEliminado;

        if (nuevoIndice >= fotosRestantes.length) {
            nuevoIndice = fotosRestantes.length - 1;
        }

        const siguienteFoto = fotosRestantes[nuevoIndice];

        if (!siguienteFoto) {
            setFotoVisible(null);
            onClose();
            return;
        }

        setZoom(1);
        setFotoVisible(siguienteFoto);

        /**
         * Muy importante:
         * actualizamos el índice del padre usando el índice
         * que tendrá la foto después de eliminar.
         */
        onCambiarFoto(nuevoIndice);
    };

    if (!fotoVisible) {
        return null;
    }

    return (
        <Dialog
            open={!!fotoVisible}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
        >
            <DialogContent
                showCloseButton={false}
                className="
                    !max-w-[55vw]
                    !w-[55vw]
                    !h-[60vh]
                    !max-h-[60vh]
                    !p-0
                    !bg-white
                    !overflow-hidden
                    !rounded-xl
                "
            >
                <div className="flex h-full flex-col">

                    <EvidenceViewerHeader
                        titulo={`Evidencia ${indiceActual + 1} de ${fotos.length} `}
                        onClose={onClose}
                        onPrev={() => navegar(indiceActual - 1)}
                        onNext={() => navegar(indiceActual + 1)}
                        onReemplazar={onReemplazar}
                        onEliminar={manejarEliminar}
                    />

                    <div className="flex flex-1 min-h-0">

                        {/* VISOR */}
                        <div className="flex-[3] bg-black flex flex-col min-h-0">

                            <div className="flex-1 min-h-0 relative overflow-hidden">
                                <EvidenceViewerImage
                                    src={fotoVisible.url}
                                    zoom={zoom}
                                    setZoom={setZoom}
                                />
                            </div>

                            {/* MINIATURAS */}
                            <div className="flex-shrink-0 p-3 bg-black/80">
                                <EvidenceViewerThumbnails
                                    fotos={fotos}
                                    currentIndex={indiceActual}
                                    onSelect={(idx) => navegar(idx)}
                                />
                            </div>
                        </div>

                        {/* INFORMACIÓN */}
                        <div
                            className="
                                w-[25%]
                                min-w-[240px]
                                max-w-[320px]
                                border-l
                                bg-white
                                flex
                                flex-col
                                overflow-y-auto
                            "
                        >
                            <EvidenceViewerInfo
                                foto={fotoVisible}
                                onNotaChange={onNotaChange}
                            />

                            <EvidenceViewerActions
                                onReemplazar={onReemplazar}
                                onEliminar={manejarEliminar}
                            />
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
