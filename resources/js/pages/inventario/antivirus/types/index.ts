export interface Antivirus {
    id: number;
    nombre: string;
    version: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creador?: { name: string } | null;
    actualizador?: { name: string } | null;
    eliminador?: { name: string } | null;
}

