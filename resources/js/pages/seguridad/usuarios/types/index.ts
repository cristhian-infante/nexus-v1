export interface Role {
    id: number;
    name: string;
    label?: string;
}

export interface SelectOption {
    id: number;
    nombre: string;
}

export interface Persona {
    id: number;
    tipo_documento: string | null;
    numero_documento: string | null;
    nombres: string;
    apellidos: string | null;
    correo: string | null;
    empresa_id: number | null;
    sede_id: number | null;
    cargo_id: number | null;
    departamento: string | null;
    ciudad: string | null;
    pais: string | null;
    empresa?: { id: number; razon_social: string } | null;
    sede?: { id: number; nombre: string } | null;
    cargo?: { id: number; nombre: string } | null;
}

export interface Usuario {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    estado: boolean;
    persona_id: number | null;
    must_change_password: boolean;
    password_changed_at: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;

    persona?: Persona | null;
    roles?: Role[];
    creador?: { name: string } | null;
    actualizador?: { name: string } | null;
    eliminador?: { name: string } | null;
}