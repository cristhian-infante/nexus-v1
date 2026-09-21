import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { MAX_FOTOS_POR_CATEGORIA, MAX_FOTOS_TOTAL, normalizarCategoria, TAMANO_MAXIMO_MB } from '../viewer/constants';

// ============================================================
//  TIPOS LOCALES (los que necesita el hook)
// ============================================================

export interface EvidenciaArchivo {
    id: string;
    file: File;
    preview: string;
    categoria: string;
    nota: string;
}

interface UseEvidenciasReturn {
    evidencias: EvidenciaArchivo[];
    setEvidencias: React.Dispatch<React.SetStateAction<EvidenciaArchivo[]>>;
    agregar: (files: FileList, categoria: string) => void;
    quitar: (id: string) => void;
    cambiarCategoria: (id: string, nuevaCategoria: string) => void;
    cambiarNota: (id: string, nota: string) => void;
    limpiar: () => void;
    conteoPorCategoria: (categoria: string) => number;
    espacioRestante: number;
    total: number;
}

export function useEvidenciasAsignacion(): UseEvidenciasReturn {
    const [evidencias, setEvidencias] = useState<EvidenciaArchivo[]>([]);

    const conteoPorCategoria = useCallback(
        (categoria: string) => evidencias.filter((e) => e.categoria === categoria).length,
        [evidencias]
    );

    const espacioRestante = MAX_FOTOS_TOTAL - evidencias.length;

    const agregar = useCallback(
        (files: FileList, categoria: string) => {
            // ✅ Normalizar categoría al entrar
            const catNorm = normalizarCategoria(categoria);

            const lista = Array.from(files);
            const disponibles = MAX_FOTOS_TOTAL - evidencias.length;
            const yaEnCat = evidencias.filter((e) => e.categoria === catNorm).length;
            const cupoCat = MAX_FOTOS_POR_CATEGORIA - yaEnCat;

            if (disponibles <= 0) {
                toast.error(`Máximo ${MAX_FOTOS_TOTAL} fotos por asignación`);
                return;
            }
            if (cupoCat <= 0) {
                toast.error(`La categoría ya tiene ${MAX_FOTOS_POR_CATEGORIA} fotos`);
                return;
            }

            const cupo = Math.min(disponibles, cupoCat);
            const validos: EvidenciaArchivo[] = [];

            for (const file of lista) {
                if (validos.length >= cupo) {
                    toast.warning(`Solo se agregaron ${cupo} foto(s) por límite`);
                    break;
                }
                if (!file.type.startsWith('image/')) {
                    toast.error(`${file.name} no es imagen`);
                    continue;
                }
                if (file.size > TAMANO_MAXIMO_MB * 1024 * 1024) {
                    toast.error(`${file.name} supera ${TAMANO_MAXIMO_MB} MB`);
                    continue;
                }

                validos.push({
                    id: crypto.randomUUID(),
                    file,
                    preview: URL.createObjectURL(file),
                    categoria: catNorm, // ✅ siempre normalizado
                    nota: '',
                });
            }

            if (validos.length > 0) {
                setEvidencias((prev) => [...prev, ...validos]);
                toast.success(`${validos.length} foto(s) agregada(s)`);
            }
        },
        [evidencias]
    );

    const quitar = useCallback((id: string) => {
        setEvidencias((prev) => {
            const objetivo = prev.find((e) => e.id === id);
            if (objetivo) URL.revokeObjectURL(objetivo.preview);
            return prev.filter((e) => e.id !== id);
        });
    }, []);

    const cambiarCategoria = useCallback((id: string, nuevaCategoria: string) => {
        // ✅ Normalizar categoría
        const catNorm = normalizarCategoria(nuevaCategoria);

        setEvidencias((prev) => {
            const actual = prev.find((e) => e.id === id);
            if (!actual || actual.categoria === catNorm) return prev;

            const count = prev.filter(
                (e) => e.categoria === catNorm && e.id !== id
            ).length;
            if (count >= MAX_FOTOS_POR_CATEGORIA) {
                toast.error(`Máximo ${MAX_FOTOS_POR_CATEGORIA} por categoría`);
                return prev;
            }
            return prev.map((e) =>
                e.id === id ? { ...e, categoria: catNorm } : e
            );
        });
    }, []);

    const cambiarNota = useCallback((id: string, nota: string) => {
        setEvidencias((prev) =>
            prev.map((e) => (e.id === id ? { ...e, nota } : e))
        );
    }, []);

    const limpiar = useCallback(() => {
        setEvidencias((prev) => {
            prev.forEach((e) => URL.revokeObjectURL(e.preview));
            return [];
        });
    }, []);

    return useMemo(
        () => ({
            evidencias,
            setEvidencias,
            agregar,
            quitar,
            cambiarCategoria,
            cambiarNota,
            limpiar,
            conteoPorCategoria,
            espacioRestante,
            total: evidencias.length,
        }),
        [
            evidencias,
            agregar,
            quitar,
            cambiarCategoria,
            cambiarNota,
            limpiar,
            conteoPorCategoria,
            espacioRestante,
        ]
    );
}