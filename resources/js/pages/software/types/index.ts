export type TipoSoftware = 'sistema_operativo' | 'antivirus' | 'aplicacion';
export type SlugSoftware = 'sistemas-operativos' | 'antivirus' | 'aplicaciones';

export interface Software {
    id: number;
    tipo: TipoSoftware;
    nombre: string;
    nombre_mostrar: string | null;
    version: string;
    fabricante: string | null;
    arquitectura: string | null;
    descripcion: string | null;
    requiere_licencia: boolean;
    estado: boolean;
    licencias_count?: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creador?: { name: string } | null;
    actualizador?: { name: string } | null;
    eliminador?: { name: string } | null;
}

/**
 * Props comunes que envía SoftwareController::metaTipo() a todas las páginas de software.
 */
export type TipoMeta = {
    titulo: string;
    tipoActual: TipoSoftware;
    slug: SlugSoftware;
    etiqueta: string;
    arquitecturas: string[];
};
