// resources/js/pages/software/hooks/use-tipo-software.ts
import { usePage } from '@inertiajs/react';
import { AppWindow, Monitor, Shield } from 'lucide-react';
import type { SlugSoftware, TipoMeta, TipoSoftware } from '../types';

const ICONOS: Record<TipoSoftware, typeof Shield> = {
    sistema_operativo: Monitor,
    antivirus: Shield,
    aplicacion: AppWindow,
};

export const permisoSoftware = (slug: SlugSoftware, accion: string) => `inventario.${slug}.${accion}`;

/**
 * Lee el tipo actual desde las props de la página, así los componentes
 * (columnas, cards, dialogs) no necesitan recibir el tipo por props.
 */
export function useTipoSoftware() {
    const { titulo, tipoActual, slug, etiqueta, arquitecturas } = usePage<TipoMeta>().props;

    return {
        titulo,
        tipoActual,
        slug,
        etiqueta,
        arquitecturas,
        Icono: ICONOS[tipoActual],
        permiso: (accion: string) => permisoSoftware(slug, accion),
    };
}
