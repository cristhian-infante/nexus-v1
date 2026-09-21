export interface Modelo {
    id: number,
    tipo_activo_id: number,
    fabricante_id: number,
    nombre: string,
    estado: boolean,
    cpu: string | null,
    ram_gb: number | null,
    tipo_disco_duro: string | null,
    disco_duro_gb: number | null,
    ssd_gb: number | null,
    gpu: string | null,
    motherboard: string | null,
    created_at: string,
    updated_at: string,
    deleted_at: string | null,
    creado_por: number | null,
    actualizado_por: number | null,
    eliminado_por: number | null,
    creador: { name: string } | null,
    actualizador: { name: string } | null,
    eliminador?: { name: string } | null,
    fabricante: {
        id: number,
        nombre: string
    },
    tipo_activo: {
        id: number,
        nombre: string
    }
}