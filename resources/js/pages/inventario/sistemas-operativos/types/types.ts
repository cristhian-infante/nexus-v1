export interface SistemaOperativo {
    id: number;
    nombre_mostrar: string;
    nombre: string;
    version: string | null;
    descripcion: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
    creador?: { name: string } | null;
    actualizador?: { name: string } | null;
    eliminador?: { name: string } | null;
}

