// resources/js/pages/dashboard/show.tsx
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { ShowHeader } from './components/show/ShowHeader';
import { InformacionGeneral } from './components/show/InformacionGeneral';
import { EspecificacionesTecnicas } from './components/show/EspecificacionesTecnicas';
import { UbicacionRed } from './components/show/UbicacionRed';
import { HistorialAsignaciones } from './components/show/HistorialAsignaciones';
import Evidencias from './components/show/Evidencias';
import type { DashboardShowProps } from './types';

export default function DashboardShow({ equipo, usuario_actual }: DashboardShowProps) {
    return (
        <>
            <Head title={`Equipo - ${equipo.etiqueta}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <ShowHeader equipo={equipo} />

                {/* Grid de 3 columnas: solo las 3 cards informativas */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <InformacionGeneral equipo={equipo} />
                    <EspecificacionesTecnicas equipo={equipo} />
                    <UbicacionRed equipo={equipo} />
                </div>

                <Evidencias equipo={equipo} />

                <HistorialAsignaciones equipo={equipo} usuarioActual={usuario_actual} />
            </div>
        </>
    );
}

DashboardShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Equipo', href: '#' },
    ],
};