import { dashboard } from "@/routes";
import { Software } from "./types";
import { Head, Link } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import software from "@/routes/software/software";
import { usePermissions } from "@/hooks/use-permissions";
import { usePermissionGuard } from "@/hooks/use-permission-guard";
import { useIsMobile } from "@/hooks/use-mobile";

type TipoSoftware = 'sistema_operativo' | 'antivirus' | 'aplicacion';

interface Props {
    items: Software[];
    titulo: string;
    tipoActual: TipoSoftware;
}

export default function SoftwareIndex({ items, titulo, tipoActual }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();


    return (
        <>
            <Head title={titulo} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Software</h1>
                        <p className="text-muted-foreground">
                            Administra los softwares de forma eficiente.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild>
                            <Link href={software.create()}>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Agregar Software
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

SoftwareIndex.layout = (page: React.ReactElement<Props>) => (
    <AppLayout
        breadcrumbs={[
            { title: 'Dashboard', href: dashboard() },
            { title: 'Software', href: '#' },
            { title: page.props?.titulo ?? 'Software', href: '#' }, // <- Solución aplicada aquí
        ]}
    >
        {page}
    </AppLayout>
);