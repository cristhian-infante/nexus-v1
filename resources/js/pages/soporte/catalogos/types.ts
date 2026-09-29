// resources/js/pages/soporte/catalogos/types.ts
export type Opcion = { value: string; label: string };

export type Categoria = {
    id: number;
    nombre: string;
    descripcion: string | null;
    grupo: 'soporte' | 'apps';
    grupo_etiqueta: string;
    pregunta: 'modulo_siga' | 'aplicacion' | null;
    pregunta_etiqueta: string | null;
    prioridad_defecto: string;
    prioridad_etiqueta: string;
    icono: string;
    orden: number;
    estado: boolean;
    tickets_count: number;
};

export type Modulo = {
    id: number;
    nombre: string;
    estado: boolean;
    tickets_count: number;
};

export type Aplicacion = {
    id: number;
    nombre: string;
    descripcion: string | null;
    plataforma: 'web' | 'movil' | 'ambas';
    responsable_id: number | null;
    responsable: string | null;
    orden: number;
    estado: boolean;
    tickets_count: number;
};

export type OpcionesCatalogo = {
    grupos: Opcion[];
    preguntas: Opcion[];
    prioridades: Opcion[];
    iconos: string[];
    plataformas: Opcion[];
    responsables: Opcion[];
};

export type CatalogosProps = {
    categorias: Categoria[];
    modulos: Modulo[];
    aplicaciones: Aplicacion[];
    opciones: OpcionesCatalogo;
};
