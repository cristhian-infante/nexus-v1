// resources/js/pages/inventario/equipos/components/FilterFields.tsx
import type { FilterConfig } from '@/types/filters';
import { TipoActivo, Fabricante, Modelo, Empresa, Proveedor, Sede } from '../../types';
import { OPCIONES_MODALIDAD_ADQUISICION, OPCIONES_ESTADO_EQUIPO } from '../constants/estado-equipo';

export const getFilterFields = ({
    tipoActivos,
    fabricantes,
    modelos,
    empresas,
    sedes,
}: {
    tipoActivos: TipoActivo[];
    fabricantes: Fabricante[];
    modelos: Modelo[];
    empresas: Empresa[];
    proveedores: Proveedor[];
    sedes: Sede[];
}): FilterConfig[] => [
        // Todos de selección múltiple; el backend los recibe como "3,7" (EquipoService::valoresFiltro)
        { key: `tipo_activo_id`, label: 'Tipo', type: 'multiselect', options: tipoActivos.map((t) => ({ label: t.nombre, value: String(t.id) })), placeholder: 'Todos los tipos' },
        { key: `fabricante_id`, label: 'Fabricante', type: 'multiselect', options: fabricantes.map((f) => ({ label: f.nombre, value: String(f.id) })), placeholder: 'Todos los fabricantes' },
        { key: 'modalidad_adquisicion', label: 'Modalidad', type: 'multiselect', options: OPCIONES_MODALIDAD_ADQUISICION, placeholder: 'Todas las modalidades' },
        { key: `modelo_id`, label: 'Modelo', type: 'multiselect', options: modelos.map((m) => ({ label: m.nombre, value: String(m.id) })), placeholder: 'Todos los modelos' },
        { key: `empresa_id`, label: 'Empresa', type: 'multiselect', options: empresas.map((e) => ({ label: e.razon_social, value: String(e.id) })), placeholder: 'Todas las empresas' },
        { key: `sede_id`, label: 'Sede', type: 'multiselect', options: sedes.map((s) => ({ label: s.nombre, value: String(s.id) })), placeholder: 'Todas las sedes' },
        { key: `estado`, label: 'Estado', type: 'multiselect', options: OPCIONES_ESTADO_EQUIPO, placeholder: 'Seleccionar estados' },
    ];