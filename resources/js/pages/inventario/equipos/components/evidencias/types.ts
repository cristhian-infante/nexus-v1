export type Categoria = 'FRONTAL' | 'TRASERA' | 'LATERAL' | 'TECLADO' | 'PANTALLA' | 'NUMERO_SERIE' | 'DEFECTO' | 'OTRO';
export type Evento = 'REGISTRO_INICIAL' | 'ENTREGA' | 'DEVOLUCION' | 'MANTENIMIENTO' | 'BAJA' | 'INSPECCION';

export interface FotoPendiente {
    id: string;
    archivo: File;
    preview: string;
    categoria: Categoria;
    evento: Evento;
    nota: string;
}

export interface FotoExistente {
    id: number | string;
    ruta_archivo?: string;
    ruta?: string;
    url?: string;
    preview?: string;
    archivo?: File;
    nombre?: string;
    categoria: Categoria;
    evento: Evento;
    nota?: string | null;
    eliminada?: boolean;
    created_at?: string;
}

export interface FotoParaVer {
    url: string;
    nombre: string;
    nota: string;
    esPendiente: boolean;
    id?: string;
    idExistente?: number;
    categoria?: Categoria;
    evento?: Evento;
    fecha?: string;
    estado?: string;
}