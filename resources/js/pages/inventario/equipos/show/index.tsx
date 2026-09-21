// resources/js/pages/inventario/equipos/show.tsx
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import AppLayout from '@/layouts/app-layout';
import { Equipo, Usuario } from '../types';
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
    usuarios: Usuario;
}

function ShowEquipo({ equipo, usuarios }: Props) {
    return (
        <>
            <Head title={`Equipo - ${equipo.etiqueta}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <ShowHeader equipo={equipo} />
                {/* Fila 1: Info + Especificaciones */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
                    <InformacionGeneral equipo={equipo} />
                    <EspecificacionesTecnicas equipo={equipo} />
                </div>

                {/* Fila 2: Compras + Configuraciones */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
                    <ComprasMantenimiento equipo={equipo} />
                    <Configuraciones equipo={equipo} usuarios={usuarios} />
                </div>

                {/* NUEVO: Evidencias - Ocupa todo el ancho */}
                <Evidencias equipo={equipo} />
                <EstadoHistorial historial={equipo.estado_historial ?? []} />
                <HistorialAsignaciones equipo={equipo} />
            </div>
        </>
    );
}

ShowEquipo.layout = (page: React.ReactNode) => {
    const pageProps = (page as any).props as Props;
    const equipo = pageProps?.equipo;
    const breadcrumbs = [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Equipos', href: inventario.equipos.index() },
        { title: equipo?.etiqueta || 'Detalle', href: '#' },
    ];

    return <AppLayout breadcrumbs={breadcrumbs}>{page}</AppLayout>;
};

export default ShowEquipo;