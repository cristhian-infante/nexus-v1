export type TipoSoftware = 'sistema_operativo' | 'aplicacion';
export type SlugSoftware = 'sistemas-operativos' | 'aplicaciones';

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
    // Ficha de la aplicación (solo tipo aplicacion)
    es_antivirus: boolean;
    criticidad: string | null;
    tipo_aplicacion: string | null;
    ciclo_vida: string | null;
    stack_front: string | null;
    stack_back: string | null;
    stack_db: string | null;
    infraestructura: string | null;
    mecanismo_despliegue: string | null;
    repositorio_url: string | null;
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
    opcionesAplicacion: OpcionesAplicacion | null;
};

/** Catálogos de la ficha de aplicación: { valor: etiqueta } */
export type OpcionesAplicacion = {
    criticidades: Record<string, string>;
    tipos: Record<string, string>;
    ciclosVida: Record<string, string>;
    infraestructuras: Record<string, string>;
    despliegues: Record<string, string>;
};
