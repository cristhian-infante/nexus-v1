// resources/js/pages/software/hooks/use-tipo-software.ts
import { usePage } from '@inertiajs/react';
import { AppWindow, Monitor } from 'lucide-react';
import type { SlugSoftware, TipoMeta, TipoSoftware } from '../types';

const ICONOS: Record<TipoSoftware, typeof Monitor> = {
    sistema_operativo: Monitor,
    aplicacion: AppWindow,
};

export const permisoSoftware = (slug: SlugSoftware, accion: string) => `inventario.${slug}.${accion}`;

/**
 * Lee el tipo actual desde las props de la página, así los componentes
 * (columnas, cards, dialogs) no necesitan recibir el tipo por props.
 */
export function useTipoSoftware() {
    const { titulo, tipoActual, slug, etiqueta, arquitecturas, opcionesAplicacion } = usePage<TipoMeta>().props;

    return {
        titulo,
        tipoActual,
        slug,
        etiqueta,
        arquitecturas,
        opcionesAplicacion,
        Icono: ICONOS[tipoActual],
        permiso: (accion: string) => permisoSoftware(slug, accion),
    };
}
