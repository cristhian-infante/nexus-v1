// resources/js/pages/inventario/equipos/components/FilterFields.tsx
import type { FilterConfig } from '@/types/filters';


import { TipoActivo, Fabricante, Modelo, Empresa, Proveedor, Sede } from '../../types';

const ESTADOS = ['DISPONIBLE', 'ASIGNADO', 'RESERVADO', 'INOPERATIVO', 'MANTENIMIENTO', 'INACTIVO', 'BAJA'];

export const getFilterFields = ({
    tipoActivos,
    fabricantes,
    modelos,
    empresas,
    proveedores,
    sedes,
}: {
    tipoActivos: TipoActivo[];
    fabricantes: Fabricante[];
    modelos: Modelo[];
    empresas: Empresa[];
    proveedores: Proveedor[];
    sedes: Sede[];
}): FilterConfig[] => [
        { key: `tipo_activo_id`, label: 'Tipo', type: 'select', options: tipoActivos.map((t) => ({ label: t.nombre, value: String(t.id) })), placeholder: 'Todos los tipos' },
        { key: `fabricante_id`, label: 'Fabricante', type: 'select', options: fabricantes.map((f) => ({ label: f.nombre, value: String(f.id) })), placeholder: 'Todos los fabricantes' },
        { key: `modelo_id`, label: 'Modelo', type: 'select', options: modelos.map((m) => ({ label: m.nombre, value: String(m.id) })), placeholder: 'Todos los modelos' },
        { key: `empresa_id`, label: 'Empresa', type: 'select', options: empresas.map((e) => ({ label: e.razon_social, value: String(e.id) })), placeholder: 'Todas las empresas' },
        { key: `sede_id`, label: 'Sede', type: 'select', options: sedes.map((s) => ({ label: s.nombre, value: String(s.id) })), placeholder: 'Todas las sedes' },
        { key: `estado`, label: 'Estado', type: 'multiselect', options: ESTADOS.map((e) => ({ label: e, value: e })), placeholder: 'Seleccionar estados' },
    ];