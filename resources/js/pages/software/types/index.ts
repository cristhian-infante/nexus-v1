export type TipoSoftware = 'sistema_operativo' | 'antivirus' | 'aplicacion';
export interface Software {
    id: number;
    nombre: string;
    version: string;
    tipo: TipoSoftware;
    descripcion?: string;
}
export interface SoftwareList {
    items: Software[];
    titulo: string;
    tipoActual: TipoSoftware;
}