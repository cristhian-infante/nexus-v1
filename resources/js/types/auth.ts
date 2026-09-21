export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    estado?: boolean;
    must_change_password?: boolean;
    persona_id?: number | null;
    persona?: PersonaResumen | null;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

/* @chisel-passkeys */
export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};
/* @end-chisel-passkeys */

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};

export type PersonaResumen = {
    id: number;
    tipo_documento: string | null;
    numero_documento: string | null;
    nombres: string;
    apellidos: string | null;
    correo: string | null;
    departamento: string | null;
    ciudad: string | null;
    pais: string | null;
    empresa: string | null;
    sede: string | null;
    cargo: string | null;
};