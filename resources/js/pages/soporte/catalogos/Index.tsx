// resources/js/pages/soporte/catalogos/Index.tsx
import { Head } from '@inertiajs/react';
import { AppWindow, Database, Tags } from 'lucide-react';
import { dashboard } from '@/routes';
import catalogos from '@/routes/soporte/catalogos';
import tickets from '@/routes/soporte/tickets';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CatalogosProps } from './types';
import { AplicacionesTab } from './components/AplicacionesTab';
import { CategoriasTab } from './components/CategoriasTab';
import { ModulosTab } from './components/ModulosTab';

export default function CatalogosIndex({
    categorias,
    modulos,
    aplicaciones,
    opciones,
}: CatalogosProps) {
    const pestanas = [
        {
            valor: 'categorias',
            titulo: 'Categorías',
            icono: Tags,
            cantidad: categorias.length,
        },
        {
            valor: 'modulos',
            titulo: 'Módulos SIGA',
            icono: Database,
            cantidad: modulos.length,
        },
        {
            valor: 'aplicaciones',
            titulo: 'Aplicaciones',
            icono: AppWindow,
            cantidad: aplicaciones.length,
        },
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
                        Lo que el usuario elige al reportar un problema. Los
                        cambios se aplican al instante, sin despliegues.
                    </p>
                </div>

                <Tabs defaultValue="categorias" className="gap-4">
                    <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
                        {pestanas.map(
                            ({ valor, titulo, icono: Icono, cantidad }) => (
                                <TabsTrigger
                                    key={valor}
                                    value={valor}
                                    className="gap-1.5"
                                >
                                    <Icono className="size-4" />
                                    {titulo}
                                    <span className="rounded-full bg-muted px-1.5 text-[11px] text-muted-foreground tabular-nums">
                                        {cantidad}
                                    </span>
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
