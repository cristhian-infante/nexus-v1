import { Button } from "@/components/ui/button";
import { usePermissionGuard } from "@/hooks/use-permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import operaciones from "@/routes/operaciones";
import { Link } from "@inertiajs/react";
import { Plus, Trash2 } from "lucide-react";

interface PropsColumns{
    countDeleted: number;
}
export const DesktopActions = ({ countDeleted }: PropsColumns) => {
    usePermissionGuard();
    const { can } = usePermissions();
    return (
        <>
            <div className="hidden md:flex items-center gap-2">
                {can('operaciones.compras.ver-papelera') && countDeleted > 0 && (
                    <Link href={operaciones.compras.trashed()}>
                        <Button variant="outline">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Papelera ({countDeleted})
                        </Button>
                    </Link>
                )}
                {can('operaciones.compras.crear') && (
                    <Link href={operaciones.compras.create()}> <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Registrar Compra
                    </Button></Link>
                   
                )}
            </div>
        </>
    )
}