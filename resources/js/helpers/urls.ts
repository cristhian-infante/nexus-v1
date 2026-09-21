const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || '/uploads';

export const getImageUrl = (ruta: string | null): string | null => {
    if (!ruta) return null;
    if (ruta.startsWith('http')) return ruta;
    return `${UPLOADS_URL}/${ruta}`;
};