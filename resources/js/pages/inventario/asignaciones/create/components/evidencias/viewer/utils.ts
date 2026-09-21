import { TIPOS_VALIDOS, TAMANO_MAXIMO_MB } from './constants';
const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || '/uploads';

export const getImageUrl = (foto: any): string => {
    let ruta = typeof foto === 'string' ? foto : (foto?.ruta_archivo || foto?.ruta || foto?.url || foto?.path || foto?.src || foto?.image || foto?.preview || '');
    if (!ruta) return '';
    if (ruta.startsWith('http') || ruta.startsWith('data:') || ruta.startsWith('blob:')) return ruta;
    ruta = ruta.replace(/\/+/g, '/');
    if (ruta.startsWith('${UPLOADS_URL}') || ruta.startsWith('/')) return ruta;
    return `${UPLOADS_URL}/${ruta}`;
};

export const validarArchivo = (archivo: File): string | null => {
    if (!TIPOS_VALIDOS.includes(archivo.type)) return `Formato no soportado: ${archivo.name}`;
    if (archivo.size > TAMANO_MAXIMO_MB * 1024 * 1024) return `${archivo.name} excede ${TAMANO_MAXIMO_MB}MB`;
    return null;
};

export const normalizarCategoria = (cat: string): string => cat.toUpperCase().replace(/ /g, '_');
export const normalizarEvento = (ev: string): string => ev.toUpperCase().replace(/ /g, '_');