// resources/js/pages/soporte/catalogos/Index.tsx
import { Head } from '@inertiajs/react';
import { AppWindow, Clock, Database, MapPin, Tags, Users } from 'lucide-react';
import { dashboard } from '@/routes';
import catalogos from '@/routes/soporte/catalogos';
import tickets from '@/routes/soporte/tickets';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CatalogosProps } from './types';
import { AplicacionesTab } from './components/AplicacionesTab';
import { CategoriasTab } from './components/CategoriasTab';
import { ModulosTab } from './components/ModulosTab';
import { TecnicosTab } from './components/TecnicosTab';
import { TiemposTab } from './components/TiemposTab';
import { ZonasTab } from './components/ZonasTab';

export default function CatalogosIndex({
    categorias,
    modulos,
    aplicaciones,
    opciones,
    zonas,
    sedes,
    tecnicos,
    slas,
}: CatalogosProps) {
    const sinCobertura = tecnicos.filter((t) => !t.configurado).length;

    // Dos familias: lo que el usuario elige al reportar, y cómo se reparte y mide la atención
    const pestanas = [
        {
            valor: 'categorias',
            titulo: 'Categorías',
            icono: Tags,
            extra: categorias.length,
        },
        {
            valor: 'modulos',
            titulo: 'Módulos SIGA',
            icono: Database,
            extra: modulos.length,
        },
        {
            valor: 'aplicaciones',
            titulo: 'Aplicaciones',
            icono: AppWindow,
            extra: aplicaciones.length,
        },
        {
            valor: 'zonas',
            titulo: 'Zonas y sedes',
            icono: MapPin,
            extra: zonas.length,
        },
        {
            valor: 'tecnicos',
            titulo: 'Técnicos',
            icono: Users,
            extra: sinCobertura
                ? `${sinCobertura} sin cobertura`
                : tecnicos.length,
        },
        { valor: 'tiempos', titulo: 'Tiempos', icono: Clock, extra: null },
    ];

    return (
        <>
            <Head title="Catálogos de soporte" />
            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto rounded-xl p-4 md:p-6">
                <div>
                    <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                        Mesa de ayuda
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Catálogos de soporte
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Qué elige el usuario al reportar, cómo se reparten los
                        tickets y en cuánto tiempo se atienden. Los cambios
                        aplican al instante.
                    </p>
                </div>

                <Tabs defaultValue="categorias" className="gap-4">
                    <TabsList className="h-auto w-full flex-wrap justify-start sm:w-auto">
                        {pestanas.map(
                            ({ valor, titulo, icono: Icono, extra }) => (
                                <TabsTrigger
                                    key={valor}
                                    value={valor}
                                    className="gap-1.5"
                                >
                                    <Icono className="size-4" />
                                    {titulo}
                                    {extra !== null && (
                                        <span
                                            className={
                                                typeof extra === 'string'
                                                    ? 'rounded-full bg-amber-100 px-1.5 text-[11px] text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                                    : 'rounded-full bg-muted px-1.5 text-[11px] text-muted-foreground tabular-nums'
                                            }
                                        >
                                            {extra}
                                        </span>
                                    )}
                                </TabsTrigger>
                            ),
                        )}
                    </TabsList>

                    <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
                        <TabsContent value="categorias" className="mt-0">
                            <CategoriasTab
                                categorias={categorias}
                                opciones={opciones}
                            />
                        </TabsContent>
                        <TabsContent value="modulos" className="mt-0">
                            <ModulosTab modulos={modulos} />
                        </TabsContent>
                        <TabsContent value="aplicaciones" className="mt-0">
                            <AplicacionesTab
                                aplicaciones={aplicaciones}
                                opciones={opciones}
                            />
                        </TabsContent>
                        <TabsContent value="zonas" className="mt-0">
                            <ZonasTab zonas={zonas} sedes={sedes} />
                        </TabsContent>
                        <TabsContent value="tecnicos" className="mt-0">
                            <TecnicosTab
                                tecnicos={tecnicos}
                                zonas={zonas}
                                categorias={categorias}
                            />
                        </TabsContent>
                        <TabsContent value="tiempos" className="mt-0">
                            <TiemposTab slas={slas} />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </>
    );
}

CatalogosIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Mesa de ayuda', href: tickets.index() },
        { title: 'Catálogos', href: catalogos.index() },
    ],
};
