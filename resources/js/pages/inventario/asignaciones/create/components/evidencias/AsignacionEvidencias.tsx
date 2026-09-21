import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera } from 'lucide-react';
import { EvidenciaArchivo } from './hooks/use-evidencias-asignacion';
import { EvidenceUploadPanel } from './EvidenceUploadPanel';
import { EvidenceGroup } from './EvidenceGroup';
import { EvidenceViewer } from './viewer/EvidenceViewer';
import { MAX_FOTOS_TOTAL } from './viewer/constants';

interface Props {
    evidencias: EvidenciaArchivo[];
    onAgregar: (files: FileList, categoria: string) => void;
    onQuitar: (id: string) => void;
    onCambiarCategoria: (id: string, categoria: string) => void;
    onCambiarNota: (id: string, nota: string) => void;
    conteoPorCategoria: (categoria: string) => number;
}

export function AsignacionEvidencias({
    evidencias,
    onAgregar,
    onQuitar,
    onCambiarCategoria,
    onCambiarNota,
    conteoPorCategoria,
}: Props) {
    const [panelAbierto, setPanelAbierto] = useState(false);
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);

    const fotosParaViewer = evidencias.map((e) => ({
        id: e.id,
        url: e.preview,
        nombre: e.file.name,
        nota: e.nota,
        esPendiente: true,
        categoria: e.categoria,
    }));

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Camera className="h-4 w-4 text-muted-foreground" />
                    Evidencias
                    <span className="text-xs text-muted-foreground font-normal">
                        ({evidencias.length}/{MAX_FOTOS_TOTAL})
                    </span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {/* Panel de subida por categoría */}
                {panelAbierto ? (
                    <EvidenceUploadPanel
                        onSubir={(files, categoria) => {
                            onAgregar(files, categoria);
                            setPanelAbierto(false);
                        }}
                        onCancelar={() => setPanelAbierto(false)}
                        contarFotosPorCategoria={(cat) => conteoPorCategoria(cat)}
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setPanelAbierto(true)}
                        className="w-full flex items-center justify-center gap-2 rounded-lg border-2 border-dashed py-4 text-sm text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                        <Camera className="h-5 w-5" />
                        Agregar evidencia por categoría
                    </button>
                )}

                {/* Grupos por evento (aquí todas son ENTREGA) */}
                {evidencias.length > 0 && (
                    <EvidenceGroup
                        evento="ENTREGA"
                        contexto="asignacion"
                        fotos={evidencias.map((e) => ({
                            id: e.id,
                            categoria: e.categoria,
                            nota: e.nota,
                            preview: e.preview,
                            esPendiente: true,
                        }))}
                        onVerExistente={() => {}}
                        onVerPendiente={(id) => {
                            const idx = evidencias.findIndex((e) => e.id === id);
                            if (idx >= 0) setViewerIndex(idx);
                        }}
                        onReemplazarExistente={() => {}}
                        onReemplazarPendiente={() => {}}
                        onEliminarExistente={() => {}}
                        onEliminarPendiente={onQuitar}
                        onAgregar={() => setPanelAbierto(true)}
                    />
                )}

                {/* Visor */}
                <EvidenceViewer
                    foto={viewerIndex !== null ? fotosParaViewer[viewerIndex] : null}
                    fotos={fotosParaViewer}
                    indiceActual={viewerIndex ?? 0}
                    onClose={() => setViewerIndex(null)}
                    onCambiarFoto={setViewerIndex}
                    onNotaChange={(nota) => {
                        if (viewerIndex !== null) {
                            const ev = evidencias[viewerIndex];
                            if (ev) onCambiarNota(ev.id, nota);
                        }
                    }}
                    onReemplazar={() => {}}
                    onEliminar={() => {
                        if (viewerIndex !== null) {
                            const ev = evidencias[viewerIndex];
                            if (ev) {
                                onQuitar(ev.id);
                                setViewerIndex(null);
                            }
                        }
                    }}
                />
            </CardContent>
        </Card>
    );
}