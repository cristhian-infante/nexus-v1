export interface FirmaUsuario {
    id: number;
    user_id: number;
    ruta_imagen: string;
    url: string | null;
    nombre_mostrar: string;
    cargo: string | null;
    email_contacto: string | null;
    notas: string | null;
    activo: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;

    user?: { id: number; name: string; email: string } | null;
    creador?: { id: number; name: string } | null;
    actualizador?: { id: number; name: string } | null;
    eliminador?: { id: number; name: string } | null;
}

export interface UsuarioDisponible {
    id: number;
    name: string;
    email: string;
}