// resources/js/pages/inventario/equipos/edit/[id].tsx
import { dashboard } from "@/routes";
import inventario from "@/routes/inventario";
import { EquipoForm } from "../components/EquipoForm";
import type { OpcionSoftware } from "../types";

interface EditEquipoProps {
    equipo: any;
    tipoActivos: any[];
    fabricantes: any[];
    modelos: any[];
    proveedores: any[];
    empresas: any[];
    sedes: any[];
    antivirus: OpcionSoftware[];
    sistemasOperativos: OpcionSoftware[];
    aplicaciones: OpcionSoftware[];
}

export default function EditEquipo({
    equipo,
    tipoActivos,
    fabricantes,
    modelos,
    proveedores,
    empresas,
    sedes,
    antivirus,
    sistemasOperativos,
    aplicaciones
}: EditEquipoProps) {
    return (
        <EquipoForm
            equipo={equipo}
            tipoActivos={tipoActivos}
            fabricantes={fabricantes}
            modelos={modelos}
            proveedores={proveedores}
            empresas={empresas}
            sedes={sedes}
            antivirus={antivirus}
            sistemasOperativos={sistemasOperativos}
            aplicaciones={aplicaciones}
            isEdit={true}
        />
    );
}

EditEquipo.layout = {
    breadcrumbs: [
        { label: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Equipos', href: inventario.equipos.index() },
        { title: 'Editar' },
    ]
};