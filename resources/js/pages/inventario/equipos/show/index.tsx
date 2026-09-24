// resources/js/pages/inventario/equipos/show/index.tsx
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { Equipo } from '../types';
import ShowHeader from './components/ShowHeader';
import InformacionGeneral from './components/InformacionGeneral';
import EspecificacionesTecnicas from './components/EspecificacionesTecnicas';
import ComprasMantenimiento from './components/ComprasMantenimiento';
import Configuraciones from './components/Configuraciones';
import Evidencias from './components/Evidencias';
import HistorialAsignaciones from './components/HistorialAsignaciones';
import { EstadoHistorial } from './components/EstadoHistorial';

interface Props {
    equipo: Equipo;
}

export default function ShowEquipo({ equipo }: Props) {
    return (
        <>
            <Head title={`Equipo - ${equipo.etiqueta}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <ShowHeader equipo={equipo} />

                <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2">
                    <InformacionGeneral equipo={equipo} />
                    <EspecificacionesTecnicas equipo={equipo} />
                </div>

                <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2">
                    <ComprasMantenimiento equipo={equipo} />
                    <Configuraciones equipo={equipo} />
                </div>

                <Evidencias equipo={equipo} />
                <EstadoHistorial historial={equipo.estado_historial ?? []} />
                <HistorialAsignaciones equipo={equipo} />
            </div>
        </>
    );
}

ShowEquipo.layout = (props: Props) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Equipos', href: inventario.equipos.index() },
        { title: props.equipo?.etiqueta || 'Detalle', href: '#' },
    ],
});
